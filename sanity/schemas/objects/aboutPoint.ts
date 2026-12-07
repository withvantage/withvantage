import {defineField, defineType} from 'sanity';

export const aboutPoint = defineType({
  name: 'aboutPoint',
  title: 'About page point',
  type: 'object',
  fields: [
    defineField({name: 'number', type: 'string', description: 'Optional display number. Leave blank to use the item order.'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Description', type: 'text', rows: 3, validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'heading', subtitle: 'body'}},
});
