import {defineArrayMember, defineField, defineType} from 'sanity';

export const homePackage = defineType({
  name: 'homePackage',
  title: 'Pricing package',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Package label', type: 'string'}),
    defineField({name: 'title', title: 'Package heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'price', title: 'Starting price', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 5, validation: (rule) => rule.required()}),
    defineField({name: 'features', title: 'Included features', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({name: 'bestFor', title: 'Best for', type: 'text', rows: 3}),
    defineField({name: 'buttonLabel', title: 'Button label', type: 'string'}),
    defineField({name: 'buttonUrl', title: 'Button link', type: 'string'}),
  ],
  preview: {select: {title: 'title', subtitle: 'price'}},
});
