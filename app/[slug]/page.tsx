import type { Metadata } from 'next'
import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentBlocks } from '../components/blocks/contentBlocks'
import { Container } from '../components/container'
import { SanityImage } from '../components/sanityImage'
import { SanityVideo } from '../components/sanityVideo'
import { openGraph } from '../openGraph'
import { getProject, getProjectSlugs, getSiteSettings } from '../sanity/queries'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const [project, { siteTitle }] = stegaClean(
    await Promise.all([getProject(slug), getSiteSettings()]),
  )
  if (!project) notFound()
  return {
    title: project.title,
    description: project.seoDescription ?? project.overview,
    openGraph: openGraph(siteTitle, project.shareImage),
  }
}

export default async function Page({ params }: ProjectPageProps) {
  const project = await getProject((await params).slug)
  if (!project) notFound()

  const { heroMedia, award, credits, tools, tags } = project

  return (
    <>
      <Container className="mb-8 md:mb-12 !w-full !max-w-full">
        {heroMedia?.mediaType === 'video' ? (
          <SanityVideo
            video={heroMedia}
            eager
            widescreen
            className="3xl:rounded-3xl overflow-hidden shadow-xl 3xl:shadow-xl"
          />
        ) : (
          heroMedia?.image && (
            <SanityImage
              image={heroMedia.image}
              sizes="100vw"
              className="w-full h-auto 3xl:rounded-3xl"
              preload
            />
          )
        )}
      </Container>

      <Container className="my-8">
        <div className="prose max-w-none">
          <h1 className="uppercase">{project.title}</h1>
          <div className="md:flex flex-row gap-24">
            <div className="md:w-1/2 my-3 md:my-0">
              <p className="!mt-0">{project.overview}</p>
              {tags && <p className="italic">{tags.join(' - ')}</p>}
              {award?.image && (
                <>
                  <h2 className="uppercase">Awarded</h2>
                  <AwardImage url={award.url}>
                    <SanityImage
                      image={award.image}
                      sizes="320px"
                      className="rounded group-hover:opacity-70 bg-brand-off-white"
                      preload
                    />
                  </AwardImage>
                </>
              )}
            </div>

            <div className="md:w-1/2 mt-8 md:mt-0">
              {project.brief && (
                <>
                  <h2 className="uppercase !mt-0">Brief</h2>
                  <p>{project.brief}</p>
                </>
              )}
              {credits && (
                <>
                  <h2 className="uppercase">Team</h2>
                  <p>
                    {credits.map(({ _key, role, members }) => (
                      <span key={_key} className="block">
                        {role} - {members}
                      </span>
                    ))}
                  </p>
                </>
              )}
              {tools && (
                <p>
                  <b>TOOLS:</b> {tools.join(', ')}
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>

      <ContentBlocks blocks={project.contentBlocks ?? []} />
    </>
  )
}

function AwardImage({ url, children }: { url: string | null; children: React.ReactNode }) {
  if (!url) return <div className="max-w-80">{children}</div>
  return (
    <Link className="block max-w-80 group" target="_blank" href={url}>
      {children}
    </Link>
  )
}
