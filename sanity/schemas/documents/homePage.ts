import {defineArrayMember, defineField, defineType} from 'sanity';
import {DocumentIcon} from '@sanity/icons/Document';

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'trusted', title: 'Trusted by'},
    {name: 'challenge', title: 'Why it matters'},
    {name: 'work', title: 'Featured work'},
    {name: 'proof', title: 'Our impact'},
    {name: 'pricing', title: 'Pricing & packages'},
    {name: 'faq', title: 'FAQs'},
    {name: 'closing', title: 'Closing call to action'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Document title', type: 'string', group: 'details', initialValue: 'Vantage Studio', validation: (rule) => rule.required()}),
    defineField({name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero', validation: (rule) => rule.required()}),
    defineField({name: 'heroIntro', title: 'Introduction', type: 'text', rows: 4, group: 'hero', validation: (rule) => rule.required()}),
    defineField({name: 'heroBackground', title: 'Background video poster / image', type: 'image', group: 'hero', options: {hotspot: true}}),
    ...(['Left', 'Right'] as const).map((side) => defineField({
      name: `heroProjectImages${side}`,
      title: `Hero project images · ${side.toLowerCase()}`,
      description: 'Upload and reorder the project images for this side. An empty list uses images from Featured projects.',
      type: 'array',
      group: 'hero',
      of: [defineArrayMember({type: 'image', options: {hotspot: true}})],
      validation: (rule) => rule.max(side === 'Left' ? 4 : 2),
    })),
    defineField({name: 'heroCtaLabel', title: 'Button label', type: 'string', group: 'hero'}),
    defineField({name: 'heroCtaUrl', title: 'Button link', type: 'string', group: 'hero'}),
    defineField({name: 'heroSecondaryLabel', title: 'Secondary action label', type: 'string', group: 'hero'}),
    defineField({name: 'heroPoints', title: 'Value points', type: 'array', group: 'hero', of: [defineArrayMember({type: 'aboutPoint'})], validation: (rule) => rule.min(1)}),

    defineField({name: 'trustedHeading', title: 'Heading', type: 'string', group: 'trusted'}),
    defineField({name: 'trustedLogos', title: 'Client logos', description: 'Add the real client logos shown in this strip.', type: 'array', group: 'trusted', of: [defineArrayMember({type: 'homeLogo'})]}),

    defineField({name: 'challengeHeading', title: 'Heading', type: 'string', group: 'challenge'}),
    defineField({name: 'challengeBody', title: 'Supporting text', type: 'text', rows: 5, group: 'challenge'}),
    defineField({name: 'challengePoints', title: 'Outcomes', type: 'array', group: 'challenge', of: [defineArrayMember({type: 'homeFeature'})]}),

    defineField({name: 'workEyebrow', title: 'Eyebrow', type: 'string', group: 'work'}),
    defineField({name: 'workHeading', title: 'Heading', type: 'string', group: 'work'}),
    defineField({name: 'workBody', title: 'Supporting text', type: 'text', rows: 4, group: 'work'}),
    defineField({name: 'featuredProjects', title: 'Featured projects', description: 'Select and order the published case studies to feature on the homepage. Drag items to change their display order.', type: 'array', group: 'work', of: [defineArrayMember({type: 'reference', to: [{type: 'project'}]})], validation: (rule) => rule.unique()}),

    defineField({name: 'proofHeading', title: 'Heading', type: 'string', group: 'proof'}),
    defineField({name: 'proofBody', title: 'Supporting text', type: 'text', rows: 4, group: 'proof'}),
    defineField({name: 'proofPoints', title: 'Impact metrics', type: 'array', group: 'proof', of: [defineArrayMember({type: 'homeMetric'})]}),

    defineField({name: 'pricingEyebrow', title: 'Eyebrow', type: 'string', group: 'pricing'}),
    defineField({name: 'pricingHeading', title: 'Heading', type: 'string', group: 'pricing'}),
    defineField({name: 'pricingBody', title: 'Supporting text', type: 'text', rows: 4, group: 'pricing'}),
    defineField({name: 'packages', title: 'Packages', type: 'array', group: 'pricing', of: [defineArrayMember({type: 'homePackage'})]}),

    defineField({name: 'faqHeading', title: 'Heading', type: 'string', group: 'faq'}),
    defineField({name: 'faqBody', title: 'Supporting text', type: 'text', rows: 4, group: 'faq'}),
    defineField({name: 'faqCtaLabel', title: 'Contact link label', type: 'string', group: 'faq'}),
    defineField({name: 'faqCtaUrl', title: 'Contact link', type: 'string', group: 'faq'}),
    defineField({name: 'faqs', title: 'Questions and answers', type: 'array', group: 'faq', of: [defineArrayMember({type: 'faq'})]}),

    defineField({name: 'closingHeading', title: 'Heading', type: 'string', group: 'closing'}),
    defineField({name: 'closingBody', title: 'Supporting text', type: 'text', rows: 4, group: 'closing'}),
    defineField({name: 'closingImage', title: 'Phone illustration', type: 'image', group: 'closing', options: {hotspot: true}}),
    defineField({name: 'closingLinkLabel', title: 'Link label', type: 'string', group: 'closing'}),
    defineField({name: 'closingButtonLabel', title: 'Button label', type: 'string', group: 'closing'}),
    defineField({name: 'closingCtaUrl', title: 'Button link', type: 'string', group: 'closing'}),
    defineField({name: 'seo', title: 'SEO metadata', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title'}},
});
