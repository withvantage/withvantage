import {defineArrayMember, defineField, defineType} from 'sanity';
import {DocumentTextIcon} from '@sanity/icons/DocumentText';

export const insight = defineType({
  name: 'insight', title: 'Insight', type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'content', title: 'Article content', default: true},
    {name: 'media', title: 'Images'},
    {name: 'publishing', title: 'Publishing'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Insight title', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', group: 'content', options: {source: 'title'}, validation: (rule) => rule.required()}),
    defineField({name: 'summary', title: 'Post summary', type: 'text', rows: 3, group: 'content'}),
    defineField({name: 'body', title: 'Post body', type: 'portableText', group: 'content'}),
    defineField({name: 'sourceBodyHtml', type: 'text', rows: 8, hidden: true, readOnly: true}),
    defineField({name: 'mainImage', title: 'Main image', type: 'image', group: 'media', options: {hotspot: true}}),
    defineField({name: 'thumbnail', title: 'Thumbnail image', type: 'image', group: 'media', options: {hotspot: true}}),
    defineField({name: 'images', title: 'Additional images', type: 'array', group: 'media', of: [defineArrayMember({type: 'webflowImage'})]}),
    defineField({name: 'featured', title: 'Featured', type: 'boolean', group: 'publishing'}),
    defineField({name: 'author', title: 'Written by', type: 'string', group: 'publishing'}),
    defineField({name: 'publishedAt', title: 'Publication date', type: 'datetime', group: 'publishing'}),
    defineField({name: 'category', title: 'Insight category', type: 'reference', group: 'publishing', to: [{type: 'insightCategory'}], options: {disableNew: true}, validation: (rule) => rule.required()}),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
    defineField({name: 'webflowId', type: 'string', hidden: true, readOnly: true}),
    defineField({name: 'webflowCreatedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowUpdatedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowPublishedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowArchived', type: 'boolean', hidden: true, readOnly: true}),
    defineField({name: 'webflowDraft', type: 'boolean', hidden: true, readOnly: true}),
    defineField({name: 'sourceFields', type: 'array', of: [defineArrayMember({type: 'sourceField'})], hidden: true, readOnly: true}),
  ],
  orderings: [{title: 'Publication date, newest first', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'mainImage'}},
});
