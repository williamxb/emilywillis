'use client'

import { useEffect, useRef, useState } from 'react'
import type { VideoData } from '../sanity/types'

/** How far below the screen a video starts downloading, so it's usually ready when it scrolls in. */
const LOAD_MARGIN = '300px'

interface SanityVideoProps {
  video: VideoData
  className?: string
  /** For a video at the top of the page, which shouldn't wait for the page's scripts. */
  eager?: boolean
  /** Fills a 16:9 frame, trimming equal amounts off the edges of a video in another shape. */
  widescreen?: boolean
}

export function SanityVideo({
  video,
  className = '',
  eager = false,
  widescreen = false,
}: SanityVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [isNear, setIsNear] = useState(eager)

  useEffect(() => {
    if (isNear || !ref.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setIsNear(true)
      },
      { rootMargin: LOAD_MARGIN },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [isNear])

  if (!video.videoUrl) return null
  const autoplay = Boolean(video.autoplay)
  // Without the crop, holds a 16:9 space until the browser knows the video's real shape.
  const shape = widescreen ? 'aspect-video object-cover' : 'aspect-[auto_16/9]'
  return (
    <video
      ref={ref}
      className={`block w-full h-auto ${shape} ${className}`}
      src={isNear ? video.videoUrl : undefined}
      preload={autoplay ? 'auto' : 'metadata'}
      // Browsers only allow a video to start by itself when it is muted.
      autoPlay={autoplay}
      muted={autoplay}
      loop={Boolean(video.loop)}
      controls={Boolean(video.controls)}
      playsInline
    />
  )
}
