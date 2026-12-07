import {defineArrayMember, defineField, defineType} from 'sanity';

const serviceSectionImage = defineField({
  name: 'image', title: 'Section image', type: 'image', options: {hotspot: true},
  fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string'})],
  description: 'Image shown alongside this section.',
});

export const serviceChallengeSection = defineType({
  name: 'serviceChallengeSection', title: 'Challenges section', type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Tag', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Subheading', type: 'text', rows: 4}),
    defineField({name: 'cards', title: 'Challenge cards', type: 'array', of: [defineArrayMember({type: 'contentCard'})]}),
    defineField({name: 'contactPrompt', title: 'Contact prompt', type: 'text', rows: 2}),
    defineField({name: 'cta', title: 'Button', type: 'serviceCtaLink'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow'}},
});

export const serviceSolutionSection = defineType({
  name: 'serviceSolutionSection', title: 'Solution section', type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Tag', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Subheading', type: 'text', rows: 4}),
    defineField({name: 'cards', title: 'Solution cards', type: 'array', of: [defineArrayMember({type: 'contentCard'})]}),
    defineField({name: 'cta', title: 'Call to action', type: 'serviceSplitCta'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow'}},
});

export const serviceFeatureSection = defineType({
  name: 'serviceFeatureSection', title: 'Feature section', type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Tag', type: 'string'}),
    serviceSectionImage,
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Subheading', type: 'text', rows: 4}),
    defineField({name: 'features', title: 'Features', description: 'Each item appears with a check icon. Add up to three to match the current page layout.', type: 'array', of: [defineArrayMember({type: 'string'})], validation: (rule) => rule.max(3)}),
    defineField({name: 'cta', title: 'Button', type: 'serviceCtaLink'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow', media: 'image'}},
});

export const serviceCtaLink = defineType({
  name: 'serviceCtaLink', title: 'Call to action', type: 'object',
  fields: [
    defineField({name: 'label', title: 'Button label', type: 'string'}),
    defineField({name: 'url', title: 'Button link', type: 'string', description: 'Use an internal path such as /contact/ or a full external URL.'}),
  ],
  preview: {select: {title: 'label', subtitle: 'url'}},
});

export const serviceHeroImage = defineType({
  name: 'serviceHeroImage', title: 'Service hero image', type: 'object',
  fields: [
    defineField({name: 'label', title: 'Editor label', type: 'string', description: 'For example, Hero image 1. This label is for organizing the image list.'}),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}, validation: (rule) => rule.required()}),
    defineField({name: 'alt', title: 'Alt text', type: 'string', description: 'Describe the image for accessibility. Leave blank if decorative.'}),
  ],
  preview: {select: {title: 'label', media: 'image', subtitle: 'alt'}},
});

export const serviceSplitCta = defineType({
  name: 'serviceSplitCta', title: 'Two-part call to action', type: 'object',
  fields: [
    defineField({name: 'topLabel', title: 'Top label', type: 'string'}),
    defineField({name: 'buttonLabel', title: 'Button label', type: 'string'}),
    defineField({name: 'url', title: 'Button link', type: 'string', description: 'Use an internal path such as /contact/ or a full external URL.'}),
  ],
  preview: {select: {title: 'topLabel', subtitle: 'buttonLabel'}},
});

export const serviceProcessStep = defineType({
  name: 'serviceProcessStep', title: 'Process step', type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Step heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Step description', type: 'text', rows: 3}),
  ],
  preview: {select: {title: 'heading', subtitle: 'body'}},
});

export const serviceProcessSection = defineType({
  name: 'serviceProcessSection', title: 'Process section', type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'body', title: 'Description', type: 'text', rows: 4}),
    defineField({name: 'steps', title: 'Process steps', type: 'array', of: [defineArrayMember({type: 'serviceProcessStep'})]}),
    defineField({name: 'helpText', title: 'Contact prompt', type: 'text', rows: 2}),
    defineField({name: 'cta', title: 'Contact button', type: 'serviceCtaLink'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow'}},
});

export const servicePricingSection = defineType({
  name: 'servicePricingSection', title: 'Pricing introduction', type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'intro', title: 'Description', type: 'text', rows: 4}),
    defineField({name: 'fromLabel', title: 'Price prefix', type: 'string'}),
    defineField({name: 'includes', title: 'Includes', description: 'Items shown in the pricing card under “Includes”. Add, remove, and reorder items here.', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({name: 'cta', title: 'Pricing button', type: 'serviceCtaLink'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow'}},
});

export const serviceFaqSection = defineType({
  name: 'serviceFaqSection', title: 'FAQ section content', type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 4}),
    defineField({name: 'supportText', title: 'Contact prompt', type: 'text', rows: 2}),
    defineField({name: 'cta', title: 'Contact button', type: 'serviceCtaLink'}),
  ],
  preview: {select: {title: 'heading'}},
});

export const serviceClosingSection = defineType({
  name: 'serviceClosingSection', title: 'Closing section content', type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'body', title: 'Description', type: 'text', rows: 4}),
    defineField({name: 'cta', title: 'Closing button', type: 'serviceSplitCta'}),
  ],
  preview: {select: {title: 'heading'}},
});
