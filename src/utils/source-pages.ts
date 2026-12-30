import {solutionsVisible} from '@/utils/site-visibility';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {JSDOM} from 'jsdom';
import {fillSiteFooter} from './site-footer';
import privacyPolicy from '@/templates/privacy-policy.html?raw';

const exportDir = join(process.cwd(), 'tci-code-export');

export interface SourcePage {
  page: string;
  title: string;
  description: string;
  ogImage: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  html: string;
}

function decodeEntities(value: string) {
  return value.replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'");
}

export async function getSourcePage(page: string): Promise<SourcePage> {
  const raw = await readFile(join(exportDir, `${page}.html`), 'utf8');
  const head = raw.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  let html = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const title = decodeEntities(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, ' ').trim() ?? '');
  const meta = [...head.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => tag);
  const contentFor = (test: RegExp) => decodeEntities(meta.find((tag) => test.test(tag))?.match(/content=["']([^"']*)["']/i)?.[1] ?? '');
  const description = contentFor(/name=["']description["']/i);
  const ogTitle = contentFor(/property=["']og:title["']/i);
  const ogDescription = contentFor(/property=["']og:description["']/i);
  const ogImage = contentFor(/property=["']og:image["']/i);
  const twitterTitle = contentFor(/name=["']twitter:title["']/i);
  const twitterDescription = contentFor(/name=["']twitter:description["']/i);

  html = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/\b(src|poster)=(['"])images\//gi, '$1=$2/webflow/images/')
    .replace(/\b(src|poster)=(['"])videos\//gi, '$1=$2/webflow/videos/')
    .replace(/\bsrcset=(['"])([^'"]*)\1/gi, (_all, quote: string, value: string) => `srcset=${quote}${value.replace(/(^|,\s*)images\//g, '$1/webflow/images/')}${quote}`)
    .replace(/\bhref=(['"])images\//gi, 'href=$1/webflow/images/')
    .replace(/\bhref=(['"])css\//gi, 'href=$1/webflow/css/')
    .replace(/url\((['"]?)images\//gi, 'url($1/webflow/images/')
    .replace(/data-poster-url=(['"])videos\//gi, 'data-poster-url=$1/webflow/videos/')
    .replace(/data-video-urls=(['"])([^'"]+)\1/gi, (_all, quote: string, value: string) => `data-video-urls=${quote}${value.replace(/(^|,)videos\//g, '$1/webflow/videos/').replace(/,(?=\/webflow\/videos\/)/g, ',')}${quote}`)
    .replace(/url\(&quot;videos\//gi, 'url(&quot;/webflow/videos/')
    .replace(/\bhref=(['"])([^#][^:'"]*?)\.html([#'"])/gi, (_all, quote: string, path: string, end: string) => {
      const cleanPath = path.replace(/^\.\//, '').replace(/\/$/, '');
      return `href=${quote}${cleanPath.toLowerCase() === 'index' ? '/' : `/${cleanPath}/`}${end}`;
    });

  const document = new JSDOM(`<body>${html}</body>`).window.document;
  document.querySelector('.navigation-bar')?.setAttribute('data-astro-transition-persist', 'site-navigation');
  const bannerCloseIcon = document.querySelector('.banner10_close-button svg');
  bannerCloseIcon?.setAttribute('width', '24');
  bannerCloseIcon?.setAttribute('height', '24');
  const bannerLink = document.querySelector<HTMLElement>('.banner10_component .text-link');
  if (bannerLink?.textContent?.trim() === 'Start here ->') {
    const svgNamespace = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(svgNamespace, 'svg');
    icon.setAttribute('xmlns', svgNamespace);
    icon.setAttribute('fill', 'none');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('width', '24');
    icon.setAttribute('height', '24');
    icon.setAttribute('stroke-width', '1.5');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('class', 'size-6 banner-arrow-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    path.setAttribute('d', 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3');
    icon.append(path);
    bannerLink.textContent = 'Start here ';
    bannerLink.append(icon);
  }
  for (const button of document.querySelectorAll('a.button, a.w-button, .main-cta-btn, button')) {
    const walker = document.createTreeWalker(button, document.defaultView!.NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeValue) node.nodeValue = node.nodeValue.replace(/\s*->(?=\s*$)/, '');
    }
  }
  if (page === 'contact') {
    document.querySelector('#my-cal-inline-strategycall')?.closest('.embed')
      ?.replaceWith(document.createComment('contact-booking-slot'));
  }
  if (page === 'legal') {
    const policy = document.querySelector('.legal_page-body_component .w-richtext');
    if (policy) policy.innerHTML = privacyPolicy;
  }
  if (!solutionsVisible) {
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
      const href = link.getAttribute('href') ?? '';
      if (/^(?:https?:\/\/(?:www\.)?withvantage\.studio)?\/solutions(?:[/?#]|$)/i.test(href)) link.remove();
    }
  }
  await fillSiteFooter(document);
  html = document.body.innerHTML;

  return {page, title, description, ogImage, ogTitle, ogDescription, twitterTitle, twitterDescription, html};
}

export async function listStaticSourcePages() {
  return [
    'about', 'blog-post', 'case-study', 'contact', 'industries', 'industry', 'insights',
    'legal', 'pricing', 'projects', 'service', 'services', 'solutions', 'starter-components',
    'style-guide', '401',
  ];
}

export async function getSharedChrome() {
  const {html} = await getSourcePage('index');
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  return {
    navigation: document.querySelector('.navigation-bar')?.outerHTML ?? '',
    footer: document.querySelector('footer.footer17_component')?.outerHTML ?? '',
  };
}
