import {JSDOM} from 'jsdom';
import {sanityImage} from '@/lib/sanity/image';
import type {HomeMetric, HomePageContent, HomePoint, HomeProject} from '@/types/content';
import {addHomeHeroImages} from '@/utils/home-hero-images';
import {renderProjectsList} from '@/utils/projects-page-template';

function setText(document: Document, selector: string, value?: string) {
  const element = document.querySelector<HTMLElement>(selector);
  if (element && value !== undefined) setBlockText(element, value);
}

function setBlockText(element: HTMLElement, value: string) {
  element.replaceChildren();
  value.split('\n').forEach((line, index) => {
    if (index) element.append(element.ownerDocument.createElement('br'));
    if (line) element.append(element.ownerDocument.createTextNode(line));
  });
}

function setImage(element: HTMLImageElement | null, source: unknown, alt?: string, width = 1400) {
  if (!element) return;
  const url = sanityImage(source as any, width);
  if (url) {
    element.src = url;
    element.removeAttribute('srcset');
    element.removeAttribute('sizes');
  }
  if (alt !== undefined) element.alt = alt;
}

function fillPoints(document: Document, containerSelector: string, itemSelector: string, points: HomePoint[] = [], headingSelector = 'h3', bodySelector = 'p') {
  const container = document.querySelector<HTMLElement>(containerSelector);
  if (!container) return;
  const existing = [...container.querySelectorAll<HTMLElement>(itemSelector)];
  const template = existing[0];
  points.forEach((point, index) => {
    const item = existing[index] ?? template?.cloneNode(true) as HTMLElement | undefined;
    if (!item) return;
    if (!existing[index]) {
      item.removeAttribute('id');
      item.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      container.append(item);
    }
    const heading = item.querySelector<HTMLElement>(headingSelector);
    if (heading) heading.textContent = point.heading;
    const body = item.querySelector<HTMLElement>(bodySelector);
    if (body) body.textContent = point.body;
    if ('image' in point) {
      const image = item.querySelector<HTMLImageElement>('img');
      if (point.image) setImage(image, point.image, point.imageAlt);
      else item.querySelector('.home_stats-3_item-image-wrapper')?.remove();
    }
  });
  existing.slice(points.length).forEach((item) => item.remove());
}

function fillMetrics(document: Document, metrics: HomeMetric[] = []) {
  const container = document.querySelector<HTMLElement>('.section_home_layout-1 .home_layout-1_list');
  if (!container) return;
  const existing = [...container.querySelectorAll<HTMLElement>('.home_layout-1_item')];
  const template = existing[0];
  metrics.forEach((metric, index) => {
    const item = existing[index] ?? template?.cloneNode(true) as HTMLElement | undefined;
    if (!item) return;
    if (!existing[index]) {
      item.removeAttribute('id');
      container.append(item);
    }
    setTextIn(item, 'h3', metric.label);
    setTextIn(item, '.home_layout-1_number', metric.value);
  });
  existing.slice(metrics.length).forEach((item) => item.remove());
}

function setTextIn(root: ParentNode, selector: string, value?: string) {
  const element = root.querySelector<HTMLElement>(selector);
  if (element && value !== undefined) setBlockText(element, value);
}

function fillProjects(document: Document, workPageHtml: string, projects: HomeProject[] = []) {
  const container = document.querySelector<HTMLElement>('.section_home_logo .home_logo_component');
  if (!container) return;
  const list = renderProjectsList(workPageHtml, projects);
  if (list) container.replaceWith(JSDOM.fragment(list));
  else container.remove();
}

function fillPackages(document: Document, page: HomePageContent) {
  const section = document.querySelector<HTMLElement>('.section_home_pricing');
  if (!section) return;
  const grid = section.querySelector<HTMLElement>('.home_pricing_grid-list');
  setText(document, '.section_home_pricing .text-style-tagline.light', page.pricingEyebrow);
  setText(document, '.section_home_pricing h2', page.pricingHeading);
  setText(document, '.section_home_pricing .home_pricing_component > .margin-bottom > .text-align-center .text-size-regular', page.pricingBody);
  if (grid) grid.replaceWith(document.createComment('pricing-packages-slot'));
}

