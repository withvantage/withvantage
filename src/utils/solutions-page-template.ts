import {JSDOM} from 'jsdom';
import type {CmsPage, SolutionsPageContent} from '@/types/content';
import {sanityImage} from '@/lib/sanity/image';

function setText(root: ParentNode, selector: string, value?: string) {
  const element = root.querySelector<HTMLElement>(selector);
  if (element && value !== undefined) element.textContent = value;
}

export function renderSolutionsPage(html: string, page: SolutionsPageContent | null, solutions: CmsPage[]) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  if (page) {
    setText(document, '.section_industries-list .tag .text-style-tagline', page.heroEyebrow);
    setText(document, '.section_industries-list h1', page.heroHeading);
    setText(document, '.section_industries-list .career12_content-left p.text-size-regular', page.heroSubheading);
    setText(document, '.section_industries-list .career12_content-left .left-btn-cta .heading-style-h6', page.heroCta?.topLabel);
    setText(document, '.section_industries-list .career12_content-left .right-btn-cta p', page.heroCta?.buttonLabel);
    const heroCta = document.querySelector<HTMLAnchorElement>('.section_industries-list .career12_content-left .main-cta-btn');
    if (heroCta && page.heroCta?.url) heroCta.href = page.heroCta.url;

    setText(document, '.section_home_cta h2', page.closingSection?.heading);
    setText(document, '.section_home_cta .text-size-regular.text-align-center', page.closingSection?.body);
    setText(document, '.section_home_cta .left-btn-cta .heading-style-h6', page.closingSection?.cta?.topLabel);
    setText(document, '.section_home_cta .right-btn-cta .text-size-regular', page.closingSection?.cta?.buttonLabel);
    const closingCta = document.querySelector<HTMLAnchorElement>('.section_home_cta .main-cta-btn');
    if (closingCta && page.closingSection?.cta?.url) closingCta.href = page.closingSection.cta.url;
  }

  const list = document.querySelector<HTMLElement>('.career12_list.w-dyn-items');
  const template = list?.querySelector<HTMLElement>('.career12_item.w-dyn-item');
  if (list && template) {
    list.classList.add('industries-card-list');
    list.querySelectorAll('.career12_item.w-dyn-item').forEach((item) => item.remove());
    solutions.forEach((solution, index) => {
      const card = template.cloneNode(true) as HTMLElement;
      const name = solution.simplePageName || solution.title;
      const heading = card.querySelector<HTMLElement>('h2');
      const summary = card.querySelector<HTMLElement>('p.w-dyn-bind-empty');
      const link = card.querySelector<HTMLAnchorElement>('a');
      const image = card.querySelector<HTMLImageElement>('.industry-image img');
      if (heading) {
        heading.textContent = name;
        heading.classList.remove('w-dyn-bind-empty');
      }
      if (summary) {
        summary.textContent = solution.heroSubheading || solution.summary || '';
        summary.classList.remove('w-dyn-bind-empty');
      }
      const number = card.querySelector('.career12_title-wrapper > p');
      if (number) number.textContent = String(index + 1).padStart(2, '0');
      const imageUrl = sanityImage(solution.heroVisual || solution.images?.find((asset) => asset.fieldName === 'Solution - Hero - Img')?.image, 1200);
      if (image && imageUrl) {
        image.src = imageUrl;
        image.alt = name;
        image.classList.remove('w-dyn-bind-empty');
      }
      if (link) link.href = `/solutions/${solution.slug}/`;
      card.setAttribute('data-sanity-id', solution._id);
      list.append(card);
    });
    if (solutions.length) list.closest('.w-dyn-list')?.querySelector('.w-dyn-empty')?.remove();
  }
  return document.body.innerHTML;
}
