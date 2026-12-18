import {JSDOM} from 'jsdom';
import type {CmsPage, IndustriesPageContent} from '@/types/content';
import {sanityResponsiveImage} from '@/lib/sanity/image';

function setText(root: ParentNode, selector: string, value?: string) {
  const element = root.querySelector<HTMLElement>(selector);
  if (!element || value === undefined) return;
  element.textContent = value;
}

export function renderIndustriesPage(html: string, page: IndustriesPageContent | null, industries: CmsPage[]) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  if (page) {
    setText(document, '.section_industries-list .tag .text-style-tagline', page.heroEyebrow);
    setText(document, '.section_industries-list h1', page.heroHeading);
    setText(document, '.section_industries-list .career12_content-left p.text-size-regular', page.heroSubheading);
    setText(document, '.section_industries-list .career12_content-left .left-btn-cta .heading-style-h6', page.heroCtaLabel);
    setText(document, '.section_industries-list .career12_content-left .right-btn-cta p', page.heroCtaButtonLabel);
    const heroCta = document.querySelector<HTMLAnchorElement>('.section_industries-list .career12_content-left .main-cta-btn');
    if (heroCta && page.heroCtaUrl) heroCta.href = page.heroCtaUrl;

    setText(document, '.section_home_cta h2', page.closingHeading);
    setText(document, '.section_home_cta .text-size-regular.text-align-center', page.closingBody);
    setText(document, '.section_home_cta .left-btn-cta .heading-style-h6', page.closingCtaLabel);
    setText(document, '.section_home_cta .right-btn-cta .text-size-regular', page.closingCtaButtonLabel);
    const closingCta = document.querySelector<HTMLAnchorElement>('.section_home_cta .main-cta-btn');
    if (closingCta && page.closingCtaUrl) closingCta.href = page.closingCtaUrl;
  }

  const list = document.querySelector<HTMLElement>('.career12_list.w-dyn-items');
  const template = list?.querySelector<HTMLElement>('.career12_item.w-dyn-item');
  if (list && template) {
    list.classList.add('industries-card-list');
    list.querySelectorAll('.career12_item.w-dyn-item').forEach((item) => item.remove());
    industries.forEach((industry) => {
      const card = template.cloneNode(true) as HTMLElement;
      const heading = card.querySelector<HTMLElement>('h2');
      const summary = card.querySelector<HTMLElement>('p.w-dyn-bind-empty');
      const link = card.querySelector<HTMLAnchorElement>('a');
      const image = card.querySelector<HTMLImageElement>('.industry-image img');
      const name = industry.simplePageName || industry.simpleHeading || industry.title;
      if (heading) {
        heading.textContent = name;
        heading.classList.remove('w-dyn-bind-empty');
      }
      if (summary) {
        summary.textContent = industry.heroSubheading || industry.summary || '';
        summary.classList.remove('w-dyn-bind-empty');
      }
      // The Webflow template has a decorative 01 beside each title. Industry cards
      // no longer use sequence numbers in the Astro version.
      card.querySelector('.career12_title-wrapper > p')?.remove();
      const heroImage = sanityResponsiveImage(industry.heroVisual || industry.images?.find((asset) => asset.fieldName === 'Industry - Hero - Visual')?.image);
      if (image && heroImage) {
        image.src = heroImage.src;
        image.srcset = heroImage.srcset;
        image.sizes = '(max-width: 767px) 90vw, 45vw';
        image.alt = name;
        image.classList.remove('w-dyn-bind-empty');
      } else if (image) {
        image.remove();
      }
      if (link) link.href = `/industries/${industry.slug}/`;
      card.setAttribute('data-sanity-id', industry._id);
      list.append(card);
    });
    if (industries.length) list.closest('.w-dyn-list')?.querySelector('.w-dyn-empty')?.remove();
  }
  return document.body.innerHTML;
}
