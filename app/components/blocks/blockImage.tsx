import { LightboxImage } from '../lightboxImage'
import { SanityImage } from '../sanityImage'
import type { SanityImageData } from '../../sanity/types'

interface BlockImageProps {
  image: SanityImageData
  sizes: string
  lightbox: boolean | null
  className?: string
  fillHeight?: boolean
}

export function BlockImage({
  image,
  sizes,
  lightbox,
  className = '',
  fillHeight,
}: BlockImageProps) {
  const classes = `rounded-3xl w-full ${fillHeight ? 'h-full' : 'h-auto'} ${className}`
  return lightbox ? (
    <LightboxImage image={image} sizes={sizes} className={classes} fillHeight={fillHeight} />
  ) : (
    <SanityImage image={image} sizes={sizes} className={classes} />
  )
}
