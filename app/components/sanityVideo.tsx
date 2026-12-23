import Video from 'next-video'
import type { Asset } from 'next-video/dist/assets.js'
import type { VideoData } from '../sanity/types'

export function SanityVideo({ video, className }: { video: VideoData; className?: string }) {
  if (!video.videoUrl) return null
  return (
    <Video
      className={className}
      src={toAsset(video.videoUrl)}
      // Browsers only allow a video to start by itself when it is muted.
      autoPlay={Boolean(video.autoplay)}
      muted={Boolean(video.autoplay)}
      loop={Boolean(video.loop)}
      controls={Boolean(video.controls)}
      playsInline
    />
  )
}

/** Given a plain address, next-video looks for processing details the site doesn't have, so say it's ready. */
function toAsset(url: string): Asset {
  return {
    status: 'ready',
    originalFilePath: url,
    provider: 'vercel-blob',
    providerMetadata: { 'vercel-blob': { url } },
    sources: [{ src: url, type: 'video/mp4' }],
    createdAt: 0,
    updatedAt: 0,
  }
}
