import {sanity} from './client';

export async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  return sanity.fetch<T>(query, params);
}

const serviceSectionFields = `challengeSection{eyebrow, heading, body, cards[]{_key, title, body}, contactPrompt, cta{label, url}}, solutionSection{eyebrow, heading, body, cards[]{_key, title, body}, cta{topLabel, buttonLabel, url}}, includedSection{eyebrow, image{..., asset->{_id, url, metadata{dimensions}}}, heading, body, features, cta{label, url}}, audienceSection{eyebrow, image{..., asset->{_id, url, metadata{dimensions}}}, heading, body, features, cta{label, url}}`;
const pageFields = `_id, _type, title, "slug": slug.current, summary, tag, body, heroHeading, heroSubheading, heroVisual{..., asset->{_id, url, metadata{dimensions}}}, heroCta{topLabel, buttonLabel, url}, heroHelpText, problemSection{eyebrow, heading, body, cards[]{_key, title, body}, contactPrompt, cta{label, url}}, solutionSection{eyebrow, heading, body, cards[]{_key, title, body}, cta{topLabel, buttonLabel, url}}, deliverySection{eyebrow, heading, body, cards[]{_key, title, body}, contactPrompt, cta{label, url}}, audienceSection{eyebrow, heading, body, features, image{..., asset->{_id, url, metadata{dimensions}}}, cta{label, url}}, approachSection{eyebrow, heading, body, points, cta{label, url}}, benefits[]{_key, heading, subheading}, challengeHeading, challengeSubheading, challengeCards[]{_key, heading, subheading}, businessOutcomesHeading, businessOutcomesSubheading, businessOutcomesCards[]{_key, heading, subheading}, businessOutcomesImage, valuePropositionHeading, valuePropositionSubheading, valuePropositionFeatures, valuePropositionImage, approachHeading, approachSubheading, heroImageListLeft[]{_key, label, image, alt}, heroImageListRight[]{_key, label, image, alt}, clientLogos[]{_key, name, image, alt}, ${serviceSectionFields}, problemEyebrow, problemHelpText, problemCta{label, url}, solutionEyebrow, solutionCta{topLabel, buttonLabel, url}, includedEyebrow, includedCta{label, url}, audienceEyebrow, audienceCta{label, url}, processSection{eyebrow, heading, body, steps[]{_key, heading, body}, helpText, cta{label, url}}, pricingSection{eyebrow, heading, intro, fromLabel, includes, cta{label, url}}, faqSection{heading, description, supportText, cta{label, url}}, closingSection{heading, body, cta{topLabel, buttonLabel, url}}, simpleHeading, simplePageName, serviceIdentifier, priceTag, priceAmount, priceBestFor, solutionSubheading, sections[]{_key, heading, body, items, cards[]{_key, title, body}}, body[]{..., children[]{...}}, faqs[]{_key, question, answer}, seo, mainImage, thumbnail, images[]{fieldName, sourceUrl, image}, featured, author, publishedAt, "category": category->{title, "slug": slug.current}`;
export const listByType = () => `*[_type == $type && defined(slug.current)] | order(_createdAt asc) { ${pageFields} }`;
export const bySlug = () => `*[_type == $type && slug.current == $slug][0] { ${pageFields} }`;

const projectPreviewFields = `_id, title, clientName, "slug": slug.current, tags, summary, clientLogo{..., alt, asset->{_id, url, metadata{dimensions}}}, heroImage{..., alt, asset->{_id, url, metadata{dimensions}}}, previewResults[]{_key, title, body}`;
const projectCaseStudyFields = `${projectPreviewFields}, heroHeading, heroSubheading, overviewTag, overviewHeading, overviewBody[]{..., children[]{...}}, overviewContactPrompt, overviewCta{label, url}, overviewFacts[]{_key, title, body}, sections[]{_key, eyebrow, heading, body, image{..., alt, asset->{_id, url, metadata{dimensions}}}, items, cards[]{_key, title, body}, contactPrompt, cta{label, url}}, gallery[]{..., alt, asset->{_id, url, metadata{dimensions}}}, closingSection{heading, body, cta{topLabel, buttonLabel, url}}, "industry": industry->{_id, title, "slug": slug.current}, "services": services[]->{_id, title, "slug": slug.current}, publishedAt, seo{title, description, canonicalUrl, image{..., alt, asset->{_id, url, metadata{dimensions}}}}`;
export const projectsIndexQuery = () => `*[_type == "project" && defined(slug.current)] | order(publishedAt desc, _createdAt desc) { ${projectPreviewFields} }`;
export const projectBySlugQuery = () => `*[_type == "project" && slug.current == $slug][0] { ${projectCaseStudyFields} }`;
export const allProjectsQuery = () => `*[_type == "project" && defined(slug.current)] | order(publishedAt desc, _createdAt desc) { ${projectCaseStudyFields} }`;

export const categoriesWithInsights = () => `*[_type == "insightCategory" && defined(slug.current)] | order(_createdAt asc) { _id, title, "slug": slug.current, seo, "relatedInsights": *[_type == "insight" && references(^._id)] | order(publishedAt desc) { _id, title, "slug": slug.current, summary, mainImage, thumbnail } }`;

