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

type ImageValue = {_type: 'image'; asset: {_type: 'reference'; _ref: string}; crop?: unknown; hotspot?: unknown; alt?: string};
type SeoValue = {image?: ImageValue; [key: string]: unknown};
type ExistingPage = {
  _id: string;
  _type: string;
  title?: string;
  seo?: SeoValue;
  heroBackground?: ImageValue;
  heroImage?: ImageValue;
  heroImageListLeft?: {image?: ImageValue}[];
  mainImage?: ImageValue;
  thumbnail?: ImageValue;
  images?: {fieldName?: string; image?: ImageValue}[];
};

const home = await client.fetch<{seo?: SeoValue} | null>(
  '*[_type == "homePage" && _id == "homePage"][0]{seo{image}}',
);
const defaultImage = home?.seo?.image;
if (!defaultImage?.asset?._ref) throw new Error('The Home page needs a social image before page previews can be seeded.');

const staticPages = [
  ['contact', 'Contact'],
  ['industries', 'Industries'],
  ['insights', 'Insights'],
  ['legal', 'Legal'],
  ['pricing', 'Pricing'],
  ['projects', 'Projects'],
  ['solutions', 'Solutions'],
  ['starter-components', 'Starter components'],
  ['style-guide', 'Style guide'],
  ['401', '401 page'],
  ['404', '404 page'],
] as const;

for (const [pageKey, title] of staticPages) {
  const _id = `static-page-${pageKey}`;
  const existing = await client.fetch<{_id: string; seo?: SeoValue} | null>(
    '*[_type == "sitePageMetadata" && pageKey == $pageKey][0]{_id,seo}', {pageKey},
  );
  if (!existing) {
    if (apply) {
      await client.createIfNotExists({
        _id,
        _type: 'sitePageMetadata',
        title,
        pageKey,
        seo: {image: {...defaultImage, alt: `Vantage Studio — ${title}`}},
      });
    } else console.log(`Would create ${pageKey} metadata with the existing Vantage Studio social image.`);
  } else if (!existing.seo?.image?.asset?._ref) {
    const image = {...defaultImage, alt: `Vantage Studio — ${title}`};
    if (apply) await client.patch(existing._id).set({'seo.image': image}).commit();
    else console.log(`Would add a social image to ${pageKey} metadata.`);
  }
}

const pages = await client.fetch<ExistingPage[]>(
  `*[_type in ["aboutPage", "servicesPage", "industry", "service", "solution", "insight", "insightCategory", "project"]]{
    _id, _type, title, seo, heroBackground, heroImage, heroImageListLeft[]{image}, mainImage, thumbnail,
    images[]{fieldName, image}
  }`,
);
const categoryImages = await client.fetch<Array<{_id: string; firstInsight?: {mainImage?: ImageValue; thumbnail?: ImageValue}}>>(
  `*[_type == "insightCategory"]{_id, "firstInsight": *[_type == "insight" && references(^._id)] | order(publishedAt desc)[0]{mainImage, thumbnail}}`,
);
const categoryImageById = new Map(categoryImages.map((category) => [category._id, category.firstInsight?.mainImage || category.firstInsight?.thumbnail]));

for (const page of pages) {
  if (page.seo?.image?.asset?._ref) continue;
  const sourceImage = page._type === 'aboutPage'
    ? page.heroBackground
    : page._type === 'service'
      ? page.heroImageListLeft?.[0]?.image
      : page._type === 'industry'
        ? page.images?.find((image) => image.fieldName === 'Industry - Hero - Visual')?.image
        : page._type === 'solution'
          ? page.images?.find((image) => image.fieldName === 'Solution - Hero - Img')?.image
          : page._type === 'insight'
            ? page.mainImage || page.thumbnail
            : page._type === 'insightCategory'
              ? categoryImageById.get(page._id)
              : page._type === 'project'
                ? page.heroImage
                : undefined;
  const image = sourceImage?.asset?._ref ? sourceImage : defaultImage;
  const value = {...image, alt: image === defaultImage ? `Vantage Studio — ${page.title || page._type}` : page.title || page._type};
  if (apply) await client.patch(page._id).set({'seo.image': value}).commit();
  else console.log(`Would add a social image to ${page._type}: ${page.title || page._id}.`);
}

console.log(`${apply ? 'Synchronized' : 'Dry run:'} ${staticPages.length} static routes and ${pages.length} Sanity content documents.`);
