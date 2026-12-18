import {JSDOM} from 'jsdom';
import {sanityImage, sanityResponsiveImage} from '@/lib/sanity/image';
import {getSourcePage} from '@/utils/source-pages';
import {originalField, type CmsPage} from '@/types/content';

type CmsKind = 'industry' | 'service' | 'solution' | 'insight';
type CmsImage = {fieldName: string; sourceUrl?: string; image?: {asset?: {_ref?: string}}};
type DetailPage = CmsPage & {heroImages?: {label?: string; image?: unknown; alt?: string}[]; images?: CmsImage[]; mainImage?: unknown; thumbnail?: unknown; category?: {title: string; slug: string}};

const templates: Record<CmsKind, string> = {
  industry: 'detail_industries', service: 'detail_services', solution: 'detail_solutions', insight: 'detail_insights',
};

const pair = (prefix: string, count: number) => Array.from({length: count}, (_, index) => [`${prefix} ${index + 1}`]);
const industryFields = [
  'Industry Tag Name', 'Industry - Hero - Heading', 'Industry - Hero- Subheading', 'Industry - Hero - Visual',
  ...pair('Industry - Benefit - Heading', 4).flatMap((key, index) => [key[0], `Industry - Benefit - Subheading ${index + 1}`]),
  'Industry - Challenges - Heading', 'Industry - Challenges - Subheading',
  ...pair('Industry - Challenges - Card Heading', 3).flatMap((key, index) => [key[0], `Industry - Challenges - Card Subheading ${index + 1}`]),
  'Industry - Business Outcomes - Heading', 'Industry - Business Outcomes - Subheading',
  'Industry - Business Outcomes - Card Heading 1', 'Industry - Business Outcomes - Card Subheading 1',
  'Industry - Business Outcomes - Card Heading 2', 'Industry - Business Outcomes - Card Subheading 2',
  'Industry - Business Outcomes - Visual',
  'Industry - Business Outcomes - Card Heading 3', 'Industry - Business Outcomes - Card Subheading 3',
  'Industry - Business Outcomes - Card Heading 4', 'Industry - Business Outcomes - Card Subheading 4',
  'Industry - Value Proposition - Heading', 'Industry - Value Proposition - Subheading',
  'Industry - Value Proposition - Check 1', 'Industry - Value Proposition - Check 2', 'Industry - Value Proposition - Check 3',
  'Industry - Value Proposition - Visual', 'Industry - Our Approach - Heading', 'Industry - Our Approach - Subheading',
  ...Array.from({length: 5}, (_, index) => [`Industry - FAQ - Question ${index + 1}`, `Industry - FAQ - Answer ${index + 1}`]).flat(),
];

const serviceFields = [
  'Service Tag Name', 'Service - Hero - Heading', 'Service - Hero- Subheading',
  ...Array.from({length: 2}, () => Array.from({length: 6}, (_, index) => `Service - Hero - Img ${index + 1}`)).flat(),
  'Service - Problem - Heading', 'Service - Problem - Subheading', 'Service - Problem - Heading 1', 'Service - Problem - Subheading 1',
  'Service - Problem - Heading 2', 'Service - Problem - Subheading 2',
  ...Array.from({length: 2}, (_, index) => [`Service - Solution - Card Heading ${index + 1}`, `Service - Solution - Card Subheading ${index + 1}`]).flat(),
  'Service - Solution - Heading', 'Service - Solution - Subheading',
  ...Array.from({length: 2}, (_, index) => [`Service - Solution - Card Heading ${index + 3}`, `Service - Solution - Card Subheading ${index + 3}`]).flat(),
  "Service - What's included - Image", "Service - What's included - Heading",
  "Service - What's included - Check 1", "Service - What's included - Check 2", "Service - What's included - Check 3", "Service - What's included - Subheading",
  'Service - Who is it for - Heading',
  'Service - Who is it for - Check 1', 'Service - Who is it for - Check 2', 'Service - Who is it for - Check 3', 'Service - Who is it for - Subheading', 'Service - Who is it for - Image',
  'Service - Price - Tag', 'Service - Price - Heading', 'Service - Price - Price', 'Service - Price - Subheading',
  ...Array.from({length: 5}, (_, index) => `Service - Price - Check ${index + 1}`), 'Service - Price - Best for',
  ...Array.from({length: 5}, (_, index) => [`Service - FAQs - Question ${index + 1}`, `Service - FAQs - Answer ${index + 1}`]).flat(),
];

