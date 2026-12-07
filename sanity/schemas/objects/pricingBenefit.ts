import {defineField, defineType} from 'sanity';

export const pricingBenefit = defineType({
  name: 'pricingBenefit',
  title: 'Pricing benefit',
  type: 'object',
  fields: [
    defineField({name: 'number', title: 'Number', type: 'string', description: 'The card number displayed above its heading.'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Description', type: 'text', rows: 3}),
  ],
  preview: {select: {title: 'heading', subtitle: 'number'}},
});
