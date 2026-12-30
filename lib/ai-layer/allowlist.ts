import { queryPublishedSitemapDocs } from '@/lib/cms/query'
import { getEntryByPath, getRouteMap } from '@/lib/route-map'
import { buildSitemapEntries } from '@/lib/sitemap'
import { SITE_URL } from '@/lib/site'

export type TwinAllowlistEntry = {
  htmlPath: string
  htmlUrl: string
  kind: 'page' | 'post'
}

function htmlPathFromSitemapUrl(url: string): string {
  if (url === `${SITE_URL}/` || url === SITE_URL) return '/'
  return url.slice(SITE_URL.length)
}

/** Same published, indexable set that sitemap.xml lists. */
export async function listTwinAllowlist(): Promise<TwinAllowlistEntry[]> {
  const cmsDocs = await queryPublishedSitemapDocs()
  const entries = buildSitemapEntries(
    getRouteMap(),
    cmsDocs.map((item) => item.doc),
  )

  return entries.map((entry) => {
    const htmlPath = htmlPathFromSitemapUrl(entry.url)
    const mapped = getEntryByPath(htmlPath)
    const cms = cmsDocs.find((item) => {
      const path = item.doc.path
      if (!path) return false
      const normalized = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`
      return normalized === htmlPath
    })
    const kind: 'page' | 'post' =
      mapped?.type === 'post' || cms?.collection === 'posts' ? 'post' : 'page'
    return { htmlPath, htmlUrl: entry.url, kind }
  })
}

export async function allowlistHasPath(htmlPath: string): Promise<boolean> {
  const list = await listTwinAllowlist()
  return list.some((entry) => entry.htmlPath === htmlPath)
}
