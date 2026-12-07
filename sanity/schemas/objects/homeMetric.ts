import {defineField, defineType} from 'sanity';

export const homeMetric = defineType({
  name: 'homeMetric',
  title: 'Impact metric',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Metric label', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'value', title: 'Value', type: 'string', validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'label', subtitle: 'value'}},
});
