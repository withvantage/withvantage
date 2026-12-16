import {JSDOM} from 'jsdom';
import {sanityResponsiveImage} from '@/lib/sanity/image';
import type {ProjectCaseStudy} from '@/types/content';

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function safeHref(value: string) {
  try {
    const url = new URL(value, 'https://www.withvantage.studio');
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) ? value : '';
  } catch { return ''; }
}

function setText(root: ParentNode, selector: string, value?: string) {
  const element = root.querySelector<HTMLElement>(selector);
  if (element && value !== undefined) element.textContent = value;
}

function setImage(element: HTMLImageElement | null, source: unknown, alt: string) {
  if (!element) return;
  const image = sanityResponsiveImage(source as any);
  if (!image) {
    element.closest('.case-study_portfolio-header_image-wrapper, .case-study_layout_row, .case-study_layout_row-one')?.remove();
    return;
  }
  const hero = element.classList.contains('case-study_portfolio-header_image');
  const fullWidth = hero || element.classList.contains('one');
  element.src = image.src;
  element.srcset = image.srcset;
  element.sizes = fullWidth
    ? '(min-width: 1578px) 1420px, 90vw'
    : '(max-width: 767px) 90vw, (min-width: 1578px) 705px, 45vw';
  element.loading = hero ? 'eager' : 'lazy';
  element.decoding = 'async';
  if (hero) element.setAttribute('fetchpriority', 'high');
  element.alt = alt;
}

function portableText(blocks: NonNullable<ProjectCaseStudy['overviewBody']>) {
  return blocks.map((block) => {
    if (block._type !== 'block') return '';
    const richBlock = block as any;
    const content = (block.children ?? []).map((child) => {
      let text = escapeHtml(child.text ?? '');
      for (const mark of child.marks ?? []) {
        const definition = richBlock.markDefs?.find((item: any) => item._key === mark) as any;
        if (definition?._type === 'link') {
          const href = safeHref(definition.href ?? '');
          if (href) text = `<a href="${escapeHtml(href)}">${text}</a>`;
        } else if (mark === 'strong') text = `<strong>${text}</strong>`;
        else if (mark === 'em') text = `<em>${text}</em>`;
        else if (mark === 'underline') text = `<u>${text}</u>`;
        else if (mark === 'code') text = `<code>${text}</code>`;
      }
      return text;
    }).join('');
    const style = block.style || 'normal';
    const tag = ({normal: 'p', h2: 'h2', h3: 'h3', h4: 'h4', blockquote: 'blockquote'} as Record<string, string>)[style] || 'p';
    return `<${tag}>${content}</${tag}>`;
  }).join('');
}

function setAction(root: ParentNode, selector: string, action?: {label?: string; url?: string}) {
  const link = root.querySelector<HTMLAnchorElement>(selector);
  if (!link || !action) return;
  if (action.label) link.textContent = action.label;
  if (action.url && safeHref(action.url)) link.href = action.url;
}

function fillTags(list: HTMLElement | null, tags: string[]) {
  if (!list) return;
  const template = list.querySelector<HTMLElement>('.tag');
  if (!template || !tags.length) { list.remove(); return; }
  list.replaceChildren();
  tags.forEach((tag) => {
    const item = template.cloneNode(true) as HTMLElement;
    item.querySelector('.text-style-tagline')!.textContent = tag;
    list.append(item);
  });
}

function fillOverview(document: Document, project: ProjectCaseStudy) {
  const section = document.querySelector<HTMLElement>('.section_case-study_content');
  if (!section) return;
  setText(section, '.case-study_content_content-left .tag .text-style-tagline', project.overviewTag);
  setText(section, '.case-study_content_content-left h2', project.overviewHeading);
  const body = section.querySelector<HTMLElement>('.case-study_content_content-right .margin-bottom p.text-size-regular');
  if (body && project.overviewBody) body.innerHTML = portableText(project.overviewBody);
  const prompt = section.querySelector<HTMLElement>('.case-study_content_content-left .text-size-small');
  if (prompt && project.overviewContactPrompt) prompt.innerHTML = escapeHtml(project.overviewContactPrompt).replace(/\r?\n/g, '<br>');
  if (project.overviewCta) setAction(section, '.case-study_content_content-left a.button', project.overviewCta);

  const list = section.querySelector<HTMLElement>('.case-study_content_metatag-list');
  const template = list?.querySelector<HTMLElement>('.case-study_content_metatag-item');
  if (!list || !template) return;
  list.replaceChildren();
  (project.overviewFacts ?? []).forEach((fact) => {
    if (!fact.title && !fact.body) return;
    const item = template.cloneNode(true) as HTMLElement;
    setText(item, '.heading-style-h6', fact.title || '');
    setText(item, '.text-size-small', fact.body || '');
    item.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
    list.append(item);
  });
  if (!list.children.length) list.remove();
}

function fillGallery(document: Document, project: ProjectCaseStudy) {
  const section = document.querySelector<HTMLElement>('.section_case-study_layout');
  const component = section?.querySelector<HTMLElement>('.case-study_layout_component');
  if (!section || !component) return;
  const rows = [...component.querySelectorAll<HTMLElement>(':scope > .case-study_layout_grid-list')];
  const images = project.gallery ?? [];
  if (!images.length) { section.remove(); return; }
  let imageIndex = 0;
  rows.forEach((row) => {
    const slots = [...row.querySelectorAll<HTMLImageElement>('.case-study_layout_image')];
    let filled = 0;
    slots.forEach((slot) => {
      const source = images[imageIndex++];
      if (!source) { slot.remove(); return; }
      setImage(slot, source, source.alt || project.title);
      if (slot.isConnected) filled++;
    });
    if (!filled) row.remove();
  });
}

