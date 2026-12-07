import {defineField, defineType} from 'sanity';

export const industryCard = defineType({
  name: 'industryCard',
  title: 'Industry card',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'subheading', title: 'Subheading', type: 'text', rows: 4}),
  ],
  preview: {select: {title: 'heading', subtitle: 'subheading'}},
});
