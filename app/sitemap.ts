import { getProjectSlugs } from './sanity/queries'

export const baseUrl = "https://www.emilywillis.co.uk/";

export default async function sitemap() {
  const slugs = await getProjectSlugs()
  return ['', 'about', ...slugs].map((route) => ({ url: `${baseUrl}${route}` }))
}
