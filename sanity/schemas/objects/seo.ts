import {defineField, defineType} from 'sanity';

export const seo = defineType({
  name: 'seo',
  title: 'Search and social metadata',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Page title', type: 'string', description: 'Title shown in search results.'}),
    defineField({name: 'description', title: 'Meta description', type: 'text', rows: 3}),
    defineField({name: 'canonicalUrl', title: 'Canonical URL', type: 'url'}),
    defineField({
      name: 'image', title: 'Social image', type: 'image', options: {hotspot: true},
      description: 'Image shown in link previews when this page is shared. A landscape image around 1200 × 630 pixels works best.',
      fields: [defineField({name: 'alt', title: 'Image description', type: 'string'})],
    }),
  ],
});
