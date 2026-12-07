import {defineArrayMember, defineField, defineType} from 'sanity';
import {DocumentIcon} from '@sanity/icons/Document';

export const solutionsPage = defineType({
  name: 'solutionsPage', title: 'Solutions page', type: 'document', icon: DocumentIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'solutions', title: 'Solution cards'},
    {name: 'closing', title: 'Closing call to action'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Document title', type: 'string', group: 'details', initialValue: 'Solutions', validation: (rule) => rule.required()}),
    defineField({name: 'heroEyebrow', title: 'Eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero'}),
    defineField({name: 'heroSubheading', title: 'Subheading', type: 'text', rows: 4, group: 'hero'}),
    defineField({name: 'heroCta', title: 'Call to action', type: 'serviceSplitCta', group: 'hero'}),
    defineField({name: 'solutions', title: 'Preferred card order', description: 'Choose an editorial order. All other published solutions are appended automatically.', type: 'array', group: 'solutions', of: [defineArrayMember({type: 'reference', to: [{type: 'solution'}]})], validation: (rule) => rule.unique()}),
    defineField({name: 'closingSection', title: 'Closing call to action', type: 'serviceClosingSection', group: 'closing'}),
    defineField({name: 'seo', title: 'SEO metadata', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title'}},
});
