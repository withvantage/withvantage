import 'dotenv/config';
import {createClient} from '@sanity/client';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;
if (!projectId || !dataset || !token) throw new Error('Set PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET, and SANITY_API_TOKEN.');

const client = createClient({projectId, dataset, token, apiVersion: process.env.PUBLIC_SANITY_API_VERSION || '2026-03-01', useCdn: false});
const existing = await client.fetch<{_id: string} | null>('*[_type == "industriesPage" && _id == "industriesPage"][0]{_id}');

const industries = await client.fetch<Array<{_id: string; simplePageName?: string; simpleHeading?: string}>>(
  '*[_type == "industry" && defined(slug.current)] | order(_createdAt asc){_id, simplePageName, simpleHeading}',
);
for (const industry of industries) {
  if (!industry.simplePageName && industry.simpleHeading) {
    await client.patch(industry._id).set({simplePageName: industry.simpleHeading}).commit();
  }
}

if (existing) {
  console.log('The Industries page document already exists; left its editorial content unchanged.');
} else {
  const metadata = await client.fetch<{seo?: unknown} | null>(
    '*[_type == "sitePageMetadata" && pageKey == "industries"][0]{seo}',
  );
  await client.createIfNotExists({
    _id: 'industriesPage',
    _type: 'industriesPage',
    title: 'Industries',
    heroEyebrow: 'INDUSTRIES',
    heroHeading: 'Technology shaping a better future',
    heroSubheading: 'We help deep-tech, climate-tech, energy, and industrial companies communicate their value through clear positioning, thoughtful design, and compelling digital experiences.',
    heroCtaLabel: 'Get started',
    heroCtaButtonLabel: 'Book a Call',
    heroCtaUrl: '/contact/',
    industries: industries.map(({_id}) => ({_key: `industry-${_id.replace(/[^a-zA-Z0-9]/g, '').slice(-16)}`, _type: 'reference', _ref: _id})),
    closingHeading: 'Your technology is ready for its next stage. Is your story?',
    closingBody: "Whether you're preparing to raise capital, enter a new market, or bring a complex product to more people, let's make sure your business communicates the value behind what you're building.",
    closingCtaLabel: 'Get started with a call',
    closingCtaButtonLabel: 'Book a Call',
    closingCtaUrl: '/contact/',
    ...(metadata?.seo ? {seo: metadata.seo} : {}),
  });
  console.log(`Created Industries page with ${industries.length} selected industry reference(s).`);
}
