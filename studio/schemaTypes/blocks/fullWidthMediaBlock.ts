import { defineField, defineType } from 'sanity'
import { ImageIcon } from '@sanity/icons/Image'
import { lightboxField, mediaFields, richTextMember } from '../shared'

export const fullWidthMediaBlock = defineType({
  name: 'fullWidthMediaBlock',
  title: 'Full-width image or video',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({ name: 'heading', type: 'string' }),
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
      validation: (rule) => rule.required(),
    }),
    ...mediaFields,
    defineField({ ...lightboxField, hidden: ({ parent }) => parent?.mediaType !== 'image' }),
    defineField({
      name: 'srOnlyTranscript',
      title: 'Text in the image',
      description:
        'Not shown on the page. Read out by screen readers when an image is mostly text.',
      type: 'array',
      of: [richTextMember],
    }),
  ],
  preview: {
    select: { heading: 'heading', alt: 'image.alt', media: 'image' },
    prepare: ({ heading, alt, media }) => ({
      title: heading || alt || 'Video',
      subtitle: 'Full width',
      media,
    }),
  },
})
