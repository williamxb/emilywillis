import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { CONTENT_TAG } from '../../sanity/client'

/** Called by a Sanity webhook whenever something is published, changed or unpublished. */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return new Response('Updates need SANITY_REVALIDATE_SECRET to be set on the server.', {
      status: 503,
    })
  }

  const { isValidSignature } = await parseBody(request, secret)
  if (!isValidSignature) return new Response('Invalid signature.', { status: 401 })

  // Expire at once, so the next visitor waits for the new content instead of getting the old page.
  revalidateTag(CONTENT_TAG, { expire: 0 })
  return Response.json({ revalidated: true })
}
