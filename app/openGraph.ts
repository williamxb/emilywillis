import type { Metadata } from 'next'
import type { SanityImageData } from './sanity/types'

/**
 * What a shared link to a page shows. The title and description are left out so that Next.js fills
 * in each page's own. A page that sets openGraph replaces the layout's, so it needs all of this.
 */
export function openGraph(siteName: string, image?: SanityImageData | null): Metadata['openGraph'] {
  return {
    url: './',
    siteName,
    locale: 'en_GB',
    type: 'website',
    images: image
      ? {
          url: `${image.url}?w=1200&h=630&fit=crop&fm=jpg&q=80`,
          width: 1200,
          height: 630,
          alt: image.alt ?? undefined,
        }
      : undefined,
  }
}
