import {defineArrayMember, defineField, defineType} from 'sanity';
import {DocumentIcon} from '@sanity/icons/Document';

export const servicesPage = defineType({
  name: 'servicesPage',
  title: 'Services page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'groups', title: 'Service groups'},
    {name: 'closing', title: 'Closing call to action'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Document title', type: 'string', group: 'details', initialValue: 'Services', validation: (rule) => rule.required()}),
    defineField({name: 'heroEyebrow', title: 'Eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero', validation: (rule) => rule.required()}),
    defineField({name: 'heroSubheading', title: 'Subheading', type: 'text', rows: 4, group: 'hero', validation: (rule) => rule.required()}),
    defineField({name: 'groups', title: 'Service groups', description: 'Each group displays on the left with matching services listed on the right. Add and reorder groups here; the identifier filters the Services collection.', type: 'array', group: 'groups', of: [defineArrayMember({type: 'serviceGroup'})]}),
    defineField({name: 'closingHeading', title: 'Heading', type: 'string', group: 'closing'}),
    defineField({name: 'closingBody', title: 'Supporting text', type: 'text', rows: 4, group: 'closing'}),
    defineField({name: 'closingLinkLabel', title: 'Link label', type: 'string', group: 'closing'}),
    defineField({name: 'closingButtonLabel', title: 'Button label', type: 'string', group: 'closing'}),
    defineField({name: 'closingCtaUrl', title: 'Button link', type: 'string', group: 'closing'}),
    defineField({name: 'seo', title: 'SEO metadata', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title'}},
});
