import { defineArrayMember, defineField, defineType } from 'sanity'
import { ThLargeIcon } from '@sanity/icons/ThLarge'
import { lightboxField, mediaFields, richTextMember } from '../shared'

const columns = [1, 2, 3, 4, 5, 6]

export const bentoGridBlock = defineType({
  name: 'bentoGridBlock',
  title: 'Grid',
  type: 'object',
  icon: ThLargeIcon,
  fields: [
    defineField({ name: 'heading', type: 'string' }),
    defineField({
      name: 'items',
      type: 'array',
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'itemType',
              title: 'Kind',
              type: 'string',
              initialValue: 'image',
              options: {
                list: [
                  { title: 'Image', value: 'image' },
                  { title: 'Video', value: 'video' },
                  { title: 'Text', value: 'richText' },
                ],
                layout: 'radio',
                direction: 'horizontal',
              },
              validation: (rule) => rule.required(),
            }),
            ...mediaFields,
            defineField({
              name: 'richText',
              title: 'Text',
              type: 'array',
              of: [richTextMember],
              hidden: ({ parent }) => parent?.itemType !== 'richText',
            }),
            defineField({
              name: 'colSpan',
              title: 'Width',
              description: 'Out of 6 columns: 6 is full width, 3 is half, 2 is a third.',
              type: 'number',
              initialValue: 3,
              options: { list: columns },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'mobileColSpan',
              title: 'Width on phones',
              description: 'Leave empty for full width.',
              type: 'number',
              options: { list: columns },
            }),
            defineField({
              ...lightboxField,
              hidden: ({ parent }) => parent?.itemType !== 'image',
            }),
            defineField({
              name: 'objectFit',
              title: 'Fit',
              description: 'Fill crops the image to match the height of its neighbours.',
              type: 'string',
              options: {
                list: [
                  { title: 'Show the whole image', value: 'contain' },
                  { title: 'Fill the space', value: 'cover' },
                ],
              },
              hidden: ({ parent }) => parent?.itemType !== 'image',
            }),
            defineField({
              name: 'objectPosition',
              title: 'Keep in view when cropped',
              type: 'string',
              options: { list: ['center', 'left', 'right', 'top', 'bottom'] },
              hidden: ({ parent }) => parent?.objectFit !== 'cover',
            }),
            defineField({
              name: 'background',
              description: 'For images with a transparent background.',
              type: 'string',
              options: { list: [{ title: 'White', value: 'white' }] },
              hidden: ({ parent }) => parent?.itemType !== 'image',
            }),
          ],
          preview: {
            select: { kind: 'itemType', alt: 'image.alt', media: 'image', text: 'richText' },
            prepare: ({ kind, alt, media, text }) => ({
              title:
                kind === 'video' ? 'Video' : kind === 'richText' ? firstLine(text) : alt || 'Image',
              media,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { heading: 'heading', items: 'items' },
    prepare: ({ heading, items }) => ({
      title: heading || 'Grid',
      subtitle: `Grid, ${items?.length ?? 0} items`,
    }),
  },
})

function firstLine(text?: { children?: { text?: string }[] }[]) {
  return text?.[0]?.children?.map((child) => child.text).join('') || 'Text'
}
