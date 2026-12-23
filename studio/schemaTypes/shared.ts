import { defineArrayMember, defineField, type ImageRule } from 'sanity'

const altField = defineField({
  name: 'alt',
  title: 'Image description',
  description: 'Says what the image shows, for people using screen readers.',
  type: 'string',
  validation: (rule) =>
    rule.required().warning('Add a description so everyone can follow the work.'),
})

const warnWithoutFile = (rule: ImageRule) =>
  rule
    .custom((image) =>
      image && 'alt' in image && !image.asset
        ? 'This has a description but no image, so it will not appear on the site.'
        : true,
    )
    .warning()

type MediaParent = { mediaType?: string; itemType?: string } | undefined

const kindOf = (parent: MediaParent) => parent?.mediaType ?? parent?.itemType

export const imageField = (name: string, options: { title?: string; description?: string } = {}) =>
  defineField({
    name,
    type: 'image',
    ...options,
    fields: [altField],
    validation: warnWithoutFile,
  })

export const imageMember = defineArrayMember({
  type: 'image',
  fields: [altField],
  validation: warnWithoutFile,
})

export const lightboxField = defineField({
  name: 'enableLightbox',
  title: 'Click to enlarge',
  type: 'boolean',
  initialValue: true,
})

/** An image or a video. The object that holds these chooses with `mediaType` or `itemType`. */
export const mediaFields = [
  defineField({
    name: 'image',
    type: 'image',
    fields: [altField],
    validation: warnWithoutFile,
    hidden: ({ parent }) => kindOf(parent) !== 'image',
  }),
  defineField({
    name: 'videoUrl',
    title: 'Video address',
    description: 'A direct link to an .mp4 file.',
    type: 'url',
    hidden: ({ parent }) => kindOf(parent) !== 'video',
  }),
  defineField({
    name: 'autoplay',
    title: 'Play automatically (without sound)',
    type: 'boolean',
    hidden: ({ parent }) => kindOf(parent) !== 'video',
  }),
  defineField({
    name: 'loop',
    type: 'boolean',
    hidden: ({ parent }) => kindOf(parent) !== 'video',
  }),
  defineField({
    name: 'controls',
    title: 'Show player controls',
    type: 'boolean',
    hidden: ({ parent }) => kindOf(parent) !== 'video',
  }),
]

export const richTextMember = defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Normal', value: 'normal' },
    { title: 'Heading', value: 'h2' },
    { title: 'Subheading', value: 'h3' },
  ],
})
