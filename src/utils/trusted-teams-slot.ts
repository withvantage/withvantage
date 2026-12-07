import {JSDOM} from 'jsdom';

export const trustedTeamsMarker = '<!--trusted-teams-slot-->';

export function replaceTrustedTeamsSectionWithSlot(html: string) {
  const document = new JSDOM(`<body>${html}</body>`).window.document;
  const section = document.querySelector('.section_home_stats-2');
  if (section) section.replaceWith(document.createComment('trusted-teams-slot'));
  return document.body.innerHTML;
}
