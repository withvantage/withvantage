import {createImageUrlBuilder, type SanityImageSource} from '@sanity/image-url';
import {sanity} from './client';

const builder = createImageUrlBuilder(sanity);

export function sanityImage(source: SanityImageSource | undefined, width = 1400) {
  if (!source) return undefined;
  return builder.image(source).width(width).auto('format').url();
}

export function sanitySocialImage(source: SanityImageSource | undefined) {
  if (!source) return undefined;
  // A partially populated Sanity image (for example one with alt text but no
  // asset reference) cannot be resolved by the URL builder. Treat it as absent
  // so callers can fall back to the page's actual content image.
  if (typeof source === 'object' && !('asset' in source && source.asset)) return undefined;
  return builder.image(source).width(1200).height(630).fit('crop').auto('format').url();
}
