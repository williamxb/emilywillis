import { defineArrayMember, defineField, defineType } from 'sanity'
import { ProjectsIcon } from '@sanity/icons/Projects'
import { imageField, mediaFields } from './shared'

// Pages the site already has at these addresses.
const reservedSlugs = ['about']

export const project = defineType({
  name: 'project',
  type: 'document',
  icon: ProjectsIcon,
  groups: [
    { name: 'details', default: true },
    { name: 'page', title: 'Page content' },
    { name: 'card', title: 'Homepage card' },
    { name: 'search', title: 'Search and sharing' },
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      description: 'The last part of the page address. Changing it breaks existing links.',
      type: 'slug',
      group: 'details',
      options: { source: 'title' },
      validation: (rule) =>
        rule
          .required()
          .custom((slug) =>
            slug?.current && reservedSlugs.includes(slug.current)
              ? 'The site already has a page at this address.'
              : true,
          ),
    }),
    defineField({ name: 'overview', type: 'text', rows: 3, group: 'details' }),
    defineField({ name: 'brief', type: 'text', rows: 3, group: 'details' }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
      group: 'details',
    }),
    defineField({
      name: 'tools',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
      group: 'details',
    }),
    defineField({
      name: 'credits',
      title: 'Team',
      type: 'array',
      group: 'details',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'role', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'members', type: 'string', validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'role', subtitle: 'members' } },
        }),
      ],
    }),
    defineField({
      name: 'award',
      type: 'object',
      group: 'details',
      fields: [imageField('image'), defineField({ name: 'url', title: 'Link', type: 'url' })],
    }),
    defineField({
      name: 'heroMedia',
      title: 'Top image or video',
      type: 'object',
      group: 'page',
      fields: [
        defineField({
          name: 'mediaType',
          title: 'Kind',
          type: 'string',
          initialValue: 'image',
          options: {
            list: [
              { title: 'Image', value: 'image' },
              { title: 'Video', value: 'video' },
            ],
            layout: 'radio',
            direction: 'horizontal',
          },
        }),
        ...mediaFields,
      ],
    }),
    defineField({
      name: 'contentBlocks',
      title: 'Sections',
      type: 'array',
      group: 'page',
      of: [
        defineArrayMember({ type: 'bentoGridBlock' }),
        defineArrayMember({ type: 'fullWidthMediaBlock' }),
        defineArrayMember({ type: 'carouselBlock' }),
        defineArrayMember({ type: 'masonryGalleryBlock' }),
      ],
    }),
    defineField({
      name: 'showOnHomepage',
      title: 'Show on homepage',
      description: 'Turn off to hide the card. The project page stays online at its own address.',
      type: 'boolean',
      initialValue: true,
      group: 'card',
    }),
    defineField({ name: 'cardSubtitle', title: 'Subtitle', type: 'string', group: 'card' }),
    {
      ...imageField('cardImagePrimary', { title: 'Image' }),
      group: 'card',
    },
    {
      ...imageField('cardImageHover', {
        title: 'Hover image',
        description: 'Use the same shape as the main image.',
      }),
      group: 'card',
    },
    defineField({
      name: 'order',
      title: 'Position on the homepage',
      description: 'Lower numbers come first.',
      type: 'number',
      group: 'card',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'priority',
      title: 'Load images first',
      description: 'Turn on for the projects at the top of the homepage only.',
      type: 'boolean',
      initialValue: false,
      group: 'card',
    }),
    defineField({
      name: 'seoDescription',
      title: 'Search description',
      description: 'Shown under the page title in search results.',
      type: 'text',
      rows: 3,
      group: 'search',
    }),
  ],
  orderings: [
    {
      name: 'homepage',
      title: 'Homepage order',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: { select: { title: 'title', subtitle: 'cardSubtitle', media: 'cardImagePrimary' } },
})
