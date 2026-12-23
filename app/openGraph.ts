import { Metadata } from 'next'
import { baseUrl } from './sitemap'

// A page that sets its own openGraph replaces the layout's, so spread this to keep the site-wide fields.
export const siteOpenGraph: Metadata['openGraph'] = {
  title: 'Emily Willis | Designing for Positive Change',
  url: baseUrl,
  siteName: 'Emily Willis',
  locale: 'en_GB',
  type: 'website',
}
