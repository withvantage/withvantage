import {defineArrayMember, defineField, defineType} from 'sanity';

export const solutionDeliverySection = defineType({
  name: 'solutionDeliverySection', title: 'What we deliver section', type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Tag', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'body', title: 'Subheading', type: 'text', rows: 4}),
    defineField({name: 'cards', title: 'Delivery steps', type: 'array', of: [defineArrayMember({type: 'contentCard'})]}),
    defineField({name: 'contactPrompt', title: 'Contact prompt', type: 'text', rows: 2}),
    defineField({name: 'cta', title: 'Button', type: 'serviceCtaLink'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow'}},
});

export const solutionApproachSection = defineType({
  name: 'solutionApproachSection', title: 'Our approach section', type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Tag', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'body', title: 'Subheading', type: 'text', rows: 4}),
    defineField({name: 'points', title: 'Approach points', description: 'Four short principles shown beneath the section copy.', type: 'array', of: [defineArrayMember({type: 'string'})], validation: (rule) => rule.max(4)}),
    defineField({name: 'cta', title: 'Button', type: 'serviceCtaLink'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow'}},
});
