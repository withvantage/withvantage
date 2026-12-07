import 'dotenv/config';
import {createHash} from 'node:crypto';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {basename, join} from 'node:path';
import {createClient} from '@sanity/client';
import {htmlToBlocks} from '@portabletext/block-tools';
import {compileSchema, defineSchema} from '@portabletext/schema';
import {JSDOM} from 'jsdom';

const root = process.cwd();
const csvDir = join(root, 'cms-csv');
const assetCacheDir = join(root, '.migration');
const cacheFile = join(assetCacheDir, 'asset-map.json');
const projectId = process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error('Set PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET, and SANITY_API_TOKEN before importing. No data was written.');
}

const client = createClient({projectId, dataset, token, apiVersion: process.env.PUBLIC_SANITY_API_VERSION || '2026-01-01', useCdn: false});

type Row = Record<string, string>;
type Asset = {_id: string; url: string; originalFilename?: string};

function parseCsv(input: string): Row[] {
  const text = input.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted && ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
    else if (ch === '"') quoted = !quoted;
    else if (ch === ',' && !quoted) { row.push(cell); cell = ''; }
    else if ((ch === '\n' || ch === '\r') && !quoted) {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((value) => value.length)) rows.push(row);
      row = [];
    } else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  const [headers, ...records] = rows;
  return records.map((values) => Object.fromEntries(headers.map((header, i) => [header, values[i] ?? ''])));
}

const portableTextSchema = compileSchema(defineSchema({
  styles: [{name: 'normal'}, {name: 'h2'}, {name: 'h3'}, {name: 'h4'}, {name: 'blockquote'}],
  decorators: [{name: 'strong'}, {name: 'em'}, {name: 'underline'}, {name: 'code'}],
  annotations: [{name: 'link', fields: [{name: 'href', type: 'string'}]}],
  lists: [{name: 'bullet'}, {name: 'number'}],
  blockObjects: [{name: 'image', fields: [{name: 'asset', type: 'object'}, {name: 'alt', type: 'string'}]}],
}));

function toPortableText(html: string, assets: Map<string, string>) {
  return htmlToBlocks(html, portableTextSchema, {
    parseHtml: (source) => new JSDOM(source).window.document,
    matchers: {image: ({props, context}) => {
      const asset = props.src ? assets.get(props.src) : undefined;
      const alt = props.alt === '__wf_reserved_inherit' ? '' : props.alt ?? '';
      return asset ? {_type: 'image', _key: context.keyGenerator(), asset: {_type: 'reference', _ref: asset}, alt} : undefined;
    }},
  });
}

function dateValue(value: string) {
  if (!value) return undefined;
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? undefined : new Date(timestamp).toISOString();
}

function toSlug(row: Row) { return row.Slug?.trim() ?? ''; }
function sourceFields(row: Row) {
  return Object.entries(row).map(([key, value], index) => ({_key: `source-${index}`, _type: 'sourceField', key, value}));
}

function makeSections(type: string, row: Row) {
  const prefix = type[0].toUpperCase() + type.slice(1);
  const groups = new Map<string, Record<string, string>>();
  for (const [key, value] of Object.entries(row)) {
    const match = key.match(new RegExp(`^${prefix} - (.+?) - (.+)$`));
    if (!match || !value || ['Hero', 'FAQs', 'FAQ'].includes(match[1])) continue;
    const fields = groups.get(match[1]) ?? {};
    fields[match[2]] = value;
    groups.set(match[1], fields);
  }
  return [...groups].map(([heading, fields]) => {
    const cards: {title?: string; body?: string}[] = [];
    const cardNumbers = new Set([...Object.keys(fields).map((key) => key.match(/(?:Card )?(?:Heading|Subheading) (\d+)/)?.[1]).filter(Boolean) as string[]]);
    for (const number of [...cardNumbers].sort((a, b) => Number(a) - Number(b))) {
      const title = fields[`Card Heading ${number}`] ?? fields[`Heading ${number}`];
      const body = fields[`Card Subheading ${number}`] ?? fields[`Subheading ${number}`];
      if (title || body) cards.push({title, body});
    }
    const items = Object.entries(fields)
      .filter(([key, value]) => value && /^(?:Check|Feature) \d+$/.test(key))
      .sort(([a], [b]) => Number(a.match(/\d+/)?.[0]) - Number(b.match(/\d+/)?.[0]))
      .map(([, value]) => value);
    const mainHeading = fields.Heading ?? fields['Heading 1'] ?? heading;
    const body = fields.Subheading ?? fields['Subheading 1'] ?? fields['Description'] ?? '';
    return {_key: heading.toLowerCase().replace(/[^a-z0-9]+/g, '-'), _type: 'contentBlock', heading: mainHeading, body, ...(items.length ? {items} : {}), ...(cards.length ? {cards} : {})};
  });
}