const solutionFields = [
  'Solution Tag Name', 'Solution - Hero - Heading', 'Solution - Hero - Subheading', 'Solution - Hero - Img',
  'Solution - Problem - Heading', 'Solution - Problem - Subheading',
  ...Array.from({length: 2}, (_, index) => [`Solution - Problem - Card Heading ${index + 1}`, `Solution - Problem - Card Subheading ${index + 1}`]).flat(),
  'Solution - Solution - Heading', 'Soltuion - Solution - Subheading',
  ...Array.from({length: 4}, (_, index) => [`Solution - Solution - Card Heading ${index + 1}`, `Solution - Solution - Card Subheading ${index + 1}`]).flat(),
  'Solution - What we deliver - Heading', 'Solution - What we deliver - Subheading',
  ...Array.from({length: 4}, (_, index) => [`Solution - What we deliver - Card Heading ${index + 1}`, `Solution - What we deliver - Card Subheading ${index + 1}`]).flat(),
  "Solution - Who's it for - Heading", "Solution - Who's it for - Subheading",
  ...Array.from({length: 3}, (_, index) => `Solution - Who's it for - Feature ${index + 1}`), "Solution - Who's it for - Visual",
  ...Array.from({length: 5}, (_, index) => [`Solution - FAQs - Question ${index + 1}`, `Solution - FAQs - Answer ${index + 1}`]).flat(),
];

const insightFields = [
  'Insight Category', 'Insight Title Name', 'Post Summary', 'Main Image', 'Written by', 'Published', 'Post Body',
  'Thumbnail image', 'Insight Category', 'Insight Title Name', 'Post Summary',
];

const fieldOrder: Record<CmsKind, string[]> = {industry: industryFields, service: serviceFields, solution: solutionFields, insight: insightFields};

function safeHref(value: string) {
  try { const url = new URL(value); return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? url.href : ''; }
  catch { return ''; }
}
const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function renderPortableText(blocks: NonNullable<DetailPage['body']>, page: DetailPage) {
  const renderBlock = (block: any) => {
    if (block._type === 'image') {
      const src = sanityImage(block, 1400);
      return src ? `<figure class="w-richtext-align-fullwidth"><img src="${escapeHtml(src)}" alt="${escapeHtml(block.alt || page.title)}" loading="lazy"></figure>` : '';
    }
    const text = (block.children ?? []).map((child: any) => {
      let out = escapeHtml(child.text ?? '');
      for (const mark of child.marks ?? []) {
        const definition = block.markDefs?.find((item: any) => item._key === mark);
        if (definition?._type === 'link') {
          const href = safeHref(definition.href ?? '');
          if (href) out = `<a href="${escapeHtml(href)}">${out}</a>`;
        } else if (mark === 'strong') out = `<strong>${out}</strong>`;
        else if (mark === 'em') out = `<em>${out}</em>`;
        else if (mark === 'underline') out = `<u>${out}</u>`;
        else if (mark === 'code') out = `<code>${out}</code>`;
      }
      return out;
    }).join('');
    const tag = ({h2: 'h2', h3: 'h3', h4: 'h4', blockquote: 'blockquote'} as Record<string, string>)[block.style ?? ''] ?? 'p';
    return `<${tag}>${text}</${tag}>`;
  };
  const output: string[] = [];
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index] as any;
    if (block.listItem) {
      const tag = block.listItem === 'number' ? 'ol' : 'ul';
      const items: string[] = [];
      while (index < blocks.length && (blocks[index] as any).listItem === block.listItem) items.push(`<li>${renderBlock(blocks[index] as any).replace(/^<p>|<\/p>$/g, '')}</li>`), index++;
      index--;
      output.push(`<${tag}>${items.join('')}</${tag}>`);
    } else output.push(renderBlock(block));
  }
  return output.join('');
}

