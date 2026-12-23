import './global.css'
import { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { stegaClean } from 'next-sanity'
import { VisualEditing } from 'next-sanity/visual-editing'
import { Navbar } from './components/nav'
import { Footer } from './components/footer'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { baseUrl } from './sitemap'
import { Preview } from './components/preview'
import ScrollToTop from './components/scrollToTop'
import { getSiteSettings } from './sanity/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { siteTitle, tagline } = stegaClean(await getSiteSettings())
  const title = tagline ? `${siteTitle} | ${tagline}` : siteTitle

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: title,
      template: `%s | ${siteTitle}`,
    },
    openGraph: {
      title,
      url: baseUrl,
      siteName: siteTitle,
      locale: 'en_GB',
      type: 'website',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default async function RootLayout({ children, }: { children: React.ReactNode }) {
  const { isEnabled: isPreview } = await draftMode()

  return (
    <html lang="en" className={'text-brand-raisin bg-brand-off-white'}>
      <ScrollToTop />
      <body className="subpixel-antialiased">
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        {isPreview && (
          <>
            <Preview />
            <VisualEditing />
          </>
        )}
      </body>
    </html>
  )
}
