import {defineArrayMember, defineField, defineType} from 'sanity';
import {DocumentIcon} from '@sanity/icons/Document';

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'details', title: 'Page details', default: true},
    {name: 'hero', title: 'Hero — About'},
    {name: 'beliefs', title: 'What we believe'},
    {name: 'story', title: 'Built for what comes next'},
    {name: 'testimonial', title: 'Testimonial'},
    {name: 'process', title: 'How we work'},
    {name: 'closing', title: 'Closing call to action'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Document title', type: 'string', group: 'details', initialValue: 'About Vantage Studio', validation: (rule) => rule.required()}),

    defineField({name: 'heroEyebrow', title: 'Eyebrow', type: 'string', group: 'hero', initialValue: 'ABOUT VANTAGE STUDIO'}),
    defineField({name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero', validation: (rule) => rule.required()}),
    defineField({name: 'heroIntro', title: 'Introduction', type: 'text', rows: 4, group: 'hero', validation: (rule) => rule.required()}),
    defineField({name: 'heroBackground', title: 'Background image', type: 'image', group: 'hero', options: {hotspot: true}}),
    defineField({name: 'heroBackgroundAlt', title: 'Background image alt text', type: 'string', group: 'hero', description: 'Leave blank when the image is decorative.'}),

    defineField({name: 'beliefsEyebrow', title: 'Eyebrow', type: 'string', group: 'beliefs', initialValue: 'WHAT WE BELIEVE'}),
    defineField({name: 'beliefsHeading', title: 'Heading', type: 'string', group: 'beliefs', validation: (rule) => rule.required()}),
    defineField({name: 'beliefsPoints', title: 'Belief points', type: 'array', group: 'beliefs', of: [defineArrayMember({type: 'aboutPoint'})], validation: (rule) => rule.min(1)}),
    defineField({name: 'beliefsBody', title: 'Supporting text', type: 'text', rows: 3, group: 'beliefs'}),
    defineField({name: 'beliefsCtaLabel', title: 'Button label', type: 'string', group: 'beliefs'}),
    defineField({name: 'beliefsCtaUrl', title: 'Button link', type: 'string', group: 'beliefs', description: 'Use a site path such as /contact/ or a full external URL.'}),
    defineField({name: 'beliefsImage', title: 'Section image', type: 'image', group: 'beliefs', options: {hotspot: true}}),
    defineField({name: 'beliefsImageAlt', title: 'Image alt text', type: 'string', group: 'beliefs', description: 'Leave blank when the image is decorative.'}),

    defineField({name: 'storyHeading', title: 'Heading', type: 'string', group: 'story', validation: (rule) => rule.required()}),
    defineField({name: 'storyBody', title: 'Introduction', type: 'text', rows: 4, group: 'story'}),
    defineField({name: 'storyPoints', title: 'Steps', type: 'array', group: 'story', of: [defineArrayMember({type: 'aboutPoint'})], validation: (rule) => rule.min(1)}),

    defineField({name: 'testimonialQuote', title: 'Quote', type: 'text', rows: 4, group: 'testimonial', validation: (rule) => rule.required()}),
    defineField({name: 'testimonialRating', title: 'Star rating', type: 'number', group: 'testimonial', initialValue: 5, validation: (rule) => rule.min(1).max(5).integer()}),
    defineField({name: 'testimonialName', title: 'Client name', type: 'string', group: 'testimonial', validation: (rule) => rule.required()}),
    defineField({name: 'testimonialContext', title: 'Location / date', type: 'string', group: 'testimonial'}),
    defineField({name: 'testimonialPortrait', title: 'Client portrait', type: 'image', group: 'testimonial', options: {hotspot: true}}),
    defineField({name: 'testimonialPortraitAlt', title: 'Portrait alt text', type: 'string', group: 'testimonial'}),
    defineField({name: 'testimonialLogo', title: 'Client logo', type: 'file', group: 'testimonial', description: 'Upload an SVG or other logo file.'}),
    defineField({name: 'testimonialLogoAlt', title: 'Logo alt text', type: 'string', group: 'testimonial'}),

    defineField({name: 'processEyebrow', title: 'Eyebrow', type: 'string', group: 'process', initialValue: 'HOW WE WORK'}),
    defineField({name: 'processHeading', title: 'Heading', type: 'string', group: 'process', validation: (rule) => rule.required()}),
    defineField({name: 'processPoints', title: 'Process steps', type: 'array', group: 'process', of: [defineArrayMember({type: 'aboutPoint'})], validation: (rule) => rule.min(1)}),
    defineField({name: 'processBody', title: 'Supporting text', type: 'text', rows: 3, group: 'process'}),
    defineField({name: 'processCtaLabel', title: 'Button label', type: 'string', group: 'process'}),
    defineField({name: 'processCtaUrl', title: 'Button link', type: 'string', group: 'process', description: 'Use a site path such as /contact/ or a full external URL.'}),
    defineField({name: 'processImage', title: 'Section image', type: 'image', group: 'process', options: {hotspot: true}}),
    defineField({name: 'processImageAlt', title: 'Image alt text', type: 'string', group: 'process', description: 'Leave blank when the image is decorative.'}),

    defineField({name: 'closingHeading', title: 'Heading', type: 'string', group: 'closing', validation: (rule) => rule.required()}),
    defineField({name: 'closingBody', title: 'Supporting text', type: 'text', rows: 4, group: 'closing'}),
    defineField({name: 'closingImage', title: 'Phone illustration', type: 'image', group: 'closing', options: {hotspot: true}}),
    defineField({name: 'closingImageAlt', title: 'Illustration alt text', type: 'string', group: 'closing', description: 'Leave blank when the image is decorative.'}),
    defineField({name: 'closingLinkLabel', title: 'Link label', type: 'string', group: 'closing'}),
    defineField({name: 'closingButtonLabel', title: 'Button label', type: 'string', group: 'closing'}),
    defineField({name: 'closingCtaUrl', title: 'Button link', type: 'string', group: 'closing', description: 'Use a site path such as /contact/ or a full external URL.'}),

    defineField({name: 'seo', title: 'SEO metadata', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title'}},
});