function imageForField(page: DetailPage, field: string) {
  if (field === 'Solution - Hero - Img' && page.heroVisual) return sanityImage(page.heroVisual, 1800);
  if (field === "Solution - Who's it for - Visual" && page.audienceSection?.image) return sanityImage(page.audienceSection.image, 1800);
  if (field === 'Industry - Hero - Visual' && page.heroVisual) return sanityImage(page.heroVisual, 1800);
  if (field === 'Industry - Business Outcomes - Visual' && page.businessOutcomesImage) return sanityImage(page.businessOutcomesImage, 1800);
  if (field === 'Industry - Value Proposition - Visual' && page.valuePropositionImage) return sanityImage(page.valuePropositionImage, 1800);
  if (field === "Service - What's included - Image" && page.includedSection?.image) return sanityImage(page.includedSection.image, 1800);
  if (field === 'Service - Who is it for - Image' && page.audienceSection?.image) return sanityImage(page.audienceSection.image, 1800);
  if (field === 'Main Image' && page.mainImage) return sanityImage(page.mainImage, 1800);
  if (field === 'Thumbnail image' && page.thumbnail) return sanityImage(page.thumbnail, 1200);
  const source = page.images?.find((image) => image.fieldName === field);
  return sanityImage(source?.image, 1800) ?? source?.sourceUrl;
}

function fillServiceHeroImageColumn(document: Document, column: HTMLElement | null, images: NonNullable<DetailPage['heroImageListLeft']>, columnName: 'left' | 'right') {
  if (!column) return;
  const lists = [...column.querySelectorAll<HTMLElement>(':scope > .service_header_image-list')];
  lists.forEach((list, listIndex) => {
    const template = list.querySelector<HTMLElement>(':scope > .service_header_image-wrapper');
    const wrappers = images.flatMap((entry) => {
      const responsive = sanityResponsiveImage(entry.image);
      if (!responsive || !template) return [];
      const wrapper = template.cloneNode(true) as HTMLElement;
      wrapper.removeAttribute('id');
      wrapper.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
      const image = wrapper.querySelector<HTMLImageElement>('img');
      if (image) {
        image.src = responsive.src;
        image.srcset = responsive.srcset;
        image.sizes = '(max-width: 767px) 45vw, (min-width: 1578px) 350px, 23vw';
        image.decoding = 'async';
        image.classList.remove('w-dyn-bind-empty');
        image.alt = entry.alt ?? '';
        image.loading = 'lazy';
      }
      return [wrapper];
    });
    if (!wrappers.length) {
      list.replaceChildren();
      return;
    }

    const sequence = document.createElement('div');
    sequence.className = 'service_header_image-sequence';
    wrappers.forEach((wrapper) => sequence.append(wrapper));
    const duplicate = sequence.cloneNode(true) as HTMLElement;
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
    duplicate.querySelectorAll('img').forEach((image) => image.setAttribute('alt', ''));

    const track = document.createElement('div');
    track.className = `service_header_image-track service_header_image-track-${listIndex + 1} service_header_image-track-${columnName}`;
    track.append(sequence, duplicate);
    list.replaceChildren(track);
    list.classList.add('service_header_image-list--auto-scroll');
  });
}

function setCopy(root: ParentNode, selector: string, value: string | null | undefined, preserveLines = false) {
  if (value == null) return;
  const element = root.querySelector<HTMLElement>(selector);
  if (!element) return;
  element.innerHTML = preserveLines
    ? escapeHtml(value).replace(/\r?\n/g, '<br>')
    : escapeHtml(value);
}

