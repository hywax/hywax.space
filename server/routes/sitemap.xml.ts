import { queryCollection } from '@nuxt/content/server'
import { SitemapStream, streamToPromise } from 'sitemap'
import { SITE_URL, withTrailingSlash } from '~~/shared/utils/site'

export default defineEventHandler(async (event) => {
  const { host } = useRuntimeConfig(event)
  const hostname = host.url || SITE_URL
  const [en, ru] = await Promise.all([
    queryCollection(event, 'en').select('path').all(),
    queryCollection(event, 'ru').select('path').all(),
  ])
  const english = new Set(en.map(({ path }) => withTrailingSlash(path)))
  const russian = new Set(ru.map(({ path }) => withTrailingSlash(path)))
  const sitemap = new SitemapStream({ hostname, xslUrl: new URL('/xml/sitemap.xsl', hostname).href })

  for (const url of [
    ...english,
    ...russian,
  ].sort()) {
    const enUrl = url.replace(/^\/ru(?=\/)/, '')
    const ruUrl = `/ru${enUrl}`
    sitemap.write({
      url,
      changefreq: 'monthly',
      links: english.has(enUrl) && russian.has(ruUrl)
        ? [
            { lang: 'en', url: enUrl },
            { lang: 'ru', url: ruUrl },
            { lang: 'x-default', url: enUrl },
          ]
        : [],
    })
  }
  sitemap.end()
  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return streamToPromise(sitemap)
})
