import { unstable_cache } from 'next/cache'

import { listTwinAllowlist, type TwinAllowlistEntry } from '@/lib/ai-layer/allowlist'
import { extractH1, extractMetaDescription, extractTitle } from '@/lib/ai-layer/html'
import { htmlFetchHeaders } from '@/lib/ai-layer/origin'
import {
  htmlAbsoluteUrl,
  llmsGroupForPath,
  twinAbsoluteUrl,
  twinSlugFromHtmlPath,
  type LlmsGroup,
} from '@/lib/ai-layer/paths'
import { generateTwinMarkdown } from '@/lib/ai-layer/twin'
import { SITE_URL } from '@/lib/site'

type LlmsItem = TwinAllowlistEntry & {
  title: string
  description: string
}

const GROUP_ORDER: { id: LlmsGroup; heading: string }[] = [
  { id: 'main', heading: 'Main pages' },
  { id: 'services', heading: 'Services' },
  { id: 'blog', heading: 'Blog' },
  { id: 'patient-legal', heading: 'Patient information and legal' },
]

async function fetchHtml(origin: string, htmlPath: string): Promise<string> {
  const url = new URL(htmlPath, origin.endsWith('/') ? origin : `${origin}/`)
  const response = await fetch(url, {
    headers: htmlFetchHeaders(),
    redirect: 'follow',
    cache: 'no-store',
  })
  if (!response.ok) throw new Error(`failed to read ${htmlPath}`)
  return response.text()
}

async function loadItems(origin: string): Promise<LlmsItem[]> {
  const allowlist = await listTwinAllowlist()
  const items: LlmsItem[] = []
  for (const entry of allowlist) {
    const html = await fetchHtml(origin, entry.htmlPath)
    items.push({
      ...entry,
      title: extractTitle(html) || extractH1(html) || entry.htmlPath,
      description: extractMetaDescription(html) || '',
    })
  }
  return items
}

function sortGroup(group: LlmsGroup, items: LlmsItem[]): LlmsItem[] {
  if (group !== 'blog') return items
  const index = items.filter((item) => item.htmlPath === '/blog/')
  const posts = items.filter((item) => item.htmlPath !== '/blog/')
  return [...index, ...posts]
}

async function buildLlmsTxt(origin: string): Promise<string> {
  const items = await loadItems(origin)
  const home = items.find((item) => item.htmlPath === '/')
  const lines = ['# One Light Medical', '']
  if (home?.description) {
    lines.push(`> ${home.description}`, '')
  }

  for (const group of GROUP_ORDER) {
    const grouped = sortGroup(
      group.id,
      items.filter((item) => llmsGroupForPath(item.htmlPath, item.kind) === group.id),
    )
    if (grouped.length === 0) continue
    lines.push(`## ${group.heading}`, '')
    for (const item of grouped) {
      const summary = item.description ? `: ${item.description}` : ''
      lines.push(`- [${item.title}](${twinAbsoluteUrl(item.htmlPath)})${summary}`)
    }
    lines.push('')
  }

  lines.push('## Optional', '', `- [Full site in Markdown](${SITE_URL}/llms-full.txt)`, '')
  return lines.join('\n')
}

async function buildLlmsFullTxt(origin: string): Promise<string> {
  const items = await loadItems(origin)
  const ordered: LlmsItem[] = []
  for (const group of GROUP_ORDER) {
    ordered.push(
      ...sortGroup(
        group.id,
        items.filter((item) => llmsGroupForPath(item.htmlPath, item.kind) === group.id),
      ),
    )
  }

  const twins: string[] = []
  for (const item of ordered) {
    twins.push((await generateTwinMarkdown(origin, twinSlugFromHtmlPath(item.htmlPath))).trim())
  }
  return `${twins.join('\n\n---\n\n')}\n`
}

export async function generateLlmsTxt(origin: string): Promise<string> {
  return unstable_cache(() => buildLlmsTxt(origin), ['llms-txt', origin], {
    revalidate: 300,
    tags: ['cms'],
  })()
}

export async function generateLlmsFullTxt(origin: string): Promise<string> {
  return unstable_cache(() => buildLlmsFullTxt(origin), ['llms-full-txt', origin], {
    revalidate: 300,
    tags: ['cms'],
  })()
}

export function htmlCanonicalForPath(path: string): string {
  return htmlAbsoluteUrl(path)
}
