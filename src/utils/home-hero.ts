import template from '@/templates/home-hero.html?raw';
import {sanityResponsiveImage} from '@/lib/sanity/image';
import type {HomePageContent} from '@/types/content';

export function replaceHomeHero(document: Document, page: HomePageContent) {
  const previous = document.querySelector('.section_header33');
  if (!previous) return;

  const fragment = document.createElement('template');
  fragment.innerHTML = template;
  const hero = fragment.content.firstElementChild!;
  const heading = hero.querySelector('h1')!;
  const intro = hero.querySelector('.text-size-regular')!;
  const cta = hero.querySelector<HTMLAnchorElement>('.main-cta-btn')!;

  if (page.heroHeading) {
    heading.textContent = page.heroHeading;
    (heading as HTMLElement).style.whiteSpace = 'pre-line';
  }
  if (page.heroIntro) intro.textContent = page.heroIntro;
  if (page.heroCtaLabel) cta.querySelector('.heading-style-h6')!.textContent = page.heroCtaLabel;
  if (page.heroSecondaryLabel) cta.querySelector('.right-btn-cta .text-size-regular')!.textContent = page.heroSecondaryLabel;
  if (page.heroCtaUrl) cta.href = page.heroCtaUrl;

  const featured = (page.featuredProjects ?? []).flatMap((project) =>
    [project.heroImage, ...(project.heroGallery ?? [])]).map(sanityResponsiveImage).filter(Boolean);
  for (const [index, list] of [...hero.querySelectorAll('.header80_image-list')].entries()) {
    const uploads = index ? page.heroProjectImagesRight : page.heroProjectImagesLeft;
    const custom = (uploads ?? []).map(sanityResponsiveImage).filter(Boolean);
    const images = custom.length ? custom : featured;
    for (const [slot, image] of [...list.querySelectorAll('img')].entries()) {
      const offset = custom.length || !index ? slot : slot + 4;
      const source = images[offset % images.length];
      if (!source) continue;
      image.src = source.src;
      image.srcset = source.srcset;
      image.sizes = '(max-width: 767px) 30vw, (max-width: 991px) 28vw, 22vw';
      image.decoding = 'async';
    }
  }

  const points = previous.querySelector('.home_stats-1_component.hero');
  if (points) previous.replaceWith(hero, points);
  else previous.replaceWith(hero);
}
