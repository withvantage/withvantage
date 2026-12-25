import {sanityResponsiveImage} from '@/lib/sanity/image';
import type {HomePageContent} from '@/types/content';

export function addHomeHeroImages(document: Document, page: HomePageContent) {
  const hero = document.querySelector('.section_header33 .header33_content.hero');
  const cta = hero?.querySelector(':scope > .cta-main');
  if (!hero || !cta) return;

  const featured = (page.featuredProjects ?? []).map((project) =>
    [project.heroImage, ...(project.heroGallery ?? [])].filter(Boolean));
  const gallery = document.createElement('div');
  gallery.className = 'home-hero-images';

  for (const [index, uploads] of [page.heroProjectImagesLeft, page.heroProjectImagesRight].entries()) {
    const fallback = featured.filter((_, position) => position % 2 === index).flat();
    const images = (uploads ?? []).map(sanityResponsiveImage).filter(Boolean);
    const sources = images.length ? images : (fallback.length ? fallback : featured.flat()).map(sanityResponsiveImage);
    const lane = document.createElement('div');
    lane.className = 'home-hero-images__lane';
    lane.setAttribute('aria-hidden', 'true');
    const track = document.createElement('div');
    track.className = 'home-hero-images__track';
    const group = document.createElement('div');
    group.className = 'home-hero-images__group';

    for (const source of sources) {
      if (!source) continue;
      const frame = document.createElement('div');
      frame.className = 'home-hero-images__frame';
      const image = document.createElement('img');
      image.src = source.src;
      image.srcset = source.srcset;
      image.sizes = '(min-width: 90rem) 260px, (min-width: 64rem) 18vw, 36vw';
      image.alt = '';
      image.decoding = 'async';
      frame.append(image);
      group.append(frame);
    }
    if (group.childElementCount) {
      track.style.setProperty('--image-count', String(group.childElementCount));
      track.append(group, group.cloneNode(true));
    }
    lane.append(track);
    gallery.append(lane);
  }

  if (!gallery.querySelector('img')) return;
  const pause = document.createElement('label');
  pause.className = 'home-hero-images__pause';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  pause.append(checkbox, 'Pause project images');
  gallery.append(pause);
  cta.before(gallery);
  hero.classList.add('home-hero-with-images');
}
