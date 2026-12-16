import {JSDOM} from 'jsdom';
import {sanityImage} from '@/lib/sanity/image';
import type {HomeProject, ProjectCaseStudy} from '@/types/content';

type ProjectPreview = HomeProject & {previewResults?: ProjectCaseStudy['previewResults']};

function setText(root: ParentNode, selector: string, value?: string) {
  const element = root.querySelector<HTMLElement>(selector);
  if (element && value !== undefined) element.textContent = value;
}

function setImage(element: HTMLImageElement | null, source: unknown, alt: string) {
  if (!element) return;
  const url = sanityImage(source as any, 1400);
  if (!url) {
    element.closest('.home_project_image-wrapper, .margin-bottom')?.remove();
    return;
  }
  element.src = url;
  element.removeAttribute('srcset');
  element.removeAttribute('sizes');
  element.alt = alt;
}

function fillProjectList(list: HTMLElement, projects: ProjectPreview[]) {
  const templates = [...list.querySelectorAll<HTMLElement>(':scope > .project-card')];
  if (!templates.length) return;
  const cards = projects.map((project, index) => {
    const card = templates[index % Math.min(templates.length, 2)]?.cloneNode(true) as HTMLElement | undefined;
    if (!card) return undefined;
    card.removeAttribute('id');
    card.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));

    const logo = card.querySelector<HTMLImageElement>('.logo-project');
    if (project.clientLogo) setImage(logo, project.clientLogo, project.clientName || `${project.title} logo`);
    else logo?.closest('.margin-bottom')?.remove();

    const tagList = card.querySelector<HTMLElement>('.tags-wrapper');
    const tagTemplate = tagList?.querySelector<HTMLElement>('.tag');
    if (tagList && tagTemplate) {
      tagList.replaceChildren();
      (project.tags ?? []).forEach((tag) => {
        const item = tagTemplate.cloneNode(true) as HTMLElement;
        setText(item, '.text-style-tagline', tag);
        tagList.append(item);
      });
      if (!project.tags?.length) tagList.remove();
    }

    setText(card, '.home_logo_card-content-top .heading-style-h3', project.title);
    setText(card, '.home_logo_card-content-top > p.text-size-regular', project.summary || '');
    const link = card.querySelector<HTMLAnchorElement>('.button.is-link');
    if (link) link.href = `/projects/${project.slug}/`;

    const outcomeList = card.querySelector<HTMLElement>('.project-data-wrapper');
    const outcomeTemplate = outcomeList?.querySelector<HTMLElement>('.home_stats-1_item-content');
    if (outcomeList && outcomeTemplate) {
      outcomeList.replaceChildren();
      (project.previewResults ?? []).slice(0, 2).forEach((result) => {
        const item = outcomeTemplate.cloneNode(true) as HTMLElement;
        setText(item, '.heading-style-h5', result.title || '');
        setText(item, '.text-size-small', result.body || '');
        if (!result.title && !result.body) return;
        outcomeList.append(item);
      });
      if (!outcomeList.children.length) outcomeList.remove();
    }

    setImage(card.querySelector<HTMLImageElement>('.project_image-sm'), project.heroImage, project.heroImage?.alt || project.title);
    return card;
  }).filter((card): card is HTMLElement => Boolean(card));

  list.replaceChildren(...cards);
}

export function renderProjectsList(html: string, projects: ProjectPreview[]) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  const list = document.querySelector<HTMLElement>('.projects-list_list-wrapper');
  if (!list) return '';
  fillProjectList(list, projects);
  return list.outerHTML;
}

export function renderProjectsIndex(html: string, projects: ProjectPreview[]) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  const list = document.querySelector<HTMLElement>('.projects-list_list-wrapper');
  if (list) fillProjectList(list, projects);
  return document.body.innerHTML;
}
