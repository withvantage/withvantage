import {JSDOM} from 'jsdom';

export const pricingPackagesMarker = '<!--pricing-packages-slot-->';

export function replacePricingGridWithSlot(html: string, selector: string) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  const grid = document.querySelector(selector);
  if (grid) grid.replaceWith(document.createComment('pricing-packages-slot'));
  return document.body.innerHTML;
}
