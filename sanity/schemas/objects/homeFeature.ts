import {defineField, defineType} from 'sanity';

export const homeFeature = defineType({
  name: 'homeFeature',
  title: 'Homepage benefit',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Description', type: 'text', rows: 4, validation: (rule) => rule.required()}),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Image alt text', type: 'string', description: 'Leave blank when the image is decorative.'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'body', media: 'image'}},
});