function setAction(document: Document, selector: string, action?: {label?: string; url?: string}) {
  if (!action) return;
  const link = document.querySelector<HTMLAnchorElement>(selector);
  if (!link) return;
  if (action.label !== undefined) link.textContent = action.label;
  if (action.url !== undefined) link.href = action.url;
}

function setSplitAction(document: Document, selector: string, action?: {topLabel?: string; buttonLabel?: string; url?: string}) {
  if (!action) return;
  const link = document.querySelector<HTMLAnchorElement>(selector);
  if (!link) return;
  if (action.topLabel !== undefined) setCopy(document, `${selector} .heading-style-h6`, action.topLabel);
  if (action.buttonLabel !== undefined) setCopy(document, `${selector} .text-color-white`, action.buttonLabel);
  if (action.url !== undefined) link.href = action.url;
}

function fillProcessSteps(section: HTMLElement | null, steps: NonNullable<DetailPage['processSection']>['steps']) {
  if (!section || !steps) return;
  const list = section.querySelector<HTMLElement>('.industry_layout-1_timeline-right');
  const template = list?.querySelector<HTMLElement>('.industry_layout-1_timeline-step');
  if (!list || !template) return;
  list.replaceChildren();
  steps.forEach((step, index) => {
    const item = template.cloneNode(true) as HTMLElement;
    item.classList.toggle('last', index === steps.length - 1);
    item.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
    setCopy(item, '.heading-style-h6', step.heading);
    setCopy(item, 'p', step.body);
    list.append(item);
  });
}

function fillPricingIncludes(section: HTMLElement | null, includes: string[] | undefined) {
  if (!section || !includes) return;
  const list = section.querySelector<HTMLElement>('.pricing-features-list');
  const template = list?.querySelector<HTMLElement>('.home_pricing_feature');
  if (!list || !template) return;
  list.replaceChildren();
  includes.filter((item) => item.trim()).forEach((item) => {
    const row = template.cloneNode(true) as HTMLElement;
    setCopy(row, '.text-size-small', item);
    list.append(row);
  });
}

function valueForField(page: DetailPage, field: string) {
  if (field === 'Insight Category' && page.category?.title) return page.category.title;
  return originalField(page, field);
}

