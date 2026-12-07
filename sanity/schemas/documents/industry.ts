import {defineArrayMember, defineField, defineType} from 'sanity';
import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe';

export const industry = defineType({
  name: 'industry',
  title: 'Industry',
  type: 'document',
  icon: EarthGlobeIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'benefits', title: 'Benefits'},
    {name: 'challenges', title: 'Challenges'},
    {name: 'outcomes', title: 'Business outcomes'},
    {name: 'value', title: 'Solution'},
    {name: 'approach', title: 'Our process'},
    {name: 'faqs', title: 'FAQs'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Page title', type: 'string', group: 'details', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'URL slug', type: 'slug', group: 'details', options: {source: 'title'}, validation: (rule) => rule.required()}),
    defineField({name: 'tag', title: 'Industry tag', type: 'string', group: 'details'}),
    defineField({name: 'simplePageName', title: 'Simple page name', type: 'string', group: 'details', description: 'Short industry name displayed as the heading on the /industries card.'}),

    defineField({name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero'}),
    defineField({name: 'heroSubheading', title: 'Subheading', type: 'text', rows: 4, group: 'hero'}),
    defineField({name: 'heroVisual', title: 'Hero image', type: 'image', group: 'hero', options: {hotspot: true}}),

    defineField({name: 'benefits', title: 'Benefit cards', description: 'The four benefit cards shown beneath the hero.', type: 'array', group: 'benefits', of: [defineArrayMember({type: 'industryCard'})]}),

    defineField({name: 'challengeHeading', title: 'Heading', type: 'string', group: 'challenges'}),
    defineField({name: 'challengeSubheading', title: 'Subheading', type: 'text', rows: 5, group: 'challenges'}),
    defineField({name: 'challengeCards', title: 'Challenge cards', type: 'array', group: 'challenges', of: [defineArrayMember({type: 'industryCard'})]}),

    defineField({name: 'businessOutcomesHeading', title: 'Heading', type: 'string', group: 'outcomes'}),
    defineField({name: 'businessOutcomesSubheading', title: 'Subheading', type: 'text', rows: 5, group: 'outcomes'}),
    defineField({name: 'businessOutcomesImage', title: 'Section image', type: 'image', group: 'outcomes', options: {hotspot: true}}),
    defineField({name: 'businessOutcomesCards', title: 'Outcome cards', type: 'array', group: 'outcomes', of: [defineArrayMember({type: 'industryCard'})]}),

    defineField({name: 'valuePropositionHeading', title: 'Heading', type: 'string', group: 'value'}),
    defineField({name: 'valuePropositionSubheading', title: 'Subheading', type: 'text', rows: 5, group: 'value'}),
    defineField({name: 'valuePropositionImage', title: 'Section image', type: 'image', group: 'value', options: {hotspot: true}}),
    defineField({name: 'valuePropositionFeatures', title: 'Features', description: 'Short supporting statements shown with check icons.', type: 'array', group: 'value', of: [defineArrayMember({type: 'string'})]}),

    defineField({name: 'approachHeading', title: 'Heading', type: 'string', group: 'approach'}),
    defineField({name: 'approachSubheading', title: 'Subheading', type: 'text', rows: 5, group: 'approach'}),

    defineField({name: 'faqs', title: 'Frequently asked questions', type: 'array', group: 'faqs', of: [defineArrayMember({type: 'faq'})]}),
    defineField({name: 'seo', title: 'SEO metadata', type: 'seo', group: 'seo'}),

    // Keep the original imported fields in the dataset for rollback and traceability,
    // while showing editors only the sectioned fields above.
    defineField({name: 'sections', type: 'array', of: [defineArrayMember({type: 'contentBlock'})], hidden: true, readOnly: true}),
    defineField({name: 'images', type: 'array', of: [defineArrayMember({type: 'webflowImage'})], hidden: true, readOnly: true}),
    defineField({name: 'simpleHeading', type: 'string', hidden: true, readOnly: true}),
    defineField({name: 'webflowId', type: 'string', hidden: true, readOnly: true}),
    defineField({name: 'webflowCreatedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowUpdatedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowPublishedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowArchived', type: 'boolean', hidden: true, readOnly: true}),
    defineField({name: 'sourceFields', type: 'array', of: [defineArrayMember({type: 'sourceField'})], hidden: true, readOnly: true}),
  ],
  preview: {select: {title: 'simplePageName', subtitle: 'slug.current'}},
});
