import type { Metadata } from 'next'
import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { Container } from '../components/container'
import { RichText } from '../components/richText'
import { SanityImage } from '../components/sanityImage'
import { getCvUrl } from '../sanity/cv'
import { getAboutPage, getSiteSettings } from '../sanity/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { headline } = stegaClean(await getAboutPage())
  return { title: 'About Me', description: headline }
}

export default async function Page() {
  const [about, settings] = await Promise.all([getAboutPage(), getSiteSettings()])

  return (
    <>
      <Container className="mb-12">
        <div className="md:flex flex-row gap-24 justify-between">
          <div className="md:w-2/5 my-3 md:my-0 md:pt-12">
            {about.greetingGraphic && (
              <SanityImage image={about.greetingGraphic} className="w-40 mb-4 ms-4 md:ms-6" />
            )}
            <h1 className="uppercase text-3xl sm:text-5xl font-extrabold mb-12 ms-4 md:ms-6">
              {about.headline}
            </h1>
            <div className="prose">
              <RichText value={about.bio} />
            </div>
          </div>

          <div className="md:w-2/5 content-center">
            <div className="relative md:mb-8">
              {about.portrait && (
                <SanityImage
                  image={about.portrait}
                  sizes="(max-width: 767px) 92vw, 37vw"
                  className="relative w-full h-auto overflow-hidden object-cover object-top"
                  preload
                />
              )}
              <div className="absolute bottom-12 md:bottom-0 right-12 md:right-6 xl:right-0 translate-x-1/3 translate-y-1/3">
                <Link
                  className="bg-brand-blue p-18 rounded-full inline-block relative font-semibold"
                  href={getCvUrl(settings)}
                  target="_blank"
                >
                  <span className="text-brand-off-white text-xl text-center font-bold w-fit absolute -translate-x-1/2 -translate-y-[40%] leading-4.5">
                    Download
                    <br />
                    CV
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-8 mb-16 md:mb-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <SectionHeading>Awards</SectionHeading>
            {about.awards?.map((award) => (
              <div key={award._key} className="prose">
                <p>
                  <b>{award.title}</b>
                  {award.organization && ` - ${award.organization}`}
                  <br />
                  {award.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="md:col-start-1 md:row-start-2">
            <SectionHeading>Education</SectionHeading>
            {about.education?.map((school) => (
              <div key={school._key} className="prose">
                <p>
                  <b>{school.institution}</b> {school.period}
                  {school.qualifications?.map((qualification) => (
                    <span key={qualification} className="block">
                      {qualification}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <div className="md:row-span-2 md:col-start-2 md:row-start-1">
            <SectionHeading>Experience</SectionHeading>
            {about.experience?.map((job) => (
              <div key={job._key} className="prose">
                <p>
                  <b>{job.role}</b>
                  <br />
                  {[job.organization, job.period].filter(Boolean).join(' - ')}
                </p>
              </div>
            ))}
          </div>

          <div className="md:col-span-2 md:row-start-3">
            <SectionHeading className="mb-8">Skills</SectionHeading>
            <ul className="grid grid-flow-row grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-7 gap-8">
              {about.skills?.map((skill) => (
                <li key={skill} className="border p-5 text-center rounded-full">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </>
  )
}

function SectionHeading({
  children,
  className = 'mb-2',
}: {
  children: string
  className?: string
}) {
  return (
    <div className={`flex flex-row items-center ms-4 md:ms-6 ${className}`}>
      <h2 className="uppercase text-4xl font-extrabold pr-6">{children}</h2>
      <div className="w-full">
        <hr className="border-t-2 border-brand-raisin" />
      </div>
    </div>
  )
}
