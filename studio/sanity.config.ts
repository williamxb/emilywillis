import { defineConfig } from 'sanity'
import { defineLocations, presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'
import { CogIcon } from '@sanity/icons/Cog'
import { ProjectsIcon } from '@sanity/icons/Projects'
import { UserIcon } from '@sanity/icons/User'
import { dataset, projectId } from './project'
import { schemaTypes } from './schemaTypes'

// There is exactly one of each of these, and its document id is the same as its type.
const singletons = new Set(['siteSettings', 'aboutPage'])

export default defineConfig({
  title: 'Emily Willis',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.documentTypeListItem('project').title('Projects').icon(ProjectsIcon),
            S.listItem()
              .title('About page')
              .icon(UserIcon)
              .child(S.document().schemaType('aboutPage').documentId('aboutPage')),
            S.listItem()
              .title('Site settings')
              .icon(CogIcon)
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
          ]),
    }),
    presentationTool({
      title: 'Preview',
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL || 'https://www.emilywillis.co.uk',
        previewMode: { enable: '/api/draft-mode/enable' },
      },
      resolve: {
        mainDocuments: [
          { route: '/about', type: 'aboutPage' },
          { route: '/:slug', filter: '_type == "project" && slug.current == $slug' },
        ],
        locations: {
          project: defineLocations({
            select: { title: 'title', slug: 'slug.current' },
            resolve: (doc) => ({
              locations: [
                ...(doc?.slug ? [{ title: doc.title || 'Untitled', href: `/${doc.slug}` }] : []),
                { title: 'Homepage', href: '/' },
              ],
            }),
          }),
          aboutPage: defineLocations({ locations: [{ title: 'About', href: '/about' }] }),
          siteSettings: defineLocations({
            message: 'Used on every page',
            locations: [{ title: 'Homepage', href: '/' }],
          }),
        },
      },
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.has(schemaType)),
  },
  document: {
    // Stop the single documents from being duplicated or deleted by accident.
    actions: (actions, { schemaType }) =>
      singletons.has(schemaType)
        ? actions.filter(({ action }) => action !== 'duplicate' && action !== 'delete')
        : actions,
  },
})
