import {defineField, defineType} from 'sanity';

export const sourceField = defineType({
  name: 'sourceField',
  title: 'Original Webflow field',
  type: 'object',
  fields: [
    defineField({name: 'key', title: 'Original field name', type: 'string', readOnly: true}),
    defineField({name: 'value', title: 'Original value', type: 'text', rows: 2, readOnly: true}),
  ],
  preview: {select: {title: 'key', subtitle: 'value'}},
});
