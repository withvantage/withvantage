import {defineArrayMember, defineField, defineType} from 'sanity';
import {BulbOutlineIcon} from '@sanity/icons/BulbOutline';

export const solution = defineType({
  name: 'solution',
  title: 'Solution',
  type: 'document',
  icon: BulbOutlineIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'challenges', title: 'Challenges'},
    {name: 'solution', title: 'Solution'},
    {name: 'delivery', title: 'What we deliver'},
    {name: 'audience', title: "Who's it for"},
    {name: 'approach', title: 'Our approach'},
    {name: 'faqs', title: 'FAQs'},
    {name: 'closing', title: 'Closing call to action'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Document title', type: 'string', group: 'details', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'URL slug', type: 'slug', group: 'details', options: {source: 'title'}, validation: (rule) => rule.required()}),
    defineField({name: 'simplePageName', title: 'Simple page name', type: 'string', group: 'details', description: 'Short name used on solution cards.'}),
    defineField({name: 'tag', title: 'Solution tag', type: 'string', group: 'details', description: 'Small label above the page heading.'}),

    defineField({name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero'}),
    defineField({name: 'heroSubheading', title: 'Subheading', type: 'text', rows: 4, group: 'hero'}),
    defineField({name: 'heroVisual', title: 'Hero image', type: 'image', group: 'hero', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string'})]}),
    defineField({name: 'heroCta', title: 'Hero call to action', type: 'serviceSplitCta', group: 'hero'}),
    defineField({name: 'heroHelpText', title: 'Hero supporting prompt', type: 'text', rows: 2, group: 'hero'}),

    defineField({name: 'problemSection', title: 'Challenges content', type: 'serviceChallengeSection', group: 'challenges'}),
    defineField({name: 'solutionSection', title: 'Solution content', type: 'serviceSolutionSection', group: 'solution'}),
    defineField({name: 'deliverySection', title: 'What we deliver content', type: 'solutionDeliverySection', group: 'delivery'}),
    defineField({name: 'audienceSection', title: "Who's it for content", type: 'serviceFeatureSection', group: 'audience'}),
    defineField({name: 'approachSection', title: 'Our approach content', type: 'solutionApproachSection', group: 'approach'}),

    defineField({name: 'faqSection', title: 'FAQ section content', type: 'serviceFaqSection', group: 'faqs'}),
    defineField({name: 'faqs', title: 'Questions and answers', type: 'array', group: 'faqs', of: [defineArrayMember({type: 'faq'})], description: 'These questions appear in the FAQ accordion.'}),
    defineField({name: 'closingSection', title: 'Closing call to action', type: 'serviceClosingSection', group: 'closing'}),
    defineField({name: 'seo', title: 'SEO metadata', type: 'seo', group: 'seo'}),

    // Keep imported data available for audit and rollback. New edits use the section fields above.
    defineField({name: 'sections', title: 'Legacy Webflow sections', type: 'array', group: 'details', hidden: true, readOnly: true, of: [defineArrayMember({type: 'contentBlock'})]}),
    defineField({name: 'solutionSubheading', title: 'Legacy solution subheading', type: 'text', group: 'details', hidden: true, readOnly: true}),
    defineField({name: 'images', title: 'Legacy Webflow images', type: 'array', group: 'details', hidden: true, readOnly: true, of: [defineArrayMember({type: 'webflowImage'})]}),
    defineField({name: 'webflowId', type: 'string', hidden: true, readOnly: true}),
    defineField({name: 'webflowCreatedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowUpdatedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowPublishedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowArchived', type: 'boolean', hidden: true, readOnly: true}),
    defineField({name: 'sourceFields', type: 'array', of: [defineArrayMember({type: 'sourceField'})], hidden: true, readOnly: true}),
  ],
  preview: {select: {title: 'simplePageName', subtitle: 'slug.current', media: 'heroVisual'}},
});