function fillContentSections(document: Document, project: ProjectCaseStudy) {
  const original = document.querySelector<HTMLElement>('.section_case-study_gallery-2');
  if (!original) return;
  const sections = project.sections ?? [];
  if (!sections.length) { original.remove(); return; }
  const container = original.parentElement;
  if (!container) return;
  const rendered = sections.map((sectionData) => {
    const section = original.cloneNode(true) as HTMLElement;
    section.removeAttribute('id');
    section.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
    setText(section, '.service_layout-1_content-left .tag .text-style-tagline', sectionData.eyebrow || '');
    setText(section, '.service_layout-1_content-left h2', sectionData.heading || '');
    setText(section, '.service_layout-1_content-right .margin-bottom p.text-size-regular', sectionData.body || '');
    if (sectionData.image) {
      const right = section.querySelector<HTMLElement>('.service_layout-1_content-right');
      if (right) {
        const figure = document.createElement('div');
        figure.className = 'margin-bottom margin-medium case-study_content-section-image';
        const image = document.createElement('img');
        image.className = 'case-study_layout_image';
        setImage(image, sectionData.image, sectionData.image.alt || sectionData.heading || project.title);
        if (image.isConnected || image.getAttribute('src')) figure.append(image);
        if (figure.firstChild) right.prepend(figure);
      }
    }
    const prompt = section.querySelector<HTMLElement>('.service_layout-1_content-left .text-size-small');
    if (prompt && sectionData.contactPrompt) prompt.innerHTML = escapeHtml(sectionData.contactPrompt).replace(/\r?\n/g, '<br>');
    if (sectionData.cta) setAction(section, '.service_layout-1_content-left a.button', sectionData.cta);

    const list = section.querySelector<HTMLElement>('.service_layout-1_item-list');
    const template = list?.querySelector<HTMLElement>('.home_layout-1_item');
    if (list && template) {
      const cards = sectionData.cards?.length ? sectionData.cards : (sectionData.items ?? []).map((title) => ({title, body: ''}));
      list.replaceChildren();
      cards.forEach((card, cardIndex) => {
        if (!card.title && !card.body) return;
        const item = template.cloneNode(true) as HTMLElement;
        setText(item, '.home_layout-1_number', String(cardIndex + 1).padStart(2, '0'));
        setText(item, 'h3', card.title || '');
        setText(item, 'p', card.body || '');
        list.append(item);
      });
      if (!list.children.length) list.remove();
    }
    return section;
  });
  original.replaceWith(...rendered);
}

function interleaveGallery(document: Document) {
  const gallery = document.querySelector<HTMLElement>('.section_case-study_layout');
  if (!gallery) return;
  const rows = [...gallery.querySelectorAll<HTMLElement>('.case-study_layout_component > .case-study_layout_grid-list')];
  const sections = [...document.querySelectorAll<HTMLElement>('.section_case-study_gallery-2')];
  if (rows.length < 2 || !sections.length) return;

  const parts: HTMLElement[] = [];
  rows.forEach((row, index) => {
    // Keep the existing gallery styling and each row's two-one-two layout.
    const part = gallery.cloneNode(true) as HTMLElement;
    part.removeAttribute('id');
    part.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
    const partRows = [...part.querySelectorAll<HTMLElement>('.case-study_layout_component > .case-study_layout_grid-list')];
    partRows.forEach((candidate, candidateIndex) => {
      if (candidateIndex !== index) candidate.remove();
    });
    parts.push(part);
    if (index < rows.length - 1 && sections[index]) parts.push(sections[index]);
  });
  gallery.replaceWith(...parts);
}

export function renderProjectCaseStudy(html: string, project: ProjectCaseStudy) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  const hero = document.querySelector<HTMLElement>('.case-study_portfolio-header_component');
  if (hero) {
    setText(hero, 'h1', project.heroHeading || project.title);
    setText(hero, '.max-width-medium .text-size-regular', project.heroSubheading || project.summary || '');
    fillTags(hero.querySelector<HTMLElement>('.case-study_portfolio-header_tag-list'), project.tags ?? []);
    setImage(hero.querySelector<HTMLImageElement>('.case-study_portfolio-header_image'), project.heroImage, project.heroImage?.alt || project.title);
  }
  fillOverview(document, project);
  fillGallery(document, project);
  fillContentSections(document, project);
  interleaveGallery(document);

  const closing = project.closingSection;
  if (closing) {
    setText(document, '.section_home_cta h2', closing.heading);
    setText(document, '.section_home_cta .home_cta_card p.text-size-regular', closing.body);
    const action = document.querySelector<HTMLAnchorElement>('.section_home_cta .main-cta-btn');
    if (action) {
      if (closing.cta?.url && safeHref(closing.cta.url)) action.href = closing.cta.url;
      setText(action, '.heading-style-h6', closing.cta?.topLabel);
      setText(action, '.text-color-white', closing.cta?.buttonLabel);
    }
  }
  return document.body.innerHTML;
}
