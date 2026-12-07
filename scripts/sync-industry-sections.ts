import 'dotenv/config';
import {createClient} from '@sanity/client';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;
if (!projectId || !dataset) throw new Error('Set PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET.');

const apply = process.argv.includes('--apply');
if (apply && !token) throw new Error('Set SANITY_API_TOKEN to apply the section migration.');
const client = createClient({projectId, dataset, token, apiVersion: process.env.PUBLIC_SANITY_API_VERSION || '2026-03-01', useCdn: false});

type Card = {_key?: string; title?: string; body?: string};
type SectionCard = {_key?: string; heading?: string; subheading?: string};
type Section = {heading?: string; body?: string; items?: string[]; cards?: Card[]};
type PageImage = {fieldName?: string; image?: unknown};
type LegacyIndustry = {
  _id: string;
  simplePageName?: string;
  simpleHeading?: string;
  sections?: Section[];
  images?: PageImage[];
  benefits?: SectionCard[];
  challengeCards?: SectionCard[];
  businessOutcomesCards?: SectionCard[];
};

const industries = await client.fetch<LegacyIndustry[]>(
  '*[_type == "industry"]{_id, simplePageName, simpleHeading, benefits[]{_key, heading, subheading}, challengeCards[]{_key, heading, subheading}, businessOutcomesCards[]{_key, heading, subheading}, sections[]{heading, body, items, cards[]{_key, title, body}}, images[]{fieldName, image}}',
);

const withStableKeys = (cards: SectionCard[] | undefined, prefix: string) =>
  (cards ?? []).map((card, index) => ({...card, _key: card._key || `${prefix}-${String(index + 1).padStart(2, '0')}`}));

for (const industry of industries) {
  const sections = industry.sections ?? [];
  const image = (fieldName: string) => industry.images?.find((item) => item.fieldName === fieldName)?.image;
  const fieldset = {
    ...(industry.simplePageName || !industry.simpleHeading ? {} : {simplePageName: industry.simpleHeading}),
    ...(sections[0]?.cards?.length ? {benefits: sections[0].cards.map((card, index) => ({_key: card._key || `benefit-${String(index + 1).padStart(2, '0')}`, heading: card.title, subheading: card.body}))} : {}),
    ...(sections[1]?.heading ? {challengeHeading: sections[1].heading} : {}),
    ...(sections[1]?.body ? {challengeSubheading: sections[1].body} : {}),
    ...(sections[1]?.cards?.length ? {challengeCards: sections[1].cards.map((card, index) => ({_key: card._key || `challenge-${String(index + 1).padStart(2, '0')}`, heading: card.title, subheading: card.body}))} : {}),
    ...(sections[2]?.heading ? {businessOutcomesHeading: sections[2].heading} : {}),
    ...(sections[2]?.body ? {businessOutcomesSubheading: sections[2].body} : {}),
    ...(sections[2]?.cards?.length ? {businessOutcomesCards: sections[2].cards.map((card, index) => ({_key: card._key || `outcome-${String(index + 1).padStart(2, '0')}`, heading: card.title, subheading: card.body}))} : {}),
    ...(image('Industry - Business Outcomes - Visual') ? {businessOutcomesImage: image('Industry - Business Outcomes - Visual')} : {}),
    ...(sections[3]?.heading ? {valuePropositionHeading: sections[3].heading} : {}),
    ...(sections[3]?.body ? {valuePropositionSubheading: sections[3].body} : {}),
    ...(sections[3]?.items?.length ? {valuePropositionFeatures: sections[3].items} : {}),
    ...(image('Industry - Value Proposition - Visual') ? {valuePropositionImage: image('Industry - Value Proposition - Visual')} : {}),
    ...(sections[4]?.heading ? {approachHeading: sections[4].heading} : {}),
    ...(sections[4]?.body ? {approachSubheading: sections[4].body} : {}),
    ...(image('Industry - Hero - Visual') ? {heroVisual: image('Industry - Hero - Visual')} : {}),
  };
  if (!Object.keys(fieldset).length) continue;
  if (apply) {
    await client.patch(industry._id).setIfMissing(fieldset).commit();
    const updated = await client.fetch<LegacyIndustry>(
      '*[_id == $id][0]{_id, benefits[]{_key, heading, subheading}, challengeCards[]{_key, heading, subheading}, businessOutcomesCards[]{_key, heading, subheading}}',
      {id: industry._id},
    );
    const keysPatch: Record<string, SectionCard[]> = {};
    for (const [field, value, prefix] of [
      ['benefits', updated?.benefits, 'benefit'],
      ['challengeCards', updated?.challengeCards, 'challenge'],
      ['businessOutcomesCards', updated?.businessOutcomesCards, 'outcome'],
    ] as const) {
      if (value?.some((card) => !card._key)) keysPatch[field] = withStableKeys(value, prefix);
    }
    if (Object.keys(keysPatch).length) await client.patch(industry._id).set(keysPatch).commit();
  } else {
    console.log(`Would section existing copy for ${industry._id}: ${Object.keys(fieldset).join(', ')}`);
    for (const [field, cards] of [
      ['benefits', industry.benefits],
      ['challengeCards', industry.challengeCards],
      ['businessOutcomesCards', industry.businessOutcomesCards],
    ] as const) {
      if (cards?.some((card) => !card._key)) console.log(`Would assign stable list keys to ${field} on ${industry._id}.`);
    }
  }
}

console.log(`${apply ? 'Migrated' : 'Dry run:'} section fields for ${industries.length} Industry document(s).`);
