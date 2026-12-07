import 'dotenv/config';
import {createClient} from '@sanity/client';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;
if (!projectId || !dataset || !token) throw new Error('Set PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET, and SANITY_API_TOKEN.');

const client = createClient({projectId, dataset, token, apiVersion: process.env.PUBLIC_SANITY_API_VERSION || '2026-03-01', useCdn: false});
type Card = {title?: string; body?: string};
type LegacySection = {heading?: string; body?: string; cards?: Card[]; items?: string[]};
type LegacyImage = {fieldName?: string; image?: {_type?: string; asset?: {_ref?: string}}; sourceUrl?: string};
type LegacySolution = {
  _id: string; title: string; slug?: {current?: string}; simplePageName?: string; tag?: string;
  heroHeading?: string; heroSubheading?: string; sections?: LegacySection[]; solutionSubheading?: string;
  images?: LegacyImage[]; faqs?: Array<{_key?: string; question?: string; answer?: string}>; seo?: unknown;
};

const solutions = await client.fetch<LegacySolution[]>(
  '*[_type == "solution" && defined(slug.current)] | order(_createdAt asc){_id,title,slug,simplePageName,tag,heroHeading,heroSubheading,sections,solutionSubheading,images,faqs,seo}',
);
const keyedCards = (cards: Card[] = [], prefix: string) => cards.map((card, index) => ({
  _key: `${prefix}-${String(index + 1).padStart(2, '0')}`,
  _type: 'contentCard',
  title: card.title,
  body: card.body,
}));
const findImage = (record: LegacySolution, name: string) => record.images?.find((image) => image.fieldName === name)?.image;

for (const record of solutions) {
  const [problem, outcome, delivery, audience] = record.sections ?? [];
  const additions = {
    ...(findImage(record, 'Solution - Hero - Img') ? {heroVisual: {...findImage(record, 'Solution - Hero - Img'), alt: record.simplePageName || record.title}} : {}),
    problemSection: {
      eyebrow: 'CHALLENGES', heading: problem?.heading, body: problem?.body,
      cards: keyedCards(problem?.cards, 'challenge'),
      contactPrompt: 'Need help?\nGet in touch with us',
      cta: {label: 'Get in Touch ->', url: '/contact/'},
    },
    solutionSection: {
      eyebrow: 'SOLUTIONS', heading: outcome?.heading, body: record.solutionSubheading || outcome?.body,
      cards: keyedCards(outcome?.cards, 'solution'),
      cta: {topLabel: 'Get started', buttonLabel: 'Book a Call ->', url: '/contact/'},
    },
    deliverySection: {
      eyebrow: 'WHAT WE DELIVER', heading: delivery?.heading, body: delivery?.body,
      cards: keyedCards(delivery?.cards, 'delivery'),
      contactPrompt: "Have a project in mind?\nLet's talk about what's next.",
      cta: {label: 'Get in Touch ->', url: '/contact/'},
    },
    audienceSection: {
      eyebrow: "WHO'S IT FOR", heading: audience?.heading, body: audience?.body,
      features: audience?.items ?? [],
      ...(findImage(record, "Solution - Who's it for - Visual") ? {image: findImage(record, "Solution - Who's it for - Visual")} : {}),
      cta: {label: 'Get in Touch ->', url: '/contact/'},
    },
    approachSection: {
      eyebrow: 'OUR APPROACH', heading: 'A thoughtful approach to moving your business forward',
      body: "Every project starts with understanding what you're building, who needs to understand it, and what you need to achieve. We bring strategy, messaging, and design together to create work that makes complex ideas clear and supports your next stage of growth.",
      points: ['Strategy before aesthetics', 'Clarity over complexity', 'Design with purpose', 'Built around your next milestone'],
      cta: {label: 'Book a Call', url: '/contact/'},
    },
    faqSection: {
      heading: 'Answers that help you decide with confidence',
      description: 'From our approach to the details of working together, here are some answers to help you feel confident about your next step with Vantage.',
      supportText: 'Need help?\nGet in touch with us',
      cta: {label: 'Get in Touch ->', url: '/contact/'},
    },
    closingSection: {
      heading: 'Your technology is ready for its next stage. Is your story?',
      body: "Whether you're preparing to raise capital, enter a new market, or bring a complex product to more people, let's make sure your business communicates the value behind what you're building.",
      cta: {topLabel: 'Get started with a call', buttonLabel: 'Book a Call', url: '/contact/'},
    },
  };
  await client.patch(record._id).setIfMissing(additions).commit();
  console.log(`Mapped section fields for solution: ${record.slug?.current || record._id}`);
}

const pageExists = await client.fetch<boolean>('*[_type == "solutionsPage" && _id == "solutionsPage"][0]._id != null');
const metadata = await client.fetch<{seo?: unknown} | null>('*[_type == "sitePageMetadata" && pageKey == "solutions"][0]{seo}');
const pageContent = {
  title: 'Solutions',
  heroEyebrow: 'SOLUTIONS',
  heroHeading: 'Solutions',
  heroSubheading: 'We help deep-tech, climate-tech, energy, and industrial companies communicate their value through clear positioning, thoughtful design, and compelling digital experiences.',
  heroCta: {topLabel: 'Get started', buttonLabel: 'Book a Call', url: '/contact/'},
  solutions: solutions.map(({_id}, index) => ({_key: `solution-${String(index + 1).padStart(3, '0')}`, _type: 'reference', _ref: _id})),
  closingSection: {
    heading: 'Your technology is ready for its next stage. Is your story?',
    body: "Whether you're preparing to raise capital, enter a new market, or bring a complex product to more people, let's make sure your business communicates the value behind what you're building.",
    cta: {topLabel: 'Get started with a call', buttonLabel: 'Book a Call', url: '/contact/'},
  },
  ...(metadata?.seo ? {seo: metadata.seo} : {}),
};
await client.createIfNotExists({_id: 'solutionsPage', _type: 'solutionsPage', ...pageContent});
await client.patch('solutionsPage').setIfMissing(pageContent).commit();
console.log(pageExists
  ? `Preserved existing Solutions page copy and filled missing fields; ${solutions.length} solution reference(s) are available.`
  : `Created Solutions page with ${solutions.length} solution reference(s).`);
