import Link from 'next/link';
import { getCvUrl, resolveHref } from '../sanity/cv'
import { getSiteSettings } from '../sanity/queries'
import { Logo } from './logo'

export async function Footer() {
  const settings = await getSiteSettings()
  const cvUrl = getCvUrl(settings)
  const links = settings.links?.filter((link) => link.showInFooter) ?? []

  return (
    <footer className="px-4 py-16 mx-auto bg-brand-raisin text-brand-off-white md:bg-inherit md:text-brand-raisin">
      <div className="flex flex-col md:flex-row gap-8">
        <Link
          href={'/'}
          className="text-white transition-colors hover:text-brand-blue md:text-brand-logo md:hover:text-brand-blue"
        >
          <Logo className="w-20 max-w-full" />
        </Link>

        <div className='w-full'>
          <nav className="flex flex-wrap w-full border-t-2 md:border-t-0 md:border-b-1 py-4 justify-center md:justify-start gap-x-10 gap-y-4" aria-label="Footer">
            {links.map((link) => (
              <Link
                key={link._key}
                href={resolveHref(link, cvUrl)}
                target={link.newTab ? '_blank' : undefined}
                className="md:self-end uppercase transition-colors hover:text-brand-blue"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
