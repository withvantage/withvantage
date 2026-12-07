import {defineArrayMember, defineField, defineType} from 'sanity';
import {DocumentIcon} from '@sanity/icons/Document';

export const industriesPage = defineType({
  name: 'industriesPage',
  title: 'Industries page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'industries', title: 'Industry cards'},
    {name: 'closing', title: 'Closing call to action'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Document title', type: 'string', group: 'details', initialValue: 'Industries', validation: (rule) => rule.required()}),
    defineField({name: 'heroEyebrow', title: 'Eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero', validation: (rule) => rule.required()}),
    defineField({name: 'heroSubheading', title: 'Subheading', type: 'text', rows: 4, group: 'hero'}),
    defineField({name: 'heroCtaLabel', title: 'Primary action label', type: 'string', group: 'hero'}),
    defineField({name: 'heroCtaButtonLabel', title: 'Button label', type: 'string', group: 'hero'}),
    defineField({name: 'heroCtaUrl', title: 'Action link', type: 'string', group: 'hero'}),
    defineField({name: 'industries', title: 'Preferred card order', description: 'Choose the order for these industry cards. All other published industries are automatically appended, so every published industry appears on /industries.', type: 'array', group: 'industries', of: [defineArrayMember({type: 'reference', to: [{type: 'industry'}]})], validation: (rule) => rule.unique()}),
    defineField({name: 'closingHeading', title: 'Heading', type: 'string', group: 'closing'}),
    defineField({name: 'closingBody', title: 'Supporting text', type: 'text', rows: 4, group: 'closing'}),
    defineField({name: 'closingCtaLabel', title: 'Primary action label', type: 'string', group: 'closing'}),
    defineField({name: 'closingCtaButtonLabel', title: 'Button label', type: 'string', group: 'closing'}),
    defineField({name: 'closingCtaUrl', title: 'Action link', type: 'string', group: 'closing'}),
    defineField({name: 'seo', title: 'SEO metadata', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title'}},
});
