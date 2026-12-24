import Link from 'next/link'
import { getCvUrl, resolveHref } from '../sanity/cv'
import { getSiteSettings } from '../sanity/queries'
import { Logo } from './logo'

export async function Navbar() {
  const settings = await getSiteSettings()
  const cvUrl = getCvUrl(settings)
  const links = settings.links?.filter((link) => link.showInNav) ?? []

  return (
    <header className="p-2 md:p-6 mx-auto flex flex-row gap-8 justify-normal">
      <Link href={'/'} className="text-brand-logo transition-colors hover:text-brand-blue">
        <Logo className="w-20" />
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