function makeFaqs(type: string, row: Row) {
  const prefix = type === 'industry' ? 'Industry - FAQ' : `${type[0].toUpperCase()}${type.slice(1)} - FAQs`;
  const faqs = [];
  for (let index = 1; index <= 10; index++) {
    const question = row[`${prefix} - Question ${index}`];
    const answer = row[`${prefix} - Answer ${index}`];
    if (question || answer) faqs.push({_key: `faq-${index}`, _type: 'faq', question: question ?? '', answer: answer ?? ''});
  }
  return faqs;
}

const mappings = [
  {file: 'Vantage new - Insights Categories - 6b07c2aa8f71664c34d6c54b.csv', type: 'insightCategory'},
  {file: 'Vantage new - Insights - 6b07c2708bb825deb986683b.csv', type: 'insight'},
  {file: 'Vantage new - Industries - 6b055010572819ea594210cf.csv', type: 'industry'},
  {file: 'Vantage new - Services - 6b0926cb6f3320c790d58e0e.csv', type: 'service'},
  {file: 'Vantage new - Solutions - 6b0ab70c7706dcd9621fe44f.csv', type: 'solution'},
];

const inputRows = new Map<string, Row[]>();
for (const mapping of mappings) inputRows.set(mapping.type, parseCsv(await readFile(join(csvDir, mapping.file), 'utf8')));
const allRows = mappings.flatMap(({type}) => inputRows.get(type)!.map((row) => ({type, row})));
const allImageEntries = allRows.flatMap(({type, row}) => {
  const fieldImages = Object.entries(row).filter(([key, value]) => value.startsWith('https://') && /image|img|visual/i.test(key));
  if (type !== 'insight' || !row['Post Body']) return fieldImages;
  const document = new JSDOM(row['Post Body']).window.document;
  const bodyImages = [...document.querySelectorAll<HTMLImageElement>('img[src]')].map((image) => ['Post Body image', image.src] as [string, string]);
  return [...fieldImages, ...bodyImages];
});
const imageUrls = [...new Set(allImageEntries.map(([, url]) => url))];
const imageId = new Map<string, string>();
const failures: {collection: string; slug: string; error: string}[] = [];

await mkdir(assetCacheDir, {recursive: true});
let cached: Record<string, string> = {};
try { cached = JSON.parse(await readFile(cacheFile, 'utf8')); } catch { /* first import */ }

const filenames = imageUrls.map((url) => `webflow-${createHash('sha1').update(url).digest('hex').slice(0, 12)}-${basename(new URL(url).pathname)}`);
const existingAssets: Asset[] = filenames.length
  ? await client.fetch('*[_type == "sanity.imageAsset" && originalFilename in $filenames]{_id, url, originalFilename}', {filenames})
  : [];
for (const asset of existingAssets) if (asset.originalFilename) cached[imageUrls[filenames.indexOf(asset.originalFilename)] ?? ''] = asset._id;

for (const [index, url] of imageUrls.entries()) {
  if (cached[url]) { imageId.set(url, cached[url]); continue; }
  const filename = filenames[index];
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const uploaded = await client.assets.upload('image', Buffer.from(await response.arrayBuffer()), {filename});
    imageId.set(url, uploaded._id);
    cached[url] = uploaded._id;
  } catch (error) {
    failures.push({collection: 'assets', slug: url, error: String(error)});
  }
}
await writeFile(cacheFile, JSON.stringify(cached, null, 2));

