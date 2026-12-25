export interface CmsPage {
  _id: string;
  _type?: string;
  title: string;
  slug: string;
  summary?: string;
  heroHeading?: string;
  heroSubheading?: string;
  sections?: {heading?: string; body?: string; items?: string[]; cards?: {title?: string; body?: string}[]}[];
  problemSection?: {eyebrow?: string; heading?: string; body?: string; cards?: {title?: string; body?: string}[]; contactPrompt?: string; cta?: {label?: string; url?: string}};
  deliverySection?: {eyebrow?: string; heading?: string; body?: string; cards?: {title?: string; body?: string}[]; contactPrompt?: string; cta?: {label?: string; url?: string}};
  approachSection?: {eyebrow?: string; heading?: string; body?: string; points?: string[]; cta?: {label?: string; url?: string}};
  benefits?: {heading?: string; subheading?: string}[];
  challengeHeading?: string;
  challengeSubheading?: string;
  challengeCards?: {heading?: string; subheading?: string}[];
  businessOutcomesHeading?: string;
  businessOutcomesSubheading?: string;
  businessOutcomesCards?: {heading?: string; subheading?: string}[];
  businessOutcomesImage?: any;
  valuePropositionHeading?: string;
  valuePropositionSubheading?: string;
  valuePropositionFeatures?: string[];
  valuePropositionImage?: any;
  approachHeading?: string;
  approachSubheading?: string;
  heroVisual?: any;
  challengeSection?: {eyebrow?: string; heading?: string; body?: string; cards?: {title?: string; body?: string}[]; contactPrompt?: string; cta?: {label?: string; url?: string}};
  solutionSection?: {eyebrow?: string; heading?: string; body?: string; cards?: {title?: string; body?: string}[]; cta?: {topLabel?: string; buttonLabel?: string; url?: string}};
  includedSection?: {eyebrow?: string; image?: any; heading?: string; body?: string; features?: string[]; cta?: {label?: string; url?: string}};
  audienceSection?: {eyebrow?: string; image?: any; heading?: string; body?: string; features?: string[]; cta?: {label?: string; url?: string}};
  faqs?: {question: string; answer: string}[];
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
  mainImage?: any;
  thumbnail?: any;
  images?: {fieldName: string; sourceUrl?: string; image?: any}[];
  simpleHeading?: string;
  simplePageName?: string;
  serviceIdentifier?: string;
  heroCta?: {topLabel?: string; buttonLabel?: string; url?: string};
  heroHelpText?: string;
  heroImageListLeft?: {label?: string; image?: any; alt?: string}[];
  heroImageListRight?: {label?: string; image?: any; alt?: string}[];
  problemEyebrow?: string;
  problemHelpText?: string;
  problemCta?: {label?: string; url?: string};
  solutionEyebrow?: string;
  solutionCta?: {topLabel?: string; buttonLabel?: string; url?: string};
  includedEyebrow?: string;
  includedCta?: {label?: string; url?: string};
  audienceEyebrow?: string;
  audienceCta?: {label?: string; url?: string};
  processSection?: {eyebrow?: string; heading?: string; body?: string; steps?: {_key?: string; heading?: string; body?: string}[]; helpText?: string; cta?: {label?: string; url?: string}};
  pricingSection?: {eyebrow?: string; heading?: string; intro?: string; fromLabel?: string; includes?: string[]; cta?: {label?: string; url?: string}};
  faqSection?: {heading?: string; description?: string; supportText?: string; cta?: {label?: string; url?: string}};
  closingSection?: {heading?: string; body?: string; cta?: {topLabel?: string; buttonLabel?: string; url?: string}};
  clientLogos?: {name: string; image?: any; alt?: string}[];
  priceTag?: string;
  priceAmount?: string;
  priceBestFor?: string;
  solutionSubheading?: string;
  tag?: string;
  author?: string;
  publishedAt?: string;
  featured?: boolean;
  category?: {title: string; slug: string};
  body?: {_key: string; _type: string; style?: string; children?: {_key: string; _type: string; text: string; marks?: string[]}[]}[];
  relatedInsights?: Pick<CmsPage, '_id' | 'title' | 'slug' | 'summary' | 'mainImage' | 'thumbnail'>[];
}

