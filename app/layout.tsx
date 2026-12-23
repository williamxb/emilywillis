import './global.css'
import { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { stegaClean } from 'next-sanity'
import { Navbar } from './components/nav'
import { Footer } from './components/footer'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { baseUrl } from './sitemap'
import { PreviewTools } from './components/previewTools'
import ScrollToTop from './components/scrollToTop'
import { poppins } from './fonts/poppins'
import { openGraph } from './openGraph'
import { getProjectCards, getSiteSettings } from './sanity/queries'

export async function generateMetadata(): Promise<Metadata> {
  const [{ siteTitle, tagline }, projects] = stegaClean(
    await Promise.all([getSiteSettings(), getProjectCards()]),
  )
  const title = tagline ? `${siteTitle} | ${tagline}` : siteTitle

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: title,
      template: `%s | ${siteTitle}`,
    },
    openGraph: openGraph(siteTitle, projects[0]?.shareImage),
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
    <html lang="en" className={`${poppins.variable} text-brand-raisin bg-brand-off-white`}>
      <ScrollToTop />
      <body className="subpixel-antialiased">
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        {isPreview && <PreviewTools />}
      </body>
    </html>
  )
}