const categoryBySlug = new Map((inputRows.get('insightCategory') ?? []).map((row) => [toSlug(row), row['Item ID']]));
const imported: Record<string, {expected: number; upserted: number; drafts: number}> = {};
for (const {type, row} of allRows) {
  const slug = toSlug(row);
  const webflowId = row['Item ID'];
  if (!slug || !webflowId) {
    failures.push({collection: type, slug, error: 'Missing source slug or Webflow item ID; record was not imported.'});
    continue;
  }
  const rawId = `webflow-${type}-${webflowId.toLowerCase()}`;
  const isDraft = row.Draft.toLowerCase() === 'true';
  const id = isDraft ? `drafts.${rawId}` : rawId;
  const title = row['Insight Title Name'] || row['Category Name'] || row['Name (Title Tag)'] || slug;
  const imageFields = Object.entries(row).filter(([key, value]) => value.startsWith('https://') && /image|img|visual/i.test(key));
  if (type === 'insight' && row['Post Body']) {
    const bodyDocument = new JSDOM(row['Post Body']).window.document;
    imageFields.push(...[...bodyDocument.querySelectorAll<HTMLImageElement>('img[src]')].map((image) => ['Post Body image', image.src] as [string, string]));
  }
  const images = imageFields.map(([fieldName, sourceUrl], index) => ({
    _key: `image-${index}`, _type: 'webflowImage', fieldName, sourceUrl,
    ...(imageId.has(sourceUrl) ? {image: {_type: 'image', asset: {_type: 'reference', _ref: imageId.get(sourceUrl)!}}} : {}),
  }));
  const doc: Record<string, unknown> = {
    _id: id, _type: type, title,
    slug: {_type: 'slug', current: slug},
    webflowId,
    webflowCreatedAt: dateValue(row['Created On']),
    webflowUpdatedAt: dateValue(row['Updated On']),
    webflowPublishedAt: dateValue(row['Published On']),
    webflowArchived: row.Archived.toLowerCase() === 'true',
    webflowDraft: isDraft,
    sourceFields: sourceFields(row),
    ...(images.length ? {images} : {}),
  };

  if (type === 'insightCategory') {
    // Nothing beyond the source fields and stable slug is defined for this collection.
  } else if (type === 'insight') {
    const bodyHtml = row['Post Body'] ?? '';
    doc.summary = row['Post Summary'];
    doc.body = toPortableText(bodyHtml, imageId);
    doc.sourceBodyHtml = bodyHtml;
    doc.featured = row['Featured?'].toLowerCase() === 'true';
    doc.author = row['Written by'];
    doc.publishedAt = dateValue(row.Published);
    doc.seo = {title, description: row['Post Summary']};
    const categoryId = categoryBySlug.get(row['Insight Category']);
    if (categoryId) doc.category = {_type: 'reference', _ref: `webflow-insightCategory-${categoryId.toLowerCase()}`};
    for (const [sourceKey, targetKey] of [['Main Image', 'mainImage'], ['Thumbnail image', 'thumbnail']] as const) {
      const asset = imageId.get(row[sourceKey]);
      if (asset) doc[targetKey] = {_type: 'image', asset: {_type: 'reference', _ref: asset}};
    }
  } else {
    doc.tag = row[`${type[0].toUpperCase()}${type.slice(1)} Tag Name`] ?? '';
    doc.heroHeading = row[`${type[0].toUpperCase()}${type.slice(1)} - Hero - Heading`] ?? '';
    doc.heroSubheading = row[Object.keys(row).find((key) => key.startsWith(`${type[0].toUpperCase()}${type.slice(1)} - Hero`) && key.toLowerCase().includes('subheading')) ?? ''] ?? '';
    doc.sections = makeSections(type, row);
    doc.faqs = makeFaqs(type, row);
    doc.seo = {title, description: row['Meta Description'] ?? ''};
    if (type === 'industry') doc.simpleHeading = row['Simple Heading'] ?? '';
    if (type === 'service') {
      doc.simplePageName = row['Simple Page Name'] ?? '';
      doc.serviceIdentifier = row['Service Identificator'] ?? '';
      doc.priceTag = row['Service - Price - Tag'] ?? '';
      doc.priceAmount = row['Service - Price - Price'] ?? '';
      doc.priceBestFor = row['Service - Price - Best for'] ?? '';
    }
    if (type === 'solution') {
      doc.simplePageName = row['Simple Page Name'] ?? '';
      doc.solutionSubheading = row['Soltuion - Solution - Subheading'] ?? '';
    }
  }

  try {
    await client.createOrReplace(doc as {_id: string; _type: string; [key: string]: any});
    const stats = imported[type] ?? (imported[type] = {expected: 0, upserted: 0, drafts: 0});
    stats.upserted++;
    if (isDraft) stats.drafts++;
  } catch (error) {
    failures.push({collection: type, slug, error: String(error)});
  }
}

for (const [type, rows] of inputRows) (imported[type] ?? (imported[type] = {expected: 0, upserted: 0, drafts: 0})).expected = rows.length;
const report = {createdAt: new Date().toISOString(), projectId, dataset, originalCounts: Object.fromEntries([...inputRows].map(([type, rows]) => [type, rows.length])), imported, images: {expected: imageUrls.length, uploadedOrReused: imageId.size}, failures};
await writeFile(join(root, 'docs', 'cms-migration-report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (failures.length || Object.values(imported).some((entry) => entry.upserted !== entry.expected)) process.exitCode = 1;
