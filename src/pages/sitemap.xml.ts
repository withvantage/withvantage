import {solutionsVisible} from '@/utils/site-visibility';
import type {APIRoute} from 'astro';
import {listByType, fetchSanity, projectsIndexQuery} from '@/lib/sanity/queries';
import type {CmsPage, ProjectCaseStudy} from '@/types/content';

const staticRoutes = [
  '/', '/about/', '/contact/', '/industries/', '/insights/', '/legal/', '/pricing/',
  '/projects/', '/services/',
];
if (solutionsVisible) staticRoutes.push('/solutions/');
const types = [
  ['service', 'services'], ['industry', 'industries'], ['solution', 'solutions'],
  ['insight', 'insights'],
] as const;

export const GET: APIRoute = async () => {
  const site = import.meta.env.SITE || 'https://example.com';
  const [typeRoutes, projects] = await Promise.all([
    Promise.all(types.filter(([type]) => solutionsVisible || type !== 'solution').map(async ([type, path]) => {
    const records = await fetchSanity<CmsPage[]>(listByType(), {type});
    return records.map((record) => `/${path}/${record.slug}/`);
    })),
    fetchSanity<ProjectCaseStudy[]>(projectsIndexQuery()),
  ]);
  const dynamicRoutes = [...typeRoutes.flat(), ...projects.map((project) => `/projects/${project.slug}/`)];
  const urls = [...new Set([...staticRoutes, ...dynamicRoutes])];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((path) => `  <url><loc>${new URL(path, site).toString()}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
};