function fillFaqs(document: Document, page: HomePageContent) {
  setText(document, '.section_home_faq h2', page.faqHeading);
  setText(document, '.section_home_faq .home_faq_content-left > div:first-child > p', page.faqBody);
  const cta = document.querySelector<HTMLAnchorElement>('.section_home_faq .home_faq_content-left a.button');
  if (cta) {
    if (page.faqCtaLabel) cta.textContent = page.faqCtaLabel;
    if (page.faqCtaUrl) cta.href = page.faqCtaUrl;
  }
  const container = document.querySelector<HTMLElement>('.section_home_faq .home_faq_list-grid');
  if (!container) return;
  const existing = [...container.querySelectorAll<HTMLElement>('.home_faq_accordion')];
  const template = existing[0];
  (page.faqs ?? []).forEach((faq, index) => {
    const item = existing[index] ?? template?.cloneNode(true) as HTMLElement | undefined;
    if (!item) return;
    if (!existing[index]) {
      item.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      container.append(item);
    }
    setTextIn(item, '.home_faq_question .heading-style-h5', faq.question);
    setTextIn(item, '.home_faq_answer p', faq.answer);
  });
  existing.slice((page.faqs ?? []).length).forEach((item) => item.remove());
}

export function renderHomePage(html: string, page: HomePageContent, workPageHtml: string) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  setText(document, '.section_header33 h1', page.heroHeading);
  setText(document, '.section_header33 .header33_content .text-size-regular', page.heroIntro);
  const heroCta = document.querySelector<HTMLAnchorElement>('.section_header33 .main-cta-btn');
  if (heroCta) {
    if (page.heroCtaUrl) heroCta.href = page.heroCtaUrl;
    setTextIn(heroCta, '.heading-style-h6', page.heroCtaLabel);
    setTextIn(heroCta, '.right-btn-cta .text-size-regular', page.heroSecondaryLabel);
  }
  addHomeHeroImages(document, page);
  const heroVideo = document.querySelector<HTMLVideoElement>('.section_header33 video');
  const heroPoster = sanityImage(page.heroBackground as any, 2000);
  if (heroVideo && heroPoster) {
    heroVideo.poster = heroPoster;
    heroVideo.style.backgroundImage = `url("${heroPoster}")`;
  }
  fillPoints(document, '.section_header33 .home_stats-1_list', '.home_stats-1_item', page.heroPoints);
  const trustedSection = document.querySelector('.section_home_stats-2');
  if (trustedSection) trustedSection.replaceWith(document.createComment('trusted-teams-slot'));

  setText(document, '.section_home_stats-3 h2', page.challengeHeading);
  setText(document, '.section_home_stats-3 .max-width-medium p', page.challengeBody);
  fillPoints(document, '.section_home_stats-3 .home_stats-3_row', '.home_stats-3_item', page.challengePoints, '.heading-style-h4', '.text-size-small');

  setText(document, '.section_home_logo .text-style-tagline', page.workEyebrow);
  setText(document, '.section_home_logo h2', page.workHeading);
  setText(document, '.section_home_logo .max-width-medium p', page.workBody);
  fillProjects(document, workPageHtml, page.featuredProjects ?? []);

  setText(document, '.section_home_layout-1 .home_layout-1_content-left h2', page.proofHeading);
  setText(document, '.section_home_layout-1 .home_layout-1_content-right p', page.proofBody);
  fillMetrics(document, page.proofPoints);
  fillPackages(document, page);
  fillFaqs(document, page);

  setText(document, '.section_home_cta h2', page.closingHeading);
  setText(document, '.section_home_cta .text-size-regular.text-align-center', page.closingBody);
  setImage(document.querySelector<HTMLImageElement>('.section_home_cta .cta-phone-visual'), page.closingImage, '', 240);
  setText(document, '.section_home_cta .heading-style-h6', page.closingLinkLabel);
  setText(document, '.section_home_cta .right-btn-cta .text-size-regular', page.closingButtonLabel);
  const closingLink = document.querySelector<HTMLAnchorElement>('.section_home_cta .main-cta-btn');
  if (closingLink && page.closingCtaUrl) closingLink.href = page.closingCtaUrl;
  return document.body.innerHTML;
}