export interface InsightIndexItem {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  mainImage?: any;
  thumbnail?: any;
  featured?: boolean;
  publishedAt?: string;
  category?: {title: string; slug: string};
}

export interface InsightCategoryItem {
  _id: string;
  title: string;
  slug: string;
}

export interface AboutPoint {
  _key?: string;
  number?: string;
  heading: string;
  body: string;
}

export interface AboutPageContent {
  _id: string;
  title: string;
  heroEyebrow?: string;
  heroHeading: string;
  heroIntro: string;
  heroBackground?: any;
  heroBackgroundAlt?: string;
  beliefsEyebrow?: string;
  beliefsHeading: string;
  beliefsPoints?: AboutPoint[];
  beliefsBody?: string;
  beliefsCtaLabel?: string;
  beliefsCtaUrl?: string;
  beliefsImage?: any;
  beliefsImageAlt?: string;
  storyHeading: string;
  storyBody?: string;
  storyPoints?: AboutPoint[];
  testimonialQuote: string;
  testimonialRating?: number;
  testimonialName: string;
  testimonialContext?: string;
  testimonialPortrait?: any;
  testimonialPortraitAlt?: string;
  testimonialLogoUrl?: string;
  testimonialLogoAlt?: string;
  processEyebrow?: string;
  processHeading: string;
  processPoints?: AboutPoint[];
  processBody?: string;
  processCtaLabel?: string;
  processCtaUrl?: string;
  processImage?: any;
  processImageAlt?: string;
  closingHeading: string;
  closingBody?: string;
  closingImage?: any;
  closingImageAlt?: string;
  closingLinkLabel?: string;
  closingButtonLabel?: string;
  closingCtaUrl?: string;
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
}

export interface HomePoint { _key?: string; number?: string; heading: string; body: string; image?: any; imageAlt?: string }
export interface HomeMetric { _key?: string; label: string; value: string }
export interface HomePackage { _key?: string; eyebrow?: string; title: string; price?: string; description: string; features?: string[]; bestFor?: string; buttonLabel?: string; buttonUrl?: string }
export interface HomeProject { _id: string; title: string; clientName?: string; slug: string; tags?: string[]; summary?: string; heroImage?: any; clientLogo?: any; previewResults?: {_key?: string; title?: string; body?: string}[] }
export interface ProjectCaseStudy extends HomeProject {
  heroHeading?: string;
  heroSubheading?: string;
  overviewTag?: string;
  overviewHeading?: string;
  overviewBody?: CmsPage['body'];
  overviewContactPrompt?: string;
  overviewCta?: {label?: string; url?: string};
  overviewFacts?: {_key?: string; title?: string; body?: string}[];
  sections?: {_key?: string; eyebrow?: string; heading?: string; body?: string; image?: any; items?: string[]; cards?: {_key?: string; title?: string; body?: string}[]; contactPrompt?: string; cta?: {label?: string; url?: string}}[];
  gallery?: any[];
  closingSection?: {heading?: string; body?: string; cta?: {topLabel?: string; buttonLabel?: string; url?: string}};
  industry?: {title: string; slug: string};
  services?: {title: string; slug: string}[];
  publishedAt?: string;
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
}
export interface HomePageContent {
  heroProjectImagesLeft?: import('@sanity/image-url').SanityImageSource[];
  heroProjectImagesRight?: import('@sanity/image-url').SanityImageSource[];
  _id: string;
  title: string;
  heroHeading: string;
  heroIntro: string;
  heroBackground?: any;
  heroCtaLabel?: string;
  heroCtaUrl?: string;
  heroSecondaryLabel?: string;
  heroPoints?: HomePoint[];
  trustedHeading?: string;
  trustedLogos?: Array<{_key?: string; name: string; image: any; alt?: string}>;
  challengeHeading?: string;
  challengeBody?: string;
  challengePoints?: HomePoint[];
  workEyebrow?: string;
  workHeading?: string;
  workBody?: string;
  featuredProjects?: (HomeProject & {heroGallery?: import('@sanity/image-url').SanityImageSource[]})[];
  proofHeading?: string;
  proofBody?: string;
  proofPoints?: HomeMetric[];
  pricingEyebrow?: string;
  pricingHeading?: string;
  pricingBody?: string;
  packages?: HomePackage[];
  faqHeading?: string;
  faqBody?: string;
  faqCtaLabel?: string;
  faqCtaUrl?: string;
  faqs?: Array<{_key?: string; question: string; answer: string}>;
  closingHeading?: string;
  closingBody?: string;
  closingImage?: any;
  closingLinkLabel?: string;
  closingButtonLabel?: string;
  closingCtaUrl?: string;
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
}

