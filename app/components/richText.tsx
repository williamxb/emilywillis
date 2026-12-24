import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from '@portabletext/react'

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="uppercase">{children}</h2>,
    h3: ({ children }) => <h3 className="uppercase">{children}</h3>,
  },
}

export function RichText({ value }: { value: PortableTextBlock[] | null }) {
  return value ? <PortableText value={value} components={components} /> : null
}
