import {defineArrayMember, defineField, defineType} from 'sanity';
import {DocumentIcon} from '@sanity/icons/Document';

export const pricingPage = defineType({
  name: 'pricingPage',
  title: 'Pricing page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'introduction', title: 'Pricing introduction'},
    {name: 'proof', title: 'Pricing benefits'},
    {name: 'closing', title: 'Closing call to action'},
    {name: 'seo', title: 'SEO & social sharing'},
  ],
  fields: [
    defineField({name: 'title', title: 'Document title', type: 'string', group: 'details', initialValue: 'Pricing', validation: (rule) => rule.required()}),
    defineField({name: 'introHeading', title: 'Heading', type: 'string', group: 'introduction'}),
    defineField({name: 'introDescription', title: 'Supporting text', type: 'text', rows: 4, group: 'introduction'}),
    defineField({name: 'proofHeading', title: 'Heading', type: 'string', group: 'proof'}),
    defineField({name: 'proofDescription', title: 'Supporting text', type: 'text', rows: 5, group: 'proof'}),
    defineField({
      name: 'proofItems', title: 'Benefit cards', type: 'array', group: 'proof',
      description: 'Cards shown beneath the pricing introduction. Add, remove, and reorder the benefits here.',
      of: [defineArrayMember({type: 'pricingBenefit'})],
    }),
    defineField({name: 'closingHeading', title: 'Heading', type: 'string', group: 'closing'}),
    defineField({name: 'closingBody', title: 'Supporting text', type: 'text', rows: 4, group: 'closing'}),
    defineField({
      name: 'closingImage', title: 'Phone illustration', type: 'image', group: 'closing', options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string'})],
    }),
    defineField({name: 'closingCta', title: 'Call to action', type: 'serviceSplitCta', group: 'closing'}),
    defineField({name: 'seo', title: 'SEO metadata', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title'}},
});
