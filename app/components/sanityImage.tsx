'use client'

import Image, { type ImageLoaderProps, type ImageProps } from 'next/image'
import type { SanityImageData } from '../sanity/types'

// Sanity's image CDN resizes and converts, so the large originals never reach the browser.
function sanityLoader({ src, width, quality }: ImageLoaderProps) {
  return `${src}?w=${width}&q=${quality ?? 75}&fit=max&auto=format`
}

type SanityImageProps = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height' | 'loader'> & {
  image: SanityImageData
}

export function SanityImage({ image, fill, ...props }: SanityImageProps) {
  const isSvg = image.url.endsWith('.svg')
  return (
    <Image
      {...props}
      src={image.url}
      alt={image.alt ?? ''}
      {...(fill ? { fill } : { width: image.width, height: image.height })}
      {...(isSvg ? { unoptimized: true } : { loader: sanityLoader })}
    />
  )
}
