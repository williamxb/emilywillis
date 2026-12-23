import Link from 'next/link'
import { SanityImage } from './sanityImage'
import type { ProjectCard } from '../sanity/types'

const sizes = '(max-width: 639px) 92vw, 46vw'

export default function HomeLink({ project }: { project: ProjectCard }) {
  const { slug, title, cardSubtitle, tags, priority, cardImagePrimary, cardImageHover } = project

  // The title sits right below, so the images are decorative inside this link.
  return (
    <article>
      <Link className="block group relative" href={`/${slug}`}>
        {cardImagePrimary && (
          <SanityImage
            image={{ ...cardImagePrimary, alt: '' }}
            className="mb-8 w-full h-auto transition-opacity rounded-3xl"
            preload={Boolean(priority)}
            {...(cardImagePrimary.lqip
              ? { placeholder: 'blur' as const, blurDataURL: cardImagePrimary.lqip }
              : {})}
            sizes={sizes}
            quality={90}
          />
        )}
        {cardImageHover && (
          <SanityImage
            image={{ ...cardImageHover, alt: '' }}
            className="absolute top-0 left-0 w-full h-auto opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-active:opacity-100 rounded-3xl"
            sizes={sizes}
            quality={90}
          />
        )}

        <div className="ms-4">
          <h1 className="text-2xl md:text-4xl tracking-wider font-black uppercase mb-2 ">
            {title}
          </h1>
          <h2 className="font-light mb-2 tracking-wider text-pretty">{cardSubtitle}</h2>
          <p className="text-sm sm:text-md italic font-light tracking-wider">{tags?.join(' - ')}</p>
        </div>
      </Link>
    </article>
  )
}