export interface PricingPageContent {
  _id: string;
  title: string;
  introHeading?: string;
  introDescription?: string;
  proofHeading?: string;
  proofDescription?: string;
  proofItems?: Array<{_key?: string; number?: string; heading: string; body?: string}>;
  closingHeading?: string;
  closingBody?: string;
  closingImage?: any;
  closingCta?: {topLabel?: string; buttonLabel?: string; url?: string};
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
}

export interface ServicesPageContent {
  _id: string;
  title: string;
  heroEyebrow?: string;
  heroHeading: string;
  heroSubheading: string;
  groups?: Array<{_key?: string; heading: string; subheading: string; serviceIdentifier: string}>;
  closingHeading?: string;
  closingBody?: string;
  closingLinkLabel?: string;
  closingButtonLabel?: string;
  closingCtaUrl?: string;
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
}

export interface SitePageMetadata {
  _id: string;
  title: string;
  pageKey: string;
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
}

export interface IndustriesPageContent {
  _id: string;
  title: string;
  heroEyebrow?: string;
  heroHeading: string;
  heroSubheading?: string;
  heroCtaLabel?: string;
  heroCtaButtonLabel?: string;
  heroCtaUrl?: string;
  industries?: CmsPage[];
  closingHeading?: string;
  closingBody?: string;
  closingCtaLabel?: string;
  closingCtaButtonLabel?: string;
  closingCtaUrl?: string;
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
}

export interface SolutionsPageContent {
  _id: string;
  title: string;
  heroEyebrow?: string;
  heroHeading?: string;
  heroSubheading?: string;
  heroCta?: {topLabel?: string; buttonLabel?: string; url?: string};
  solutions?: CmsPage[];
  closingSection?: {heading?: string; body?: string; cta?: {topLabel?: string; buttonLabel?: string; url?: string}};
  seo?: {title?: string; description?: string; canonicalUrl?: string; image?: any};
}

