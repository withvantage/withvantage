import {createImageUrlBuilder, type SanityImageSource} from '@sanity/image-url';
import {sanity} from './client';

const builder = createImageUrlBuilder(sanity);

export function sanityImage(source: SanityImageSource | undefined, width = 1400) {
  if (!source) return undefined;
  return builder.image(source).width(width).auto('format').url();
}

export function sanityResponsiveImage(source: SanityImageSource | undefined) {
  if (!source) return undefined;
  const image = source as unknown as {
    _ref?: string;
    _id?: string;
    asset?: {_ref?: string; _id?: string; metadata?: {dimensions?: {width?: number}}};
  };
  if (typeof source !== 'string' && !image.asset && !image._ref && !image._id) return undefined;
  const reference = typeof source === 'string' ? source : image.asset?._ref || image.asset?._id || image._ref || image._id;
  const referenceWidth = reference?.match(/-(\d+)x\d+-[a-z0-9]+$/i)?.[1];
  const originalWidth = image.asset?.metadata?.dimensions?.width || Number(referenceWidth) || 3840;
  const maximum = Math.min(originalWidth, 3840);
  const widths = [...new Set([480, 768, 1024, 1440, 1600, 1800, 2200, 2600, 3200, 3840, maximum])]
    .filter((width) => width <= maximum).sort((a, b) => a - b);
  const url = (width: number) => builder.image(source).width(width).quality(92).auto('format').url();
  const fallbackWidths = widths.filter((width) => width <= 1800);
  const fallback = fallbackWidths[fallbackWidths.length - 1] || maximum;
  return {src: url(fallback), srcset: widths.map((width) => `${url(width)} ${width}w`).join(', ')};
}

export function sanitySocialImage(source: SanityImageSource | undefined) {
  if (!source) return undefined;
  // A partially populated Sanity image (for example one with alt text but no
  // asset reference) cannot be resolved by the URL builder. Treat it as absent
  // so callers can fall back to the page's actual content image.
  if (typeof source === 'object' && !('asset' in source && source.asset)) return undefined;
  return builder.image(source).width(1200).height(630).fit('crop').auto('format').url();
}
