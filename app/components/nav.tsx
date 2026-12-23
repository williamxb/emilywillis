import Link from 'next/link'
import Image from 'next/image'
import { getCvUrl, resolveHref } from '../sanity/cv'
import { getSiteSettings } from '../sanity/queries'

import logo from '../assets/logo.svg'

export async function Navbar() {
  const settings = await getSiteSettings()
  const cvUrl = getCvUrl(settings)
  const links = settings.links?.filter((link) => link.showInNav) ?? []

  return (
    <header className="p-2 md:p-6 mx-auto flex flex-row gap-8 justify-normal">
      <Link href={'/'}>
        {/* @TODO: brand blue on hover (req: custom css, change to <svg>?) */}
        <Image alt="Emily Willis" src={logo} className='w-20'></Image>
      </Link>
      <nav className="flex flex-row gap-8" aria-label="Main">
        {links.map((link) => (
          <Link
            key={link._key}
            href={resolveHref(link, cvUrl)}
            target={link.newTab ? '_blank' : undefined}
            className="pt-4 uppercase transition-colors hover:text-brand-blue"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
