'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useIsPresentationTool } from 'next-sanity/hooks'

/** Keeps a preview up to date while Emily types, and offers a way out when it's open in its own tab. */
export function Preview() {
  const router = useRouter()
  const isInsideEditor = useIsPresentationTool()

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const source = new EventSource('/api/draft-mode/changes')
    source.onmessage = () => {
      clearTimeout(timer)
      timer = setTimeout(() => router.refresh(), 200)
    }
    return () => {
      clearTimeout(timer)
      source.close()
    }
  }, [router])

  if (isInsideEditor !== false) return null
  return (
    // A form rather than a link, so Next.js never prefetches it and ends the preview early.
    <form action="/api/draft-mode/disable" className="fixed bottom-4 left-4 z-50">
      <button className="cursor-pointer rounded-full bg-brand-raisin px-6 py-3 text-brand-off-white">
        Exit preview
      </button>
    </form>
  )
}
