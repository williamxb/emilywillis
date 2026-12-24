import type { SiteLink, SiteSettings } from './types'

/** Emily's CV, as uploaded in Sanity. With no file there, CV links go nowhere. */
export function getCvUrl(settings: SiteSettings) {
  return settings.cvUrl ?? '#'
}

export function resolveHref(link: SiteLink, cvUrl: string) {
  return (link.isCvLink ? cvUrl : link.href) || '#'
}
