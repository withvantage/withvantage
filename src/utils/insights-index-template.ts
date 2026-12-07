import {JSDOM} from 'jsdom';
import {sanityImage} from '@/lib/sanity/image';
import type {InsightCategoryItem, InsightIndexItem} from '@/types/content';

function setText(root: ParentNode, selector: string, value: string | undefined) {
  if (value === undefined) return;
  const element = root.querySelector<HTMLElement>(selector);
  if (!element) return;
  element.textContent = value;
  element.classList.remove('w-dyn-bind-empty');
}

function fillArticleList(
  document: Document,
  listSelector: string,
  itemSelector: string,
  articles: InsightIndexItem[],
  imageSelector: string,
  filterable = false,
) {
  const list = document.querySelector<HTMLElement>(listSelector);
  const template = list?.querySelector<HTMLElement>(itemSelector);
  if (!list || !template) return;
  list.replaceChildren();
  articles.forEach((article) => {
    const item = template.cloneNode(true) as HTMLElement;
    item.removeAttribute('id');
    item.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
    if (filterable) {
      item.dataset.insightCard = '';
      item.dataset.insightCategory = article.category?.slug ?? '';
    }
    const link = item.querySelector<HTMLAnchorElement>('a');
    if (link) link.href = `/insights/${article.slug}/`;
    setText(item, '.tag .text-style-tagline', article.category?.title);
    setText(item, 'h3', article.title);
    setText(item, '.text-size-regular', article.summary ?? '');
    const image = item.querySelector<HTMLImageElement>(imageSelector);
    const imageUrl = sanityImage(article.mainImage || article.thumbnail, 1200);
    if (image && imageUrl) {
      image.src = imageUrl;
      image.removeAttribute('srcset');
      image.removeAttribute('sizes');
      image.alt = article.title;
      image.loading = 'lazy';
      image.classList.remove('w-dyn-bind-empty');
    } else {
      item.querySelector(imageSelector)?.closest('.blog_list-header_featured-image-wrapper-2, .blog_list-header_image-wrapper-2')?.remove();
    }
    list.append(item);
  });
  list.closest('.w-dyn-list')?.querySelector('.w-dyn-empty')?.remove();
}

export function renderInsightsIndex(html: string, articles: InsightIndexItem[], categories: InsightCategoryItem[]) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;

  const featured = articles.filter((article) => article.featured);
  const regular = articles.filter((article) => !article.featured);
  fillArticleList(document, '.blog_list-header_featured-list', '.blog_list-header_featured-item', featured, '.blog_list-header_featured-image');
  fillArticleList(document, '.blog_list-header_list', '.blog_list-header_item', regular, '.blog_list-header_image', true);

  if (!featured.length) document.querySelector('.blog_list-header_featured-list-wrapper')?.remove();
  if (!regular.length) document.querySelector('.blog_list-header_list-wrapper')?.remove();

  const categoryList = document.querySelector<HTMLElement>('.insights-categories-wrapper');
  const categoryTemplate = categoryList?.querySelector<HTMLElement>('.w-dyn-item');
  if (categoryList && categoryTemplate) {
    categoryList.replaceChildren();
    categories.forEach((category) => {
      const item = categoryTemplate.cloneNode(true) as HTMLElement;
      item.removeAttribute('id');
      item.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
      const link = item.querySelector<HTMLAnchorElement>('a.category-filter-link');
      if (link) {
        link.href = `/insights/category/${category.slug}/`;
        link.dataset.insightFilter = category.slug;
        link.setAttribute('aria-controls', 'insights-list-results');
      }
      setText(item, '.category-filter-link > div', category.title);
      categoryList.append(item);
    });
    categoryList.closest('.w-dyn-list')?.querySelector('.w-dyn-empty')?.remove();
  }

  const insightsList = document.querySelector<HTMLElement>('.blog_list-header_list-wrapper');
  if (insightsList) insightsList.id = 'insights-list-results';
  const viewAll = document.querySelector<HTMLAnchorElement>('.category-filter-link-4.current');
  if (viewAll) {
    viewAll.href = '#blog-header-21';
    viewAll.dataset.insightFilter = 'all';
    viewAll.setAttribute('aria-controls', 'insights-list-results');
    viewAll.setAttribute('aria-current', 'true');
  }

  return document.body.innerHTML;
}
