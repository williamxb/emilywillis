import { defineField, defineType } from 'sanity'
import { ImagesIcon } from '@sanity/icons/Images'
import { imageField, imageMember, lightboxField } from '../shared'

export const masonryGalleryBlock = defineType({
  name: 'masonryGalleryBlock',
  title: 'Two-column gallery',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({ name: 'heading', type: 'string' }),
    imageField('leadImage', { description: 'Optional. Shown full width above the columns.' }),
    defineField({
      name: 'images',
      description: 'The first half fills the left column and the second half fills the right.',
      type: 'array',
      of: [imageMember],
      options: { layout: 'grid' },
      validation: (rule) => rule.required().min(1),
    }),
    lightboxField,
  ],
  preview: {
    select: { heading: 'heading', images: 'images', media: 'leadImage' },
    prepare: ({ heading, images, media }) => ({
      title: heading || 'Gallery',
      subtitle: `Two-column gallery, ${images?.length ?? 0} images`,
      media,
    }),
  },
})
