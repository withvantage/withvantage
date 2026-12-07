import {defineArrayMember, defineField, defineType} from 'sanity';
import {TagIcon} from '@sanity/icons/Tag';

export const insightCategory = defineType({
  name: 'insightCategory', title: 'Insight category', type: 'document',
  icon: TagIcon,
  groups: [
    {name: 'content', title: 'Category details', default: true},
    {name: 'seo', title: 'SEO & social sharing'},
  ],
  fields: [
    defineField({name: 'title', title: 'Category name', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', group: 'content', options: {source: 'title'}, validation: (rule) => rule.required()}),
    defineField({name: 'seo', title: 'SEO metadata and social image', type: 'seo', group: 'seo'}),
    defineField({name: 'webflowId', type: 'string', hidden: true, readOnly: true}),
    defineField({name: 'webflowCreatedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowUpdatedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowPublishedAt', type: 'datetime', hidden: true, readOnly: true}),
    defineField({name: 'webflowArchived', type: 'boolean', hidden: true, readOnly: true}),
    defineField({name: 'webflowDraft', type: 'boolean', hidden: true, readOnly: true}),
    defineField({name: 'sourceFields', type: 'array', of: [defineArrayMember({type: 'sourceField'})], hidden: true, readOnly: true}),
  ],
  preview: {select: {title: 'title', subtitle: 'slug.current'}},
});
