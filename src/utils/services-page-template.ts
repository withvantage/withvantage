import {JSDOM} from 'jsdom';
import type {CmsPage, ServicesPageContent} from '@/types/content';

function setText(root: ParentNode, selector: string, value?: string) {
  const element = root.querySelector<HTMLElement>(selector);
  if (!element || value === undefined) return;
  element.replaceChildren();
  value.split('\n').forEach((line, index) => {
    if (index) element.append(element.ownerDocument.createElement('br'));
    if (line) element.append(element.ownerDocument.createTextNode(line));
  });
}

export function renderServicesPage(html: string, page: ServicesPageContent, services: CmsPage[]) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  setText(document, '.career25_component .tag .text-style-tagline', page.heroEyebrow);
  setText(document, '.career25_component h1', page.heroHeading);
  setText(document, '.career25_component > .margin-bottom p.text-size-regular', page.heroSubheading);

  const content = document.querySelector<HTMLElement>('.career25_content');
  const templates = [...(content?.querySelectorAll<HTMLElement>(':scope > .career25_department-wrapper') ?? [])];
  const template = templates[0];
  const groups = page.groups ?? [];
  groups.forEach((group, index) => {
    const section = (templates[index] ?? template?.cloneNode(true)) as HTMLElement | undefined;
    if (!section || !content) return;
    if (index >= templates.length) content.append(section);
    setText(section, '.career25_job-department h2', group.heading);
    setText(section, '.career25_job-department > p', group.subheading);
    const list = section.querySelector<HTMLElement>('.career25_list.w-dyn-items');
    const cardTemplate = list?.querySelector<HTMLElement>('.career25_item.w-dyn-item');
    if (!list || !cardTemplate) return;
    list.querySelectorAll('.career25_item.w-dyn-item').forEach((item) => item.remove());
    const identifier = group.serviceIdentifier.trim().toLocaleLowerCase();
    const matches = services.filter((service) => (service.serviceIdentifier ?? '').trim().toLocaleLowerCase() === identifier);
    matches.forEach((service) => {
      const card = cardTemplate.cloneNode(true) as HTMLElement;
      const heading = service.simplePageName || service.title;
      const headingElement = card.querySelector<HTMLElement>('.career25_title-wrapper .heading-style-h5');
      if (headingElement) {
        const semanticHeading = document.createElement('h3');
        semanticHeading.className = headingElement.className;
        semanticHeading.classList.remove('w-dyn-bind-empty');
        semanticHeading.textContent = heading;
        headingElement.replaceWith(semanticHeading);
      }
      const tag = card.querySelector<HTMLElement>('.career25_title-wrapper .tag .text-style-tagline');
      if (tag) {
        tag.textContent = service.tag ?? '';
        tag.classList.remove('w-dyn-bind-empty');
        if (!tag.textContent) tag.closest('.tag')?.remove();
      }
      const description = card.querySelector<HTMLElement>('p.text-size-small');
      if (description) {
        setText(card, 'p.text-size-small', service.heroSubheading || '');
        description.classList.remove('w-dyn-bind-empty');
      }
      const link = card.querySelector<HTMLAnchorElement>('a');
      if (link) link.href = `/services/${service.slug}/`;
      card.setAttribute('data-sanity-id', service._id);
      list.append(card);
    });
    const emptyState = section.querySelector<HTMLElement>('.w-dyn-empty');
    if (emptyState) {
      emptyState.style.display = matches.length ? 'none' : '';
      const message = emptyState.querySelector('div');
      if (message) message.textContent = matches.length ? '' : `No services match “${group.serviceIdentifier}” yet.`;
    }
  });
  templates.slice(groups.length).forEach((section) => section.remove());

  setText(document, '.section_home_cta h2', page.closingHeading);
  setText(document, '.section_home_cta .text-size-regular.text-align-center', page.closingBody);
  setText(document, '.section_home_cta .heading-style-h6', page.closingLinkLabel);
  setText(document, '.section_home_cta .right-btn-cta .text-size-regular', page.closingButtonLabel);
  const cta = document.querySelector<HTMLAnchorElement>('.section_home_cta .main-cta-btn');
  if (cta && page.closingCtaUrl) cta.href = page.closingCtaUrl;
  return document.body.innerHTML;
}
