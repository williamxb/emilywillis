'use client'

import dynamic from 'next/dynamic'

// Loaded on demand, because a direct import would send this code to every visitor.
const Preview = dynamic(() => import('./preview').then((module) => module.Preview), { ssr: false })
const VisualEditing = dynamic(
  () => import('next-sanity/visual-editing').then((module) => module.VisualEditing),
  { ssr: false },
)

export function PreviewTools() {
  return (
    <>
      <Preview />
      <VisualEditing />
    </>
  )
}
