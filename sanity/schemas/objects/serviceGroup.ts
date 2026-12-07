import {defineField, defineType} from 'sanity';

export const serviceGroup = defineType({
  name: 'serviceGroup',
  title: 'Services group',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Group heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'subheading', title: 'Group subheading', type: 'text', rows: 4, validation: (rule) => rule.required()}),
    defineField({name: 'serviceIdentifier', title: 'Service identifier tag', type: 'string', description: 'Only services with this exact identifier are listed in this group. Match the identifier on each Service document (for example: web).', validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'heading', subtitle: 'serviceIdentifier'}},
});
