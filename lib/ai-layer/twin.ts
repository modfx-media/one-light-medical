import { unstable_cache } from 'next/cache'

import { allowlistHasPath } from '@/lib/ai-layer/allowlist'
import { htmlToTwinMarkdown } from '@/lib/ai-layer/html'
import { htmlFetchHeaders } from '@/lib/ai-layer/origin'
import { htmlAbsoluteUrl, htmlPathFromTwinSlug } from '@/lib/ai-layer/paths'

export class TwinNotFoundError extends Error {
  constructor() {
    super('twin not found')
    this.name = 'TwinNotFoundError'
  }
}

async function fetchPublishedHtml(origin: string, htmlPath: string): Promise<string> {
  const url = new URL(htmlPath, origin.endsWith('/') ? origin : `${origin}/`)
  const response = await fetch(url, {
    method: 'GET',
    headers: htmlFetchHeaders(),
    redirect: 'follow',
    cache: 'no-store',
  })
  if (!response.ok) throw new TwinNotFoundError()
  return response.text()
}

async function buildTwinMarkdown(origin: string, htmlPath: string): Promise<string> {
  if (!(await allowlistHasPath(htmlPath))) throw new TwinNotFoundError()
  const html = await fetchPublishedHtml(origin, htmlPath)
  return htmlToTwinMarkdown(html, htmlPath)
}

export async function generateTwinMarkdown(origin: string, slug: string): Promise<string> {
  const htmlPath = htmlPathFromTwinSlug(slug)
  if (!htmlPath) throw new TwinNotFoundError()

  const cached = unstable_cache(
    () => buildTwinMarkdown(origin, htmlPath),
    ['md-twin', origin, htmlPath],
    { revalidate: 300, tags: ['cms'] },
  )
  return cached()
}

export function twinCanonicalLink(htmlPath: string): string {
  return `<${htmlAbsoluteUrl(htmlPath)}>; rel="canonical"`
}
