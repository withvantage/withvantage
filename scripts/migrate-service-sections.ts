import 'dotenv/config';
import {createClient} from '@sanity/client';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;
if (!projectId || !dataset) throw new Error('Set PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET.');

const apply = process.argv.includes('--apply');
const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: process.env.PUBLIC_SANITY_API_VERSION || '2026-03-01',
  useCdn: false,
});

type Section = {
  _key?: string;
  heading?: string;
  body?: string;
  items?: string[];
  cards?: {_key?: string; title?: string; body?: string}[];
};
type ImageItem = {fieldName?: string; image?: unknown; sourceUrl?: string};
type ServiceDocument = {
  _id: string;
  sections?: Section[];
  images?: ImageItem[];
  challengeSection?: Record<string, unknown>;
  solutionSection?: Record<string, unknown>;
  includedSection?: Record<string, unknown>;
  audienceSection?: Record<string, unknown>;
  problemEyebrow?: string;
  problemHelpText?: string;
  problemCta?: unknown;
  solutionEyebrow?: string;
  solutionCta?: unknown;
  includedEyebrow?: string;
  includedCta?: unknown;
  audienceEyebrow?: string;
  audienceCta?: unknown;
};

const documents = await client.fetch<ServiceDocument[]>(
  `*[_type == "service"]{_id, sections[]{_key, heading, body, items, cards[]{_key, title, body}}, images[]{fieldName, image, sourceUrl}, challengeSection, solutionSection, includedSection, audienceSection, problemEyebrow, problemHelpText, problemCta, solutionEyebrow, solutionCta, includedEyebrow, includedCta, audienceEyebrow, audienceCta}`,
);

const findSection = (doc: ServiceDocument, key: string, index: number) =>
  doc.sections?.find((section) => section._key === key) ?? doc.sections?.[index] ?? {};
const findImage = (doc: ServiceDocument, fieldName: string) =>
  doc.images?.find((image) => image.fieldName === fieldName);

for (const doc of documents) {
  const challenge = findSection(doc, 'problem', 0);
  const solution = findSection(doc, 'solution', 1);
  const included = findSection(doc, 'what-s-included', 2);
  const audience = findSection(doc, 'who-is-it-for', 3);
  const includedImage = findImage(doc, "Service - What's included - Image");
  const audienceImage = findImage(doc, 'Service - Who is it for - Image');

  const sections = {
    challengeSection: {
      _type: 'serviceChallengeSection',
      eyebrow: doc.challengeSection?.eyebrow ?? doc.problemEyebrow ?? '',
      heading: challenge.heading ?? '',
      body: challenge.body ?? '',
      cards: challenge.cards ?? [],
      contactPrompt: doc.challengeSection?.contactPrompt ?? doc.problemHelpText ?? '',
      cta: doc.challengeSection?.cta ?? doc.problemCta ?? {label: '', url: ''},
    },
    solutionSection: {
      _type: 'serviceSolutionSection',
      eyebrow: doc.solutionSection?.eyebrow ?? doc.solutionEyebrow ?? '',
      heading: solution.heading ?? '',
      body: solution.body ?? '',
      cards: solution.cards ?? [],
      cta: doc.solutionSection?.cta ?? doc.solutionCta ?? {topLabel: '', buttonLabel: '', url: ''},
    },
    includedSection: {
      _type: 'serviceFeatureSection',
      eyebrow: doc.includedSection?.eyebrow ?? doc.includedEyebrow ?? '',
      image: doc.includedSection?.image ?? includedImage?.image,
      heading: included.heading ?? '',
      body: included.body ?? '',
      features: included.items ?? [],
      cta: doc.includedSection?.cta ?? doc.includedCta ?? {label: '', url: ''},
    },
    audienceSection: {
      _type: 'serviceFeatureSection',
      eyebrow: doc.audienceSection?.eyebrow ?? doc.audienceEyebrow ?? '',
      image: doc.audienceSection?.image ?? audienceImage?.image,
      heading: audience.heading ?? '',
      body: audience.body ?? '',
      features: audience.items ?? [],
      cta: doc.audienceSection?.cta ?? doc.audienceCta ?? {label: '', url: ''},
    },
  };

  if (apply) await client.patch(doc._id).set(sections).commit();
  else console.log(JSON.stringify({_id: doc._id, ...sections}, null, 2));
}

console.log(`${apply ? 'Migrated' : 'Dry run:'} ${documents.length} service document(s).`);