export async function renderCmsSourceTemplate(kind: CmsKind, page: DetailPage, latestInsights: DetailPage[] = []) {
  const source = await getSourcePage(templates[kind]);
  const document = new JSDOM(`<body>${source.html}</body>`).window.document;
  const nodes = [...document.querySelectorAll<HTMLElement>('.w-dyn-bind-empty')];
  const keys = fieldOrder[kind];
  if (nodes.length !== keys.length) throw new Error(`CMS template mapping mismatch for ${kind}: ${nodes.length} nodes, ${keys.length} fields`);
  nodes.forEach((node, index) => {
    const key = keys[index];
    node.classList.remove('w-dyn-bind-empty');
    if (node instanceof document.defaultView!.HTMLImageElement) {
      const src = imageForField(page, key);
      if (src) node.src = src;
      if (kind === 'service') {
        const source = key === "Service - What's included - Image" ? page.includedSection?.image
          : key === 'Service - Who is it for - Image' ? page.audienceSection?.image
          : page.images?.find((image) => image.fieldName === key)?.image;
        const responsive = sanityResponsiveImage(source);
        if (responsive) {
          node.src = responsive.src;
          node.srcset = responsive.srcset;
          node.sizes = '(max-width: 767px) 90vw, 45vw';
          node.decoding = 'async';
        }
      }
      if (!node.alt) {
        const sectionAlt = key === "Service - What's included - Image"
          ? page.includedSection?.image?.alt
          : key === 'Service - Who is it for - Image' || key === "Solution - Who's it for - Visual" ? page.audienceSection?.image?.alt
          : key === 'Solution - Hero - Img' ? page.heroVisual?.alt : undefined;
        node.alt = sectionAlt || page.title;
      }
    } else if (kind === 'insight' && key === 'Post Body') {
      const body = page.body?.length ? renderPortableText(page.body, page) : '';
      node.innerHTML = body || '';
    } else node.textContent = valueForField(page, key);
  });

  if (['industry', 'service', 'solution'].includes(kind)) {
    const faqSection = document.querySelector<HTMLElement>('.home_faq_list-grid')?.closest('section');
    const accordions = [...document.querySelectorAll<HTMLElement>('.home_faq_accordion')];
    accordions.forEach((accordion) => {
      const question = accordion.querySelector('.home_faq_question .heading-style-h5, .home_faq_question .heading-style-h6')?.textContent?.trim();
      const answer = accordion.querySelector('.home_faq_answer .text-size-small')?.textContent?.trim();
      if (!question || !answer) accordion.remove();
    });
    if (faqSection && !faqSection.querySelector('.home_faq_accordion')) faqSection.remove();
  }

  // Keep the original hero columns intact, duplicating each column's own
  // images so they scroll continuously without changing the card layout.
  if (kind === 'service') {
    document.querySelectorAll('.text-style-tagline strong').forEach((strong) => {
      strong.replaceWith(...strong.childNodes);
    });

    setSplitAction(document, '.section_service_header .main-cta-btn', page.heroCta);
    setCopy(document, '.section_service_header .servicee_header_content-left .text-size-small', page.heroHelpText);
    setCopy(document, '.section_service_layout-1 .text-style-tagline', page.challengeSection?.eyebrow ?? page.problemEyebrow);
    setCopy(document, '.section_service_layout-1 .service_layout-1_content-left .text-size-small', page.challengeSection?.contactPrompt ?? page.problemHelpText, true);
    setAction(document, '.section_service_layout-1 .button.w-button', page.challengeSection?.cta ?? page.problemCta);
    document.querySelectorAll<HTMLElement>('.section_service_layout-1 .home_layout-1_item').forEach((item, index) => {
      const number = item.querySelector<HTMLElement>('.home_layout-1_number');
      if (number) number.textContent = String(index + 1).padStart(2, '0');
    });
    setCopy(document, '.section_service_layout-2 .text-style-tagline', page.solutionSection?.eyebrow ?? page.solutionEyebrow);
    setSplitAction(document, '.section_service_layout-2 .main-cta-btn', page.solutionSection?.cta ?? page.solutionCta);
    setCopy(document, '.section_service_layout-4 .text-style-tagline', page.includedSection?.eyebrow ?? page.includedEyebrow);
    setAction(document, '.section_service_layout-4 .button.w-button', page.includedSection?.cta ?? page.includedCta);
    setCopy(document, '.section_service_layout-5 .text-style-tagline', page.audienceSection?.eyebrow ?? page.audienceEyebrow);
    setAction(document, '.section_service_layout-5 .button.w-button', page.audienceSection?.cta ?? page.audienceCta);

    const processSection = document.querySelector<HTMLElement>('.section_service_layout');
    setCopy(document, '.section_service_layout .text-style-tagline', page.processSection?.eyebrow);
    setCopy(document, '.section_service_layout h2', page.processSection?.heading);
    setCopy(document, '.section_service_layout .max-width-medium > p', page.processSection?.body);
    setCopy(document, '.section_service_layout .text-size-small', page.processSection?.helpText, true);
    setAction(document, '.section_service_layout .button.w-button', page.processSection?.cta);
    fillProcessSteps(processSection, page.processSection?.steps);

    const pricingSection = document.querySelector<HTMLElement>('.section_home_pricing');
    setCopy(document, '.section_home_pricing .text-style-tagline', page.pricingSection?.eyebrow);
    setCopy(document, '.section_home_pricing h2', page.pricingSection?.heading);
    setCopy(document, '.section_home_pricing .max-width-large > p', page.pricingSection?.intro);
    setCopy(document, '.section_home_pricing .price-split .heading-style-h4', page.pricingSection?.fromLabel);
    setAction(document, '.section_home_pricing .button.is-alternate', page.pricingSection?.cta);
    fillPricingIncludes(pricingSection, page.pricingSection?.includes);

    setCopy(document, '.section_services_faq h2', page.faqSection?.heading);
    setCopy(document, '.section_services_faq .home_faq_content-left > div:first-child > p', page.faqSection?.description);
    setCopy(document, '.section_services_faq .home_faq_content-left .margin-top p', page.faqSection?.supportText, true);
    setAction(document, '.section_services_faq .button.w-button', page.faqSection?.cta);

    setCopy(document, '.section_home_cta h2', page.closingSection?.heading);
    setCopy(document, '.section_home_cta .home_cta_card p.text-size-regular', page.closingSection?.body);
    setSplitAction(document, '.section_home_cta .main-cta-btn', page.closingSection?.cta);

    const legacyHeroImages = page.heroImages ?? [];
    fillServiceHeroImageColumn(document,
      document.querySelector<HTMLElement>('.service_header_image-list-left'),
      page.heroImageListLeft?.length ? page.heroImageListLeft : legacyHeroImages,
      'left',
    );
    fillServiceHeroImageColumn(document,
      document.querySelector<HTMLElement>('.service_header_image-list-right'),
      page.heroImageListRight?.length ? page.heroImageListRight : legacyHeroImages,
      'right',
    );

    const logoSection = document.querySelector<HTMLElement>('.section_service_logo');
    const logoComponent = logoSection?.querySelector<HTMLElement>('.service_logo_component');
    const logos = page.clientLogos ?? [];
    if (logoSection && logoComponent) {
      const sourceList = logoComponent.querySelector<HTMLElement>('.service_logo_list');
      const sourceItem = sourceList?.querySelector<HTMLElement>('.home_stats-2_wrapper.logo');
      if (!logos.length || !sourceList || !sourceItem) {
        logoSection.remove();
      } else {
        const logoList = sourceList.cloneNode(false) as HTMLElement;
        logoList.removeAttribute('id');
        logos.forEach((logo) => {
          const item = sourceItem.cloneNode(true) as HTMLElement;
          item.removeAttribute('id');
          item.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
          const image = item.querySelector<HTMLImageElement>('img');
          const src = sanityImage(logo.image, 520);
          if (!image || !src) return;
          image.src = src;
          image.removeAttribute('srcset');
          image.removeAttribute('sizes');
          image.alt = logo.alt || logo.name;
          image.loading = 'lazy';
          logoList.append(item);
        });

        if (!logoList.children.length) {
          logoSection.remove();
        } else {
          const duplicate = logoList.cloneNode(true) as HTMLElement;
          duplicate.setAttribute('aria-hidden', 'true');
          duplicate.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
          const track = document.createElement('div');
          track.className = 'service_logo_marquee-track';
          track.append(logoList, duplicate);
          logoComponent.classList.add('service_logo_component--marquee');
          logoComponent.replaceChildren(track);
        }
      }
    }
  }
  if (kind === 'solution') {
    setSplitAction(document, '.section_industry_header .main-cta-btn', page.heroCta);
    setCopy(document, '.section_industry_header .solution_header_content-left .text-size-small', page.heroHelpText);

    setCopy(document, '.section_service_layout-1 .tag .text-style-tagline', page.problemSection?.eyebrow);
    setCopy(document, '.section_service_layout-1 .service_layout-1_content-left .text-size-small', page.problemSection?.contactPrompt, true);
    setAction(document, '.section_service_layout-1 .service_layout-1_content-left .button.w-button', page.problemSection?.cta);

    setCopy(document, '.section_service_layout-2 .tag .text-style-tagline', page.solutionSection?.eyebrow);
    setSplitAction(document, '.section_service_layout-2 .main-cta-btn', page.solutionSection?.cta);

    setCopy(document, '.section_industry_layout-1 .tag .text-style-tagline', page.deliverySection?.eyebrow);
    setCopy(document, '.section_industry_layout-1 .text-size-small', page.deliverySection?.contactPrompt, true);
    setAction(document, '.section_industry_layout-1 .button.w-button', page.deliverySection?.cta);

    setCopy(document, '.section_about_about .tag .text-style-tagline', page.audienceSection?.eyebrow);
    setAction(document, '.section_about_about .button.w-button', page.audienceSection?.cta);

    const approach = page.approachSection;
    setCopy(document, '.section_stats15 .text-style-tagline', approach?.eyebrow);
    setCopy(document, '.section_stats15 h2', approach?.heading);
    setCopy(document, '.section_stats15 .max-width-medium > p', approach?.body);
    setAction(document, '.section_stats15 .button.w-button', approach?.cta);
    document.querySelectorAll<HTMLElement>('.section_stats15 .stats15_item h3').forEach((heading, index) => {
      const value = approach?.points?.[index];
      if (value !== undefined) heading.textContent = value;
      else if (approach?.points && index >= approach.points.length) heading.closest('.stats15_item')?.remove();
    });

    const faq = page.faqSection;
    setCopy(document, '.section_industry_faq h2', faq?.heading);
    setCopy(document, '.section_industry_faq .home_faq_content-left > div:first-child > p', faq?.description);
    setCopy(document, '.section_industry_faq .home_faq_content-left .margin-top p', faq?.supportText, true);
    setAction(document, '.section_industry_faq .home_faq_content-left .button.w-button', faq?.cta);

    setCopy(document, '.section_home_cta h2', page.closingSection?.heading);
    setCopy(document, '.section_home_cta .home_cta_card p.text-size-regular', page.closingSection?.body);
    setSplitAction(document, '.section_home_cta .main-cta-btn', page.closingSection?.cta);
  }
  if (kind === 'insight') {
    const list = document.querySelector<HTMLElement>('.blog-post_blog_list');
    const template = list?.querySelector<HTMLElement>('.blog-post_blog_item');
    if (list && template) {
      list.replaceChildren();
      for (const insight of latestInsights.slice(0, 3)) {
        const item = template.cloneNode(true) as HTMLElement;
        item.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
        const link = item.querySelector<HTMLAnchorElement>('.blog-post_blog_item-link');
        if (link) link.href = `/insights/${insight.slug}/`;
        const image = item.querySelector<HTMLImageElement>('.blog-post_blog_image');
        const imageUrl = sanityImage(insight.mainImage || insight.thumbnail, 900);
        if (image && imageUrl) {
          image.src = imageUrl;
          image.removeAttribute('srcset');
          image.removeAttribute('sizes');
          image.alt = insight.title;
          image.classList.remove('w-dyn-bind-empty');
        } else {
          item.querySelector('.blog-post_blog_image-wrapper')?.remove();
        }
        const category = item.querySelector<HTMLElement>('.blog-post_blog_meta-wrapper .text-style-tagline');
        if (category) category.textContent = insight.category?.title ?? '';
        const heading = item.querySelector<HTMLElement>('.blog-post_blog_title-wrapper h3');
        if (heading) heading.textContent = insight.title;
        const summary = item.querySelector<HTMLElement>('.blog-post_blog_item-content-top > .text-size-regular');
        if (summary) summary.textContent = insight.summary ?? '';
        list.append(item);
      }
      document.querySelector('.blog-post_blog_list-wrapper .w-dyn-empty')?.remove();
    }
    document.querySelectorAll<HTMLAnchorElement>('.blog-post_blog_component a.button').forEach((link) => {
      link.href = '/insights/';
    });
  }
  return {...source, html: document.body.innerHTML};
}
