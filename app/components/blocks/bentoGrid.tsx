import { RichText } from '../richText'
import { SanityVideo } from '../sanityVideo'
import { BlockImage } from './blockImage'
import type { BentoItem } from '../../sanity/types'

// Tailwind only generates classes it can find written out in full.
const base = [
  '',
  'col-span-1',
  'col-span-2',
  'col-span-3',
  'col-span-4',
  'col-span-5',
  'col-span-6',
]
const fromSm = [
  '',
  'sm:col-span-1',
  'sm:col-span-2',
  'sm:col-span-3',
  'sm:col-span-4',
  'sm:col-span-5',
  'sm:col-span-6',
]
const fromMd = [
  '',
  'md:col-span-1',
  'md:col-span-2',
  'md:col-span-3',
  'md:col-span-4',
  'md:col-span-5',
  'md:col-span-6',
]
const positions = {
  center: 'object-center',
  left: 'object-left',
  right: 'object-right',
  top: 'object-top',
  bottom: 'object-bottom',
}

const vw = (columns: number) => `${Math.ceil((columns / 6) * 92)}vw`

export function BentoGrid({ items }: { items: BentoItem[] }) {
  return (
    <div className="grid grid-cols-6 gap-6 sm:gap-x-12 sm:gap-y-8">
      {items.map((item) => {
        const columns = item.colSpan ?? 6
        const mobileColumns = item.mobileColSpan
        const span = mobileColumns
          ? `${base[mobileColumns]} ${fromSm[columns]}`
          : `${base[6]} ${fromMd[columns]}`
        const sizes = mobileColumns
          ? `(max-width: 639px) ${vw(mobileColumns)}, ${vw(columns)}`
          : `(max-width: 767px) 92vw, ${vw(columns)}`

        return (
          <div key={item._key} className={item.itemType === 'richText' ? `${span} prose` : span}>
            <BentoContent item={item} sizes={sizes} />
          </div>
        )
      })}
    </div>
  )
}

function BentoContent({ item, sizes }: { item: BentoItem; sizes: string }) {
  if (item.itemType === 'richText') return <RichText value={item.richText} />
  if (item.itemType === 'video') {
    return <SanityVideo video={item} className="rounded-3xl overflow-hidden" />
  }
  if (!item.image) return null

  const isCropped = item.objectFit === 'cover'
  const fit = isCropped ? `object-cover ${positions[item.objectPosition ?? 'center']}` : ''
  const background = item.background === 'white' ? 'bg-white' : ''
  return (
    <BlockImage
      image={item.image}
      sizes={sizes}
      lightbox={item.enableLightbox}
      className={`${fit} ${background}`}
      fillHeight={isCropped}
    />
  )
}
