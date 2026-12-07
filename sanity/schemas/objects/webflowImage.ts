import {defineField, defineType} from 'sanity';

export const webflowImage = defineType({
  name: 'webflowImage', title: 'Page image', type: 'object',
  fields: [
    defineField({name: 'fieldName', type: 'string', hidden: true, readOnly: true}),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'sourceUrl', type: 'url', hidden: true, readOnly: true}),
  ],
  preview: {
    select: {fieldName: 'fieldName', media: 'image'},
    prepare({fieldName, media}) {
      const labels: Record<string, string> = {
        'Industry - Hero - Visual': 'Hero image',
        'Industry - Business Outcomes - Visual': 'Business outcomes image',
        'Industry - Value Proposition - Visual': 'Value proposition image',
        'Solution - Hero - Img': 'Hero image',
        "Solution - Who's it for - Visual": 'Audience image',
        'Service - What\'s included - Image': 'Included services image',
        'Service - Who is it for - Image': 'Audience image',
      };
      const title = labels[fieldName] ?? fieldName?.match(/Hero - Img (\d+)/)?.[1]?.replace(/^/, 'Hero image ') ?? 'Page image';
      return {title, media};
    },
  },
});