export const insightsIndexQuery = () => `*[_type == "insight" && defined(slug.current)] | order(publishedAt desc, _createdAt desc) {
  _id, title, "slug": slug.current, summary, mainImage, thumbnail, featured, publishedAt,
  "category": category->{title, "slug": slug.current}
}`;

export const latestInsightsQuery = () => `*[_type == "insight" && defined(slug.current)] {
  _id, title, "slug": slug.current, summary, mainImage, thumbnail,
  "category": category->{title, "slug": slug.current}
}`;

export const insightCategoriesQuery = () => `*[_type == "insightCategory" && defined(slug.current)] | order(title asc) {
  _id, title, "slug": slug.current
}`;

export const staticPageMetadataQuery = () => `*[_type == "sitePageMetadata" && pageKey == $pageKey][0]{_id, title, pageKey, seo{title, description, canonicalUrl, image{..., asset->{_id, url}}}}`;

export const aboutPageQuery = () => `*[_type == "aboutPage" && _id == "aboutPage"][0] {
  _id, title,
  heroEyebrow, heroHeading, heroIntro, heroBackground, heroBackgroundAlt,
  beliefsEyebrow, beliefsHeading, beliefsPoints[]{_key, number, heading, body}, beliefsBody, beliefsCtaLabel, beliefsCtaUrl, beliefsImage, beliefsImageAlt,
  storyHeading, storyBody, storyPoints[]{_key, number, heading, body},
  testimonialQuote, testimonialRating, testimonialName, testimonialContext, testimonialPortrait, testimonialPortraitAlt, "testimonialLogoUrl": testimonialLogo.asset->url, testimonialLogoAlt,
  processEyebrow, processHeading, processPoints[]{_key, number, heading, body}, processBody, processCtaLabel, processCtaUrl, processImage, processImageAlt,
  closingHeading, closingBody, closingImage, closingImageAlt, closingLinkLabel, closingButtonLabel, closingCtaUrl,
  seo
}`;

export const homePageQuery = () => `*[_type == "homePage" && _id == "homePage"][0] {
  _id, title,
  heroHeading, heroIntro, heroBackground, heroCtaLabel, heroCtaUrl, heroSecondaryLabel,
  heroPoints[]{_key, number, heading, body},
  trustedHeading, trustedLogos[]{_key, name, image, alt},
  challengeHeading, challengeBody, challengePoints[]{_key, heading, body, image, imageAlt},
  workEyebrow, workHeading, workBody,
  "featuredProjects": featuredProjects[]->{_id, title, clientName, "slug": slug.current, tags, summary, heroImage, clientLogo},
  proofHeading, proofBody, proofPoints[]{_key, label, value},
  pricingEyebrow, pricingHeading, pricingBody, packages[]{_key, eyebrow, title, price, description, features, bestFor, buttonLabel, buttonUrl},
  faqHeading, faqBody, faqCtaLabel, faqCtaUrl, faqs[]{_key, question, answer},
  closingHeading, closingBody, closingImage, closingLinkLabel, closingButtonLabel, closingCtaUrl,
  seo
}`;

export const pricingPageQuery = () => `*[_type == "pricingPage" && _id == "pricingPage"][0] {
  _id, title, introHeading, introDescription, proofHeading, proofDescription,
  proofItems[]{_key, number, heading, body},
  closingHeading, closingBody, closingImage{..., asset->{_id, url, metadata{dimensions}}}, closingCta{topLabel, buttonLabel, url},
  seo{title, description, canonicalUrl, image{..., asset->{_id, url}}}
}`;

export const servicesPageQuery = () => `*[_type == "servicesPage" && _id == "servicesPage"][0] {
  _id, title, heroEyebrow, heroHeading, heroSubheading,
  groups[]{_key, heading, subheading, serviceIdentifier},
  closingHeading, closingBody, closingLinkLabel, closingButtonLabel, closingCtaUrl,
  seo
}`;

export const industriesPageQuery = () => `*[_type == "industriesPage" && _id == "industriesPage"][0] {
  _id, title, heroEyebrow, heroHeading, heroSubheading, heroCtaLabel, heroCtaButtonLabel, heroCtaUrl,
  "industries": industries[]->{_id, title, "slug": slug.current, simplePageName, simpleHeading, heroHeading, heroSubheading, summary, images, "heroVisual": images[fieldName == "Industry - Hero - Visual"][0].image},
  closingHeading, closingBody, closingCtaLabel, closingCtaButtonLabel, closingCtaUrl,
  seo{title, description, canonicalUrl, image{..., asset->{_id, url}}}
}`;

export const solutionsPageQuery = () => `*[_type == "solutionsPage" && _id == "solutionsPage"][0] {
  _id, title, heroEyebrow, heroHeading, heroSubheading, heroCta{topLabel, buttonLabel, url},
  "solutions": solutions[]->{_id, _type, title, "slug": slug.current, simplePageName, heroHeading, heroSubheading, heroVisual{..., asset->{_id, url, metadata{dimensions}}}},
  closingSection{heading, body, cta{topLabel, buttonLabel, url}},
  seo{title, description, canonicalUrl, image{..., asset->{_id, url}}}
}`;
