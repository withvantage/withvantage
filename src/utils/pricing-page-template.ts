import {JSDOM} from 'jsdom';
import type {PricingPageContent} from '@/types/content';
import {sanityImage} from '@/lib/sanity/image';

function setText(root: ParentNode, selector: string, value?: string) {
  const element = root.querySelector<HTMLElement>(selector);
  if (element && value !== undefined) element.textContent = value;
}

export function renderPricingPage(html: string, page: PricingPageContent | null) {
  if (!page) return html;
  const document = new JSDOM(`<body>${html}</body>`).window.document;

  setText(document, '.section_pricing_pricing h1', page.introHeading);
  setText(document, '.section_pricing_pricing p.text-size-regular', page.introDescription);

  setText(document, '.section_pricing-stats h2', page.proofHeading);
  setText(document, '.section_pricing-stats .home_layout-1_content-right > p', page.proofDescription);
  const benefitsList = document.querySelector<HTMLElement>('.section_pricing-stats .home_layout-1_list');
  if (benefitsList && page.proofItems) {
    const existing = [...benefitsList.querySelectorAll<HTMLElement>('.home_layout-1_item')];
    const template = existing[0];
    page.proofItems.forEach((benefit, index) => {
      const item = existing[index] ?? template?.cloneNode(true) as HTMLElement | undefined;
      if (!item) return;
      if (!existing[index]) {
        item.removeAttribute('id');
        item.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
        benefitsList.append(item);
      }
      setText(item, '.home_layout-1_number', benefit.number);
      setText(item, 'h3', benefit.heading);
      setText(item, 'p.text-size-regular', benefit.body);
    });
    existing.slice(page.proofItems.length).forEach((item) => item.remove());
  }

  setText(document, '.section_home_cta h2', page.closingHeading);
  setText(document, '.section_home_cta .text-size-regular.text-align-center', page.closingBody);
  setText(document, '.section_home_cta .left-btn-cta .heading-style-h6', page.closingCta?.topLabel);
  setText(document, '.section_home_cta .right-btn-cta .text-size-regular', page.closingCta?.buttonLabel);
  const cta = document.querySelector<HTMLAnchorElement>('.section_home_cta .main-cta-btn');
  if (cta && page.closingCta?.url) cta.href = page.closingCta.url;
  const image = document.querySelector<HTMLImageElement>('.section_home_cta .cta-phone-visual');
  const imageUrl = sanityImage(page.closingImage, 600);
  if (image && imageUrl) {
    image.src = imageUrl;
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    image.alt = page.closingImage?.alt ?? '';
  }

  return document.body.innerHTML;
}
