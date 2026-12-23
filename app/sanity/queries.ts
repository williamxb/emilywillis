import { fetchContent, fetchPublished } from './client'
import type { AboutPage, Project, ProjectCard, SiteSettings } from './types'

const IMAGE_FIELDS = `{
  _key,
  alt,
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "lqip": asset->metadata.lqip
}`

/** An image can be saved with a description but no file. Leave those out, so pages never get one. */
const image = (name: string) =>
  `"${name}": select(defined(${name}.asset) => ${name}${IMAGE_FIELDS})`
const images = `images[defined(asset)]${IMAGE_FIELDS}`

// The picture for shared links: the image at the top of the project page or, if that's a video, its homepage card.
const SHARE_IMAGE = `"shareImage": coalesce(
  select(heroMedia.mediaType == "image" && defined(heroMedia.image.asset) => heroMedia.image),
  select(defined(cardImagePrimary.asset) => cardImagePrimary)
)${IMAGE_FIELDS}`

// A video uploaded in the editor wins over a pasted link.
const VIDEO_URL = `"videoUrl": coalesce(videoFile.asset->url, videoUrl)`

export async function getSiteSettings() {
  const settings = await fetchContent<SiteSettings | null>(`
    *[_type == "siteSettings" && _id == "siteSettings"][0]{
      siteTitle, tagline, metaDescription, heroHeadline, heroSubheadline, cvFallbackUrl,
      "cvUrl": cvFile.asset->url,
      links[]{ _key, label, href, isCvLink, newTab, showInNav, showInFooter }
    }
  `)
  // Every page needs these, so fail the build or keep the last good page rather than show an empty one.
  if (!settings) throw new Error('The site settings are not published in Sanity.')
  return settings
}

export async function getAboutPage() {
  const about = await fetchContent<AboutPage | null>(`
    *[_type == "aboutPage" && _id == "aboutPage"][0]{
      headline, bio, awards, education, experience, skills,
      ${image('greetingGraphic')},
      ${image('portrait')}
    }
  `)
  if (!about) throw new Error('The About page is not published in Sanity.')
  return about
}

export function getProjectCards() {
  // Projects from before the switch existed have no value for it, and stay on the homepage.
  return fetchContent<ProjectCard[]>(`
    *[_type == "project" && defined(slug.current) && showOnHomepage != false] | order(order asc, title asc){
      title, "slug": slug.current, cardSubtitle, tags, priority,
      ${SHARE_IMAGE},
      ${image('cardImagePrimary')},
      ${image('cardImageHover')}
    }
  `)
}

export function getProjectSlugs() {
  return fetchPublished<string[]>(
    `*[_type == "project" && defined(slug.current)] | order(order asc, title asc).slug.current`,
  )
}

export function getProject(slug: string) {
  return fetchContent<Project | null>(
    `*[_type == "project" && slug.current == $slug][0]{
      title, overview, brief, tags, tools, credits, seoDescription,
      ${SHARE_IMAGE},
      award{ url, ${image('image')} },
      heroMedia{ ..., ${VIDEO_URL}, ${image('image')} },
      contentBlocks[]{
        ...,
        _type == "bentoGridBlock" => { items[]{ ..., ${VIDEO_URL}, ${image('image')} } },
        _type == "fullWidthMediaBlock" => { ${VIDEO_URL}, ${image('image')} },
        _type == "carouselBlock" => { ${images} },
        _type == "masonryGalleryBlock" => { ${image('leadImage')}, ${images} }
      }
    }`,
    { slug },
  )
}
