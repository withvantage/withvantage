import {defineField, defineType} from 'sanity';

export const homeLogo = defineType({
  name: 'homeLogo',
  title: 'Client logo',
  type: 'object',
  fields: [
    defineField({name: 'name', title: 'Client name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'image', title: 'Logo', type: 'image', options: {hotspot: true}, validation: (rule) => rule.required()}),
    defineField({name: 'alt', title: 'Alt text', type: 'string', description: 'Leave blank when the logo is decorative.'}),
  ],
  preview: {select: {title: 'name', media: 'image'}},
});
