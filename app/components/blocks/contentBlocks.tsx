import { Container } from '../container'
import { ProjectCarousel } from '../projectCarousel'
import { RichText } from '../richText'
import { SanityVideo } from '../sanityVideo'
import { BentoGrid } from './bentoGrid'
import { BlockImage } from './blockImage'
import { MasonryGallery } from './masonryGallery'
import type { ContentBlock } from '../../sanity/types'

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return blocks.map((block) => {
    const isGrid = block._type === 'bentoGridBlock' || block._type === 'masonryGalleryBlock'
    return (
      <Container key={block._key} className={isGrid ? 'mt-8 mb-16' : 'my-8'}>
        {block.heading && (
          <div className="prose">
            <h2 className="uppercase">{block.heading}</h2>
          </div>
        )}
        <Block block={block} />
      </Container>
    )
  })
}

function Block({ block }: { block: ContentBlock }) {
  switch (block._type) {
    case 'bentoGridBlock':
      return <BentoGrid items={block.items ?? []} />
    case 'carouselBlock':
      return <ProjectCarousel images={block.images ?? []} themeColor={block.themeColor} />
    case 'masonryGalleryBlock':
      return (
        <MasonryGallery
          leadImage={block.leadImage}
          images={block.images ?? []}
          lightbox={block.enableLightbox}
        />
      )
    case 'fullWidthMediaBlock':
      return (
        <>
          {block.mediaType === 'video' ? (
            <SanityVideo video={block} className="rounded-3xl overflow-hidden" />
          ) : (
            block.image && (
              <BlockImage image={block.image} sizes="92vw" lightbox={block.enableLightbox} />
            )
          )}
          {block.srOnlyTranscript && (
            <div className="sr-only">
              <RichText value={block.srOnlyTranscript} />
            </div>
          )}
        </>
      )
    default:
      // A section type added in the editor that the site doesn't know how to show yet.
      return null
  }
}
