
import type { MetadataRoute } from 'next'
import { getSitemapData } from './lib/requests/sitemap-query'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!siteUrl) {
    throw new Error('NEXT_PUBLIC_SITE_URL is not defined')
  }

  const baseUrl = siteUrl.replace(/\/$/, '')
  const { pages, works } = await getSitemapData()

  const contents = [
    ...pages,
    ...works,
  ].map((item) => ({
    url: `${baseUrl}${item.uri}`,
    lastModified: new Date(item.modified),
  }))

  const archives: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/works`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/galleries`,
      lastModified: new Date(),
    },
  ]

  return [...contents, ...archives]
}