export function originalField(page: CmsPage, key: string): string {
  const section = (index: number) => page.sections?.[index];
  const cardValue = (sectionIndex: number, cardIndex: number, field: 'title' | 'body') => section(sectionIndex)?.cards?.[cardIndex - 1]?.[field];
  const itemValue = (sectionIndex: number, itemIndex: number) => section(sectionIndex)?.items?.[itemIndex - 1];
  let value: string | undefined;

  if (page._type === 'industry') {
    if (key === 'Industry Tag Name') value = page.tag;
    else if (key === 'Industry - Hero - Heading') value = page.heroHeading;
    else if (key === 'Industry - Hero- Subheading') value = page.heroSubheading;
    else if (key === 'Simple Heading' || key === 'Simple Page Name') value = page.simplePageName || page.simpleHeading;
    else if (/^Industry - Benefit - Heading \d+$/.test(key)) value = page.benefits?.[Number(key.match(/\d+$/)?.[0]) - 1]?.heading ?? cardValue(0, Number(key.match(/\d+$/)?.[0]), 'title');
    else if (/^Industry - Benefit - Subheading \d+$/.test(key)) value = page.benefits?.[Number(key.match(/\d+$/)?.[0]) - 1]?.subheading ?? cardValue(0, Number(key.match(/\d+$/)?.[0]), 'body');
    else if (key === 'Industry - Challenges - Heading') value = page.challengeHeading ?? section(1)?.heading;
    else if (key === 'Industry - Challenges - Subheading') value = page.challengeSubheading ?? section(1)?.body;
    else if (/^Industry - Challenges - Card Heading \d+$/.test(key)) value = page.challengeCards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.heading ?? cardValue(1, Number(key.match(/\d+$/)?.[0]), 'title');
    else if (/^Industry - Challenges - Card Subheading \d+$/.test(key)) value = page.challengeCards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.subheading ?? cardValue(1, Number(key.match(/\d+$/)?.[0]), 'body');
    else if (key === 'Industry - Business Outcomes - Heading') value = page.businessOutcomesHeading ?? section(2)?.heading;
    else if (key === 'Industry - Business Outcomes - Subheading') value = page.businessOutcomesSubheading ?? section(2)?.body;
    else if (/^Industry - Business Outcomes - Card Heading \d+$/.test(key)) value = page.businessOutcomesCards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.heading ?? cardValue(2, Number(key.match(/\d+$/)?.[0]), 'title');
    else if (/^Industry - Business Outcomes - Card Subheading \d+$/.test(key)) value = page.businessOutcomesCards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.subheading ?? cardValue(2, Number(key.match(/\d+$/)?.[0]), 'body');
    else if (key === 'Industry - Value Proposition - Heading') value = page.valuePropositionHeading ?? section(3)?.heading;
    else if (key === 'Industry - Value Proposition - Subheading') value = page.valuePropositionSubheading ?? section(3)?.body;
    else if (/^Industry - Value Proposition - Check \d+$/.test(key)) value = page.valuePropositionFeatures?.[Number(key.match(/\d+$/)?.[0]) - 1] ?? itemValue(3, Number(key.match(/\d+$/)?.[0]));
    else if (key === 'Industry - Our Approach - Heading') value = page.approachHeading ?? section(4)?.heading;
    else if (key === 'Industry - Our Approach - Subheading') value = page.approachSubheading ?? section(4)?.body;
    else value = faqField(page, key, 'Industry - FAQ');
  } else if (page._type === 'service') {
    const challenge = page.challengeSection;
    const solution = page.solutionSection;
    const included = page.includedSection;
    const audience = page.audienceSection;
    if (key === 'Service Tag Name') value = page.tag;
    else if (key === 'Service - Hero - Heading') value = page.heroHeading;
    else if (key === 'Service - Hero- Subheading') value = page.heroSubheading;
    else if (key === 'Simple Page Name') value = page.simplePageName;
    else if (key === 'Service Identificator') value = page.serviceIdentifier;
    else if (key === 'Service - Price - Tag') value = page.priceTag;
    else if (key === 'Service - Price - Price') value = page.priceAmount;
    else if (key === 'Service - Price - Best for') value = page.priceBestFor;
    else if (key === 'Service - Problem - Heading') value = challenge?.heading ?? section(0)?.heading;
    else if (key === 'Service - Problem - Subheading') value = challenge?.body ?? section(0)?.body;
    else if (/^Service - Problem - Heading \d+$/.test(key)) value = challenge?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.title ?? cardValue(0, Number(key.match(/\d+$/)?.[0]), 'title');
    else if (/^Service - Problem - Subheading \d+$/.test(key)) value = challenge?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.body ?? cardValue(0, Number(key.match(/\d+$/)?.[0]), 'body');
    else if (key === 'Service - Solution - Heading') value = solution?.heading ?? section(1)?.heading;
    else if (key === 'Service - Solution - Subheading') value = solution?.body ?? section(1)?.body;
    else if (/^Service - Solution - Card Heading \d+$/.test(key)) value = solution?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.title ?? cardValue(1, Number(key.match(/\d+$/)?.[0]), 'title');
    else if (/^Service - Solution - Card Subheading \d+$/.test(key)) value = solution?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.body ?? cardValue(1, Number(key.match(/\d+$/)?.[0]), 'body');
    else if (key === "Service - What's included - Heading") value = included?.heading ?? section(2)?.heading;
    else if (key === "Service - What's included - Subheading") value = included?.body ?? section(2)?.body;
    else if (/^Service - What's included - Check \d+$/.test(key)) value = included?.features?.[Number(key.match(/\d+$/)?.[0]) - 1] ?? itemValue(2, Number(key.match(/\d+$/)?.[0]));
    else if (key === 'Service - Who is it for - Heading') value = audience?.heading ?? section(3)?.heading;
    else if (key === 'Service - Who is it for - Subheading') value = audience?.body ?? section(3)?.body;
    else if (/^Service - Who is it for - Check \d+$/.test(key)) value = audience?.features?.[Number(key.match(/\d+$/)?.[0]) - 1] ?? itemValue(3, Number(key.match(/\d+$/)?.[0]));
    else if (key === 'Service - Price - Heading') value = section(4)?.heading;
    else if (key === 'Service - Price - Subheading') value = section(4)?.body;
    else if (/^Service - Price - Check \d+$/.test(key)) value = page.pricingSection?.includes?.[Number(key.match(/\d+$/)?.[0]) - 1] ?? itemValue(4, Number(key.match(/\d+$/)?.[0]));
    else value = faqField(page, key, 'Service - FAQs');
  } else if (page._type === 'solution') {
    const problem = page.problemSection;
    const solution = page.solutionSection;
    const delivery = page.deliverySection;
    const audience = page.audienceSection;
    if (key === 'Solution Tag Name') value = page.tag;
    else if (key === 'Solution - Hero - Heading') value = page.heroHeading;
    else if (key === 'Solution - Hero - Subheading') value = page.heroSubheading;
    else if (key === 'Simple Page Name') value = page.simplePageName;
    else if (key === 'Soltuion - Solution - Subheading') value = solution?.body ?? page.solutionSubheading;
    else if (key === 'Solution - Problem - Heading') value = problem?.heading ?? section(0)?.heading;
    else if (key === 'Solution - Problem - Subheading') value = problem?.body ?? section(0)?.body;
    else if (/^Solution - Problem - Card Heading \d+$/.test(key)) value = problem?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.title ?? cardValue(0, Number(key.match(/\d+$/)?.[0]), 'title');
    else if (/^Solution - Problem - Card Subheading \d+$/.test(key)) value = problem?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.body ?? cardValue(0, Number(key.match(/\d+$/)?.[0]), 'body');
    else if (key === 'Solution - Solution - Heading') value = solution?.heading ?? section(1)?.heading;
    else if (/^Solution - Solution - Card Heading \d+$/.test(key)) value = solution?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.title ?? cardValue(1, Number(key.match(/\d+$/)?.[0]), 'title');
    else if (/^Solution - Solution - Card Subheading \d+$/.test(key)) value = solution?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.body ?? cardValue(1, Number(key.match(/\d+$/)?.[0]), 'body');
    else if (key === 'Solution - What we deliver - Heading') value = delivery?.heading ?? section(2)?.heading;
    else if (key === 'Solution - What we deliver - Subheading') value = delivery?.body ?? section(2)?.body;
    else if (/^Solution - What we deliver - Card Heading \d+$/.test(key)) value = delivery?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.title ?? cardValue(2, Number(key.match(/\d+$/)?.[0]), 'title');
    else if (/^Solution - What we deliver - Card Subheading \d+$/.test(key)) value = delivery?.cards?.[Number(key.match(/\d+$/)?.[0]) - 1]?.body ?? cardValue(2, Number(key.match(/\d+$/)?.[0]), 'body');
    else if (key === "Solution - Who's it for - Heading") value = audience?.heading ?? section(3)?.heading;
    else if (key === "Solution - Who's it for - Subheading") value = audience?.body ?? section(3)?.body;
    else if (/^Solution - Who's it for - Feature \d+$/.test(key)) value = audience?.features?.[Number(key.match(/\d+$/)?.[0]) - 1] ?? itemValue(3, Number(key.match(/\d+$/)?.[0]));
    else value = faqField(page, key, 'Solution - FAQs');
  } else if (page._type === 'insight') {
    if (key === 'Insight Title Name') value = page.title;
    else if (key === 'Post Summary') value = page.summary;
    else if (key === 'Written by') value = page.author;
    else if (key === 'Insight Category') value = page.category?.title;
    else if (key === 'Published') value = page.publishedAt;
  }

  return value ?? '';
}

function faqField(page: CmsPage, key: string, prefix: string): string | undefined {
  const match = key.match(new RegExp(`^${prefix} - (Question|Answer) (\\d+)$`));
  if (!match) return undefined;
  const faq = page.faqs?.[Number(match[2]) - 1];
  return match[1] === 'Question' ? faq?.question : faq?.answer;
}
