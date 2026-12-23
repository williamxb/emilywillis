import { BlockImage } from './blockImage'
import type { SanityImageData } from '../../sanity/types'

interface MasonryGalleryProps {
  leadImage: SanityImageData | null
  images: SanityImageData[]
  lightbox: boolean | null
}

export function MasonryGallery({ leadImage, images, lightbox }: MasonryGalleryProps) {
  const half = Math.ceil(images.length / 2)
  const left = images.slice(0, half)
  const right = images.slice(half)
  // On phones, read across the two columns rather than down one and then the other.
  const interleaved = left.flatMap((image, index) =>
    right[index] ? [image, right[index]] : [image],
  )

  const renderImages = (list: SanityImageData[], sizes: string) =>
    list.map((image, index) => (
      <BlockImage key={`${image.url}-${index}`} image={image} sizes={sizes} lightbox={lightbox} />
    ))

  return (
    <>
      {leadImage && (
        <div className="mb-6 sm:mb-8">
          <BlockImage image={leadImage} sizes="92vw" lightbox={lightbox} />
        </div>
      )}
      <div className="md:hidden flex flex-col gap-6">{renderImages(interleaved, '92vw')}</div>
      <div className="hidden md:flex flex-row gap-12">
        <div className="w-1/2 flex flex-col gap-8">{renderImages(left, '46vw')}</div>
        <div className="w-1/2 flex flex-col gap-8">{renderImages(right, '46vw')}</div>
      </div>
    </>
  )
}
