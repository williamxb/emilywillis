import type { Metadata } from 'next'
import { stegaClean } from 'next-sanity'
import { Container } from './components/container'
import HomeLink from './components/homeLink'
import { openGraph } from './openGraph'
import { getProjectCards, getSiteSettings } from './sanity/queries'

export async function generateMetadata(): Promise<Metadata> {
  const [{ siteTitle, metaDescription }, projects] = stegaClean(
    await Promise.all([getSiteSettings(), getProjectCards()]),
  )
  return {
    description: metaDescription,
    // Vercel refreshes this page under the path /index, so its address has to be spelled out.
    openGraph: openGraph(siteTitle, projects[0]?.shareImage, '/'),
  }
}

export default async function Page() {
  const [settings, projects] = await Promise.all([getSiteSettings(), getProjectCards()])

  return (
    <>
      <section className="pt-10 pb-32 text-center w-full">
        <h1 className="uppercase whitespace-pre-line text-3xl sm:text-5xl md:text-6xl 3xl:text-[5rem]/25 font-extrabold">
          <Headline text={settings.heroHeadline} />
        </h1>
        <p className="sm:text-xl lowercase">{settings.heroSubheadline}</p>
      </section>

      <Container className="mb-16 md:mb-0">
        <div className="grid sm:grid-cols-2 gap-12">
          {projects.map((project) => (
            <HomeLink key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </>
  )
}

/** The typeface leaves a gap between the P and A of "Impact", so pull those two letters together. */
function Headline({ text }: { text: string }) {
  return text.split(/(?<=\bim)(pa)(?=ct\b)/i).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="tracking-[-0.075em]">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
