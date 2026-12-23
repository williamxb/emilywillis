import { defineArrayMember, defineField, defineType } from 'sanity'
import { UserIcon } from '@sanity/icons/User'
import { imageField, richTextMember } from './shared'

export const aboutPage = defineType({
  name: 'aboutPage',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({ name: 'headline', type: 'string', validation: (rule) => rule.required() }),
    imageField('greetingGraphic'),
    imageField('portrait'),
    defineField({ name: 'bio', type: 'array', of: [richTextMember] }),
    defineField({
      name: 'experience',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'role', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'organization', title: 'Organisation', type: 'string' }),
            defineField({ name: 'period', title: 'Dates', type: 'string' }),
          ],
          preview: { select: { title: 'role', subtitle: 'organization' } },
        }),
      ],
    }),
    defineField({
      name: 'education',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'institution',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({ name: 'period', title: 'Dates', type: 'string' }),
            defineField({
              name: 'qualifications',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
            }),
          ],
          preview: { select: { title: 'institution', subtitle: 'period' } },
        }),
      ],
    }),
    defineField({
      name: 'awards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'organization', title: 'Organisation', type: 'string' }),
            defineField({ name: 'detail', type: 'string' }),
            defineField({ name: 'url', title: 'Link', type: 'url' }),
          ],
          preview: { select: { title: 'title', subtitle: 'organization' } },
        }),
      ],
    }),
    defineField({
      name: 'skills',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
})
