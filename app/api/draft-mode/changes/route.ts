import { draftMode } from 'next/headers'
import { previewClient } from '../../../sanity/client'

// The browser reconnects by itself when the host ends the stream.
export const maxDuration = 300

/** Tells an open preview that something changed, without giving the browser the read token. */
export async function GET(request: Request) {
  if (!previewClient || !(await draftMode()).isEnabled) {
    return new Response('Preview is not turned on.', { status: 401 })
  }

  const events = previewClient.live.events({ includeDrafts: true })
  const encoder = new TextEncoder()
  let stop = () => {}

  const stream = new ReadableStream({
    start(controller) {
      let closed = false
      const subscription = events.subscribe({
        next: ({ type }) => {
          if (!closed && (type === 'message' || type === 'restart' || type === 'reconnect')) {
            controller.enqueue(encoder.encode('data: change\n\n'))
          }
        },
        error: (error) => {
          console.error(error)
          stop()
        },
      })
      stop = () => {
        if (closed) return
        closed = true
        subscription.unsubscribe()
        controller.close()
      }
      if (request.signal.aborted) stop()
      else request.signal.addEventListener('abort', stop)
    },
    cancel() {
      stop()
    },
  })

  return new Response(stream, {
    headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' },
  })
}
