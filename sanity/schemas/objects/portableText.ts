import {defineArrayMember, defineField, defineType} from 'sanity';

export const portableText = defineType({
  name: 'portableText',
  title: 'Rich text',
  type: 'array',
  of: [defineArrayMember({
    type: 'block',
    styles: [
      {title: 'Normal', value: 'normal'},
      {title: 'Heading 2', value: 'h2'},
      {title: 'Heading 3', value: 'h3'},
      {title: 'Heading 4', value: 'h4'},
      {title: 'Quote', value: 'blockquote'},
    ],
    lists: [{title: 'Bullet', value: 'bullet'}, {title: 'Numbered', value: 'number'}],
    marks: {
      decorators: [
        {title: 'Strong', value: 'strong'}, {title: 'Emphasis', value: 'em'},
        {title: 'Underline', value: 'underline'}, {title: 'Code', value: 'code'},
      ],
      annotations: [defineField({
        name: 'link', type: 'object', title: 'Link',
        fields: [defineField({name: 'href', type: 'url', title: 'URL'})],
      })],
    },
  }), defineArrayMember({
    type: 'image',
    title: 'Image',
    options: {hotspot: true},
    fields: [defineField({name: 'alt', type: 'string', title: 'Alternative text'})],
  })],
});
