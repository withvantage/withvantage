import {defineField, defineType} from 'sanity';

export const contentCard = defineType({
  name: 'contentCard', title: 'Card', type: 'object',
  fields: [
    defineField({name: 'title', title: 'Heading', type: 'string'}),
    defineField({name: 'body', title: 'Description', type: 'text', rows: 4}),
  ],
  preview: {select: {title: 'title', subtitle: 'body'}},
});
