import { createClient, type QueryParams } from 'next-sanity'
import { resolvePerspectiveFromCookies } from 'next-sanity/live'
import { cookies, draftMode } from 'next/headers'

/** Published edits appear on the site within about this many seconds. */
const REVALIDATE_SECONDS = 60

/** Text settings the code compares or puts in CSS, so they can't carry hidden click-to-edit markers. */
const settingFields = new Set(['objectFit', 'objectPosition', 'background', 'themeColor'])

const client = createClient({
  // Public identifiers, not secrets. The editor uses the same values in studio/project.ts.
  projectId: '062qsy0w',
  dataset: 'production',
  apiVersion: '2026-02-01',
  perspective: 'published',
  useCdn: true,
})

/**
 * Reads unpublished edits, for previews only. The token stays on the server. Undefined when the
 * token isn't set, in which case the site works as normal and previews are unavailable.
 */
export const previewClient = process.env.SANITY_API_READ_TOKEN
  ? client.withConfig({
      token: process.env.SANITY_API_READ_TOKEN,
      useCdn: false,
      stega: {
        enabled: true,
        studioUrl: 'https://emilywillis.sanity.studio',
        filter: (props) =>
          !settingFields.has(String(props.sourcePath.at(-1))) && props.filterDefault(props),
      },
    })
  : undefined

/** Always the published content, for code that runs outside a page request. */
export function fetchPublished<T>(query: string, params: QueryParams = {}) {
  return client.fetch<T>(query, params, { next: { revalidate: REVALIDATE_SECONDS } })
}

/** The published content, or the unpublished edits when the page is open in the editor's preview. */
export async function fetchContent<T>(query: string, params: QueryParams = {}) {
  if (!previewClient || !(await draftMode()).isEnabled) return fetchPublished<T>(query, params)

  const perspective = await resolvePerspectiveFromCookies({ cookies: await cookies() })
  return previewClient.fetch<T>(query, params, { perspective, cache: 'no-store' })
}
