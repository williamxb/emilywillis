import { defineArrayMember, defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'cvFile',
      title: 'CV',
      description: 'Upload a PDF here and every CV link on the site opens it.',
      type: 'file',
      options: { accept: 'application/pdf' },
    }),
    defineField({
      name: 'cvFallbackUrl',
      title: 'Old CV address',
      description: 'Used by the footer only, until a CV is uploaded above.',
      type: 'url',
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Homepage headline',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'heroSubheadline', title: 'Homepage subheading', type: 'string' }),
    defineField({
      name: 'links',
      title: 'Menu and footer links',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'label', type: 'string', validation: (rule) => rule.required() }),
            defineField({
              name: 'isCvLink',
              title: 'Opens the CV',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'href',
              title: 'Address',
              description: 'A web address, a page such as /about, or mailto: and an email address.',
              type: 'string',
              hidden: ({ parent }) => Boolean(parent?.isCvLink),
            }),
            defineField({
              name: 'newTab',
              title: 'Open in a new tab',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'showInNav',
              title: 'Show in the menu',
              type: 'boolean',
              initialValue: true,
            }),
            defineField({
              name: 'showInFooter',
              title: 'Show in the footer',
              type: 'boolean',
              initialValue: true,
            }),
          ],
          preview: { select: { title: 'label', subtitle: 'href' } },
        }),
      ],
    }),
    defineField({ name: 'siteTitle', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'tagline',
      description: 'Follows the site title in browser tabs and shared links.',
      type: 'string',
    }),
    defineField({
      name: 'metaDescription',
      title: 'Search description',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})
