import { defineArrayMember, defineField, type FileValue, type ImageRule } from 'sanity'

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

/** Uploads go to visitors exactly as they are, so point out ones that will be slow on a phone. */
const LARGE_VIDEO_MB = 10

const videoFileField = defineField({
  name: 'videoFile',
  title: 'Video',
  description: 'Upload an .mp4 file, ideally under 10 MB.',
  type: 'file',
  options: { accept: 'video/mp4' },
  hidden: ({ parent }) => kindOf(parent) !== 'video',
  validation: (rule) =>
    rule
      .custom(async (value: FileValue | undefined, { getClient }) => {
        const id = value?.asset?._ref
        if (!id) return true
        const bytes = await getClient({ apiVersion: '2026-02-01' }).fetch<number | null>(
          '*[_id == $id][0].size',
          { id },
        )
        const megabytes = (bytes ?? 0) / 1_000_000
        return megabytes <= LARGE_VIDEO_MB
          ? true
          : `This video is ${Math.round(megabytes)} MB, which is slow to load on phones. Try exporting a smaller one.`
      })
      .warning(),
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
  videoFileField,
  defineField({
    name: 'videoUrl',
    title: 'Or link to a video',
    description: 'A direct link to an .mp4 file. Only used when no video is uploaded above.',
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
