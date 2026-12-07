import {defineField, defineType} from 'sanity';
import {DocumentIcon} from '@sanity/icons/Document';

const pageKeys = [
  {title: 'Contact', value: 'contact'},
  {title: 'Industries index', value: 'industries'},
  {title: 'Insights index', value: 'insights'},
  {title: 'Legal', value: 'legal'},
  {title: 'Pricing', value: 'pricing'},
  {title: 'Projects index', value: 'projects'},
  {title: 'Solutions index', value: 'solutions'},
  {title: 'Starter components', value: 'starter-components'},
  {title: 'Style guide', value: 'style-guide'},
  {title: '401 page', value: '401'},
  {title: '404 page', value: '404'},
];

export const sitePageMetadata = defineType({
  name: 'sitePageMetadata',
  title: 'Static page metadata',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'seo', title: 'SEO & social sharing'},
  ],
  fields: [
    defineField({name: 'title', title: 'Page name', type: 'string', group: 'details', validation: (rule) => rule.required()}),
    defineField({
      name: 'pageKey', title: 'Page route', type: 'string', group: 'details',
      description: 'This selects the static site route whose share preview this document controls.',
      options: {list: pageKeys, layout: 'dropdown'},
      validation: (rule) => rule.required().custom(async (value, context) => {
        if (!value) return true;
        const client = context.getClient({apiVersion: '2026-03-01'});
        const id = context.document?._id?.replace(/^drafts\./, '');
        const matches = await client.fetch<number>(
          'count(*[_type == "sitePageMetadata" && pageKey == $pageKey && _id != $id])',
          {pageKey: value, id},
        );
        return matches === 0 || 'A metadata document already exists for this route.';
      }),
    }),
    defineField({name: 'seo', title: 'SEO metadata and social image', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title', subtitle: 'pageKey', media: 'seo.image'}},
});
