import { defineEnableDraftMode } from 'next-sanity/draft-mode'
import { previewClient } from '../../../sanity/client'

// Checks the one-time secret the editor sends before it shows any unpublished content.
const handler = previewClient && defineEnableDraftMode({ client: previewClient })

export function GET(request: Request) {
  if (!handler) {
    return new Response('Previews need SANITY_API_READ_TOKEN to be set on the server.', {
      status: 503,
    })
  }
  return handler.GET(request)
}
