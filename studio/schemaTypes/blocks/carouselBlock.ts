import { defineField, defineType } from 'sanity'
import { ImagesIcon } from '@sanity/icons/Images'
import { imageMember } from '../shared'

export const carouselBlock = defineType({
  name: 'carouselBlock',
  title: 'Carousel',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({ name: 'heading', type: 'string' }),
    defineField({
      name: 'images',
      type: 'array',
      of: [imageMember],
      options: { layout: 'grid' },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'themeColor',
      title: 'Arrow and dot colour',
      description: 'Choose the dark colour for pale images.',
      type: 'string',
      options: {
        list: [
          { title: 'Off-white', value: 'var(--color-brand-off-white)' },
          { title: 'Dark', value: 'var(--color-brand-raisin)' },
          { title: 'Blue', value: 'var(--color-brand-blue)' },
        ],
      },
    }),
  ],
  preview: {
    select: { heading: 'heading', images: 'images', media: 'images.0' },
    prepare: ({ heading, images, media }) => ({
      title: heading || 'Carousel',
      subtitle: `Carousel, ${images?.length ?? 0} images`,
      media,
    }),
  },
})
