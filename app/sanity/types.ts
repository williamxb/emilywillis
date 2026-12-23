import type { PortableTextBlock } from '@portabletext/react'

export interface SanityImageData {
  url: string
  width: number
  height: number
  alt: string | null
  lqip: string | null
}

export interface VideoData {
  videoUrl: string | null
  autoplay: boolean | null
  loop: boolean | null
  controls: boolean | null
}

interface MediaData extends VideoData {
  image: SanityImageData | null
}

export interface HeroMedia extends MediaData {
  mediaType: 'image' | 'video' | null
}

export interface BentoItem extends MediaData {
  _key: string
  itemType: 'image' | 'video' | 'richText'
  richText: PortableTextBlock[] | null
  colSpan: number | null
  mobileColSpan: number | null
  enableLightbox: boolean | null
  objectFit: 'contain' | 'cover' | null
  objectPosition: 'center' | 'left' | 'right' | 'top' | 'bottom' | null
  background: 'white' | null
}

interface BlockBase {
  _key: string
  heading: string | null
}

export type ContentBlock =
  | (BlockBase & { _type: 'bentoGridBlock'; items: BentoItem[] | null })
  | (BlockBase &
      HeroMedia & {
        _type: 'fullWidthMediaBlock'
        enableLightbox: boolean | null
        srOnlyTranscript: PortableTextBlock[] | null
      })
  | (BlockBase & {
      _type: 'carouselBlock'
      images: SanityImageData[] | null
      themeColor: string | null
    })
  | (BlockBase & {
      _type: 'masonryGalleryBlock'
      leadImage: SanityImageData | null
      images: SanityImageData[] | null
      enableLightbox: boolean | null
    })

export interface ProjectCard {
  title: string
  slug: string
  cardSubtitle: string | null
  tags: string[] | null
  priority: boolean | null
  cardImagePrimary: SanityImageData | null
  cardImageHover: SanityImageData | null
  shareImage: SanityImageData | null
}

export interface Project {
  title: string
  overview: string | null
  brief: string | null
  tags: string[] | null
  tools: string[] | null
  credits: { _key: string; role: string; members: string }[] | null
  award: { url: string | null; image: SanityImageData | null } | null
  heroMedia: HeroMedia | null
  contentBlocks: ContentBlock[] | null
  seoDescription: string | null
  shareImage: SanityImageData | null
}

export interface SiteLink {
  _key: string
  label: string
  href: string | null
  isCvLink: boolean | null
  newTab: boolean | null
  showInNav: boolean | null
  showInFooter: boolean | null
}

export interface SiteSettings {
  siteTitle: string
  tagline: string | null
  metaDescription: string | null
  heroHeadline: string
  heroSubheadline: string | null
  links: SiteLink[] | null
  cvUrl: string | null
  cvFallbackUrl: string | null
}

export interface AboutPage {
  headline: string
  greetingGraphic: SanityImageData | null
  portrait: SanityImageData | null
  bio: PortableTextBlock[] | null
  awards:
    | {
        _key: string
        title: string
        organization: string | null
        detail: string | null
        url: string | null
      }[]
    | null
  education:
    | {
        _key: string
        institution: string
        period: string | null
        qualifications: string[] | null
      }[]
    | null
  experience:
    { _key: string; role: string; organization: string | null; period: string | null }[] | null
  skills: string[] | null
}
