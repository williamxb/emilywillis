'use client'

import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import { Zoom } from 'yet-another-react-lightbox/plugins'
import 'yet-another-react-lightbox/styles.css'
import { SanityImage } from './sanityImage'
import type { SanityImageData } from '../sanity/types'

interface LightboxImageProps {
  image: SanityImageData
  sizes: string
  className?: string
  /** Match the height of the neighbouring images. */
  fillHeight?: boolean
}

export function LightboxImage({ image, sizes, className, fillHeight }: LightboxImageProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className={`block w-full cursor-zoom-in ${fillHeight ? 'h-full' : ''}`}
        aria-label={`Enlarge image: ${image.alt ?? ''}`}
        onClick={() => setOpen(true)}
      >
        <SanityImage image={image} sizes={sizes} className={className} />
      </button>

      <Lightbox
        carousel={{ finite: true }}
        open={open}
        close={() => setOpen(false)}
        plugins={[Zoom]}
        slides={[{ src: image.url, width: image.width, height: image.height }]}
        render={{
          slide: ({ rect }) => {
            const scale = Math.min(rect.width / image.width, rect.height / image.height)
            return (
              <div
                className="relative"
                style={{ width: image.width * scale, height: image.height * scale }}
              >
                <SanityImage
                  image={image}
                  fill
                  loading="eager"
                  draggable={false}
                  sizes="100vw"
                  quality={90}
                  className="object-contain"
                />
              </div>
            )
          },
          buttonPrev: () => null,
          buttonNext: () => null,
        }}
      />
    </>
  )
}
