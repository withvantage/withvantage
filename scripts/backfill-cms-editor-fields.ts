import 'dotenv/config';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createClient} from '@sanity/client';

const root = process.cwd();
const client = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.PUBLIC_SANITY_DATASET!,
  token: process.env.SANITY_API_TOKEN!,
  apiVersion: process.env.PUBLIC_SANITY_API_VERSION || '2026-01-01',
  useCdn: false,
});

if (!process.env.PUBLIC_SANITY_PROJECT_ID || !process.env.PUBLIC_SANITY_DATASET || !process.env.SANITY_API_TOKEN) {
  throw new Error('Set PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET, and SANITY_API_TOKEN.');
}

type Row = Record<string, string>;

function parseCsv(input: string): Row[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const text = input.replace(/^\uFEFF/, '');

  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if (quoted && character === '"' && text[index + 1] === '"') {
      cell += '"';
      index++;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === ',' && !quoted) {
      row.push(cell);
      cell = '';
    } else if ((character === '\n' || character === '\r') && !quoted) {
      if (character === '\r' && text[index + 1] === '\n') index++;
      row.push(cell);
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += character;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }

  const [headers, ...records] = rows;
  return records.map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])));
}

const sources = [
  {file: 'Vantage new - Industries - 6b055010572819ea594210cf.csv', type: 'industry'},
  {file: 'Vantage new - Services - 6b0926cb6f3320c790d58e0e.csv', type: 'service'},
  {file: 'Vantage new - Solutions - 6b0ab70c7706dcd9621fe44f.csv', type: 'solution'},
];

const backfilled: {type: string; slug: string; fields: string[]}[] = [];
for (const source of sources) {
  const rows = parseCsv(await readFile(join(root, 'cms-csv', source.file), 'utf8'));
  for (const row of rows) {
    const webflowId = row['Item ID'];
    if (!webflowId || !row.Slug) throw new Error(`Missing stable ID or slug in ${source.file}`);

    const baseId = `webflow-${source.type}-${webflowId.toLowerCase()}`;
    const candidates = [`drafts.${baseId}`, baseId];
    const fields: Record<string, string> = {};
    if (source.type === 'industry' && row['Simple Heading']) fields.simpleHeading = row['Simple Heading'];
    if (source.type === 'service') {
      if (row['Simple Page Name']) fields.simplePageName = row['Simple Page Name'];
      if (row['Service Identificator']) fields.serviceIdentifier = row['Service Identificator'];
      if (row['Service - Price - Tag']) fields.priceTag = row['Service - Price - Tag'];
      if (row['Service - Price - Price']) fields.priceAmount = row['Service - Price - Price'];
      if (row['Service - Price - Best for']) fields.priceBestFor = row['Service - Price - Best for'];
    }
    if (source.type === 'solution') {
      if (row['Simple Page Name']) fields.simplePageName = row['Simple Page Name'];
      if (row['Soltuion - Solution - Subheading']) fields.solutionSubheading = row['Soltuion - Solution - Subheading'];
    }

    if (!Object.keys(fields).length) continue;
    let documentId: string | undefined;
    for (const candidate of candidates) {
      try {
        if (await client.getDocument(candidate)) {
          documentId = candidate;
          break;
        }
      } catch {
        // Continue to the published document ID when no draft exists.
      }
    }
    if (!documentId) throw new Error(`No Sanity document found for ${source.type}/${row.Slug} (${webflowId}).`);
    await client.patch(documentId).setIfMissing(fields).commit();
    backfilled.push({type: source.type, slug: row.Slug, fields: Object.keys(fields)});
  }
}

console.log(JSON.stringify({updated: backfilled.length, backfilled}, null, 2));
