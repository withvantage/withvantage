import {JSDOM} from 'jsdom';
import {sanityImage} from '@/lib/sanity/image';
import type {AboutPageContent, AboutPoint} from '@/types/content';

function setText(document: Document, selector: string, value?: string) {
  const element = document.querySelector<HTMLElement>(selector);
  if (element && value !== undefined) element.textContent = value;
}

function setImage(element: HTMLImageElement | null, source: unknown, alt?: string, width = 1800) {
  if (!element) return;
  const url = sanityImage(source as any, width);
  if (url) {
    element.src = url;
    element.removeAttribute('srcset');
    element.removeAttribute('sizes');
  }
  if (alt !== undefined) element.alt = alt;
}

function fillPoints(document: Document, containerSelector: string, itemSelector: string, points: AboutPoint[] = []) {
  const container = document.querySelector<HTMLElement>(containerSelector);
  if (!container) return;
  const existing = [...container.querySelectorAll<HTMLElement>(itemSelector)];
  const template = existing.at(-1);
  points.forEach((point, index) => {
    const item = existing[index] ?? template?.cloneNode(true) as HTMLElement | undefined;
    if (!item) return;
    if (!existing[index]) {
      item.removeAttribute('id');
      item.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
      container.append(item);
    }
    const heading = item.querySelector<HTMLElement>('h3');
    if (heading) heading.textContent = point.heading;
    const body = item.querySelector<HTMLElement>('.text-size-small, p:not(.home_layout-1_number)');
    if (body) body.textContent = point.body;
    const number = item.querySelector<HTMLElement>('.home_layout-1_number');
    if (number) number.textContent = point.number || String(index + 1).padStart(2, '0');
  });
  existing.slice(points.length).forEach((item) => item.remove());
}

export function renderAboutPage(html: string, page: AboutPageContent) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;

  setText(document, '.section_header69 .text-style-tagline', page.heroEyebrow);
  setText(document, '.section_header69 h1', page.heroHeading);
  setText(document, '.section_header69 .text-size-regular', page.heroIntro);
  setImage(document.querySelector<HTMLImageElement>('.header69_background-image'), page.heroBackground, page.heroBackgroundAlt, 2400);

  setText(document, '.section_about_about .text-style-tagline', page.beliefsEyebrow);
  setText(document, '.section_about_about h2', page.beliefsHeading);
  fillPoints(document, '.section_about_about .service_layout-4_item-list', '.service_layout-4_item', page.beliefsPoints);
  setText(document, '.section_about_about .about_about_content-left > div:nth-child(2) p', page.beliefsBody);
  const beliefsCta = document.querySelector<HTMLAnchorElement>('.section_about_about .button-group a');
  if (beliefsCta) {
    if (page.beliefsCtaLabel) beliefsCta.textContent = page.beliefsCtaLabel;
    if (page.beliefsCtaUrl) beliefsCta.href = page.beliefsCtaUrl;
  }
  setImage(document.querySelector<HTMLImageElement>('.about_about_image'), page.beliefsImage, page.beliefsImageAlt);

  setText(document, '.section_industrie_layout-1 .home_layout-1_content-left h2', page.storyHeading);
  setText(document, '.section_industrie_layout-1 .home_layout-1_content-right p', page.storyBody);
  fillPoints(document, '.section_industrie_layout-1 .home_layout-1_list', '.home_layout-1_item', page.storyPoints);

  setText(document, '.section_about_testimonial .about_testimonial_content h3', page.testimonialQuote);
  setText(document, '.section_about_testimonial .about_testimonial_client-info .text-weight-semibold', page.testimonialName);
  setText(document, '.section_about_testimonial .about_testimonial_client-info .text-size-small', page.testimonialContext);
  const portrait = document.querySelector<HTMLImageElement>('.about_testimonial_client-image');
  setImage(portrait, page.testimonialPortrait, page.testimonialPortraitAlt);
  const logo = document.querySelector<HTMLImageElement>('.about_testimonial_logo');
  if (logo && page.testimonialLogoUrl) {
    logo.src = page.testimonialLogoUrl;
    logo.removeAttribute('srcset');
    logo.removeAttribute('sizes');
    if (page.testimonialLogoAlt) logo.alt = page.testimonialLogoAlt;
  }
  const stars = [...document.querySelectorAll<HTMLElement>('.section_about_testimonial .about_testimonial_rating-wrapper > .about_testimonial_rating-icon')];
  stars.slice(page.testimonialRating ?? 5).forEach((star) => star.remove());

  setText(document, '.section_service_layout-4 .text-style-tagline', page.processEyebrow);
  setText(document, '.section_service_layout-4 h2', page.processHeading);
  fillPoints(document, '.section_service_layout-4 .service_layout-4_item-list', '.service_layout-4_item', page.processPoints);
  setText(document, '.section_service_layout-4 .max-width-medium p', page.processBody);
  const processCta = document.querySelector<HTMLAnchorElement>('.section_service_layout-4 .button-group a');
  if (processCta) {
    if (page.processCtaLabel) processCta.textContent = page.processCtaLabel;
    if (page.processCtaUrl) processCta.href = page.processCtaUrl;
  }
  setImage(document.querySelector<HTMLImageElement>('.section_service_layout-4 .service_layout-4_image'), page.processImage, page.processImageAlt);

  setText(document, '.section_home_cta h2', page.closingHeading);
  setText(document, '.section_home_cta .text-size-regular.text-align-center', page.closingBody);
  const phone = document.querySelector<HTMLImageElement>('.section_home_cta .cta-phone-visual');
  setImage(phone, page.closingImage, page.closingImageAlt, 240);
  setText(document, '.section_home_cta .heading-style-h6', page.closingLinkLabel);
  setText(document, '.section_home_cta .right-btn-cta .text-size-regular', page.closingButtonLabel);
  const closingCta = document.querySelector<HTMLAnchorElement>('.section_home_cta .main-cta-btn');
  if (closingCta && page.closingCtaUrl) closingCta.href = page.closingCtaUrl;

  return document.body.innerHTML;
}
