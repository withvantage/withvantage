import {defineArrayMember, defineField, defineType} from 'sanity';

export const contentBlock = defineType({
  name: 'contentBlock', title: 'Page section', type: 'object',
  description: 'One item per page section. Reorder items to change the section order on the page.',
  fields: [
    defineField({name: 'eyebrow', title: 'Section tag', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'body', title: 'Description', type: 'text', rows: 4, description: 'Supporting paragraph for this section.'}),
    defineField({name: 'image', title: 'Section image', type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string'})]}),
    defineField({name: 'items', title: 'Supporting points', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({name: 'cards', title: 'Cards', type: 'array', of: [defineArrayMember({type: 'contentCard'})]}),
    defineField({name: 'contactPrompt', title: 'Contact prompt', type: 'text', rows: 2}),
    defineField({name: 'cta', title: 'Button', type: 'serviceCtaLink'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'body'}},
});
