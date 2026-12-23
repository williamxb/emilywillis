import type { SiteLink, SiteSettings } from './types'

/**
 * Emily's current CV, once one is uploaded in Sanity. Until then the menu link and the About page
 * button go nowhere, and only the footer opens the old PDF.
 */
export function getCvUrl(settings: SiteSettings) {
  return settings.cvUrl ?? '#'
}

export function resolveHref(link: SiteLink, cvUrl: string) {
  return (link.isCvLink ? cvUrl : link.href) || '#'
}
