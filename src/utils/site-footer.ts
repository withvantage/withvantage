import {solutionsVisible} from '@/utils/site-visibility';
import {fetchSanity} from '@/lib/sanity/queries';

const pages = [
  ['Home', '/'],
  ['About', '/about/'],
  ['Services', '/services/'],
  ['Industries', '/industries/'],
  ['Solutions', '/solutions/'],
  ['Pricing', '/pricing/'],
  ['Insights', '/insights/'],
  ['Projects', '/projects/'],
  ['Contact', '/contact/'],
];

type FooterPage = {_type: 'industry' | 'service'; title: string; slug: string};

let footerPages: Promise<FooterPage[]> | undefined;

export async function fillSiteFooter(document: Document) {
  const footer = document.querySelector('.footer5_top-wrapper');
  if (!footer) return;
  const columns = [...footer.querySelectorAll(':scope > .footer5_link-column')];
  if (columns.length < 3) return;

  footerPages ??= fetchSanity<FooterPage[]>(`*[_type in ["industry", "service"] && defined(slug.current)]
    { _type, "title": coalesce(simplePageName, simpleHeading, title), "slug": slug.current }
    | order(title asc)`);
  const records = await footerPages;
  const groups = [
    {heading: 'Pages', links: pages.filter(([, href]) => solutionsVisible || href !== '/solutions/')},
    {heading: 'Industries', links: records.filter(({_type}) => _type === 'industry').map(({title, slug}) => [title, `/industries/${slug}/`])},
    {heading: 'Services', links: records.filter(({_type}) => _type === 'service').map(({title, slug}) => [title, `/services/${slug}/`])},
    {heading: 'Legal', links: [['Privacy Policy', '/legal/']]},
  ];

  groups.forEach(({heading, links}, index) => {
    const column = columns[index] ?? columns[0].cloneNode(true) as Element;
    if (!columns[index]) footer.insertBefore(column, footer.querySelector(':scope > .footer5_social-icons'));
    const label = column.querySelector('.text-weight-semibold');
    const list = column.querySelector('.footer5_link-list');
    if (label) label.textContent = heading;
    list?.replaceChildren(...links.map(([title, href]) => {
      const link = document.createElement('a');
      link.className = 'footer5_link';
      link.href = href;
      link.textContent = title;
      return link;
    }));
  });
  columns.slice(groups.length).forEach((column) => column.remove());
  footer.classList.add('site-footer-links');
}
