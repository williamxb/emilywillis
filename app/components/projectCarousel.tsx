'use client'

import type { CSSProperties } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, A11y } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/a11y'

import { SanityImage } from './sanityImage'
import type { SanityImageData } from '../sanity/types'

interface ProjectCarouselProps {
  images: SanityImageData[]
  themeColor?: string | null
}

export function ProjectCarousel({ images, themeColor }: ProjectCarouselProps) {
  const themeStyle = themeColor
    ? ({
        '--swiper-theme-color': themeColor,
        '--swiper-navigation-color': themeColor,
        '--swiper-pagination-color': themeColor,
      } as CSSProperties)
    : undefined

  return (
    <div className="rounded-3xl overflow-hidden" style={themeStyle}>
      <Swiper
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
      >
        {images.map((image, index) => (
          <SwiperSlide key={`${image.url}-${index}`}>
            <SanityImage image={image} sizes="92vw" className="rounded-3xl w-full h-auto" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
