import { parseHTML } from 'linkedom'
import TurndownService from 'turndown'
// turndown-plugin-gfm has no types
import { gfm } from 'turndown-plugin-gfm'

import { htmlAbsoluteUrl } from '@/lib/ai-layer/paths'
import { SITE_URL } from '@/lib/site'

const DROP_TAGS = new Set([
  'script',
  'style',
  'noscript',
  'template',
  'iframe',
  'dialog',
  'svg',
  'input',
  'select',
  'textarea',
  'option',
])

function isHidden(element: Element): boolean {
  if (element.hasAttribute('hidden')) return true
  const style = element.getAttribute('style') ?? ''
  return /display\s*:\s*none/i.test(style) || /visibility\s*:\s*hidden/i.test(style)
}

function textContent(element: Element): string {
  return (element.textContent ?? '').replace(/\s+/g, ' ').trim()
}

function absolutizeUrl(raw: string, pageUrl: string): string | null {
  const value = raw.trim()
  if (!value) return null
  const lower = value.toLowerCase()
  if (lower.startsWith('javascript:') || lower.startsWith('data:')) return null
  if (lower.startsWith('mailto:') || lower.startsWith('tel:')) return value
  if (value.startsWith('#')) return `${pageUrl}${value}`
  try {
    const resolved = new URL(value, pageUrl)
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') return null
    if (resolved.hostname === 'localhost' || resolved.hostname === '127.0.0.1') {
      return `${SITE_URL}${resolved.pathname}${resolved.search}${resolved.hash}`
    }
    if (resolved.hostname.endsWith('.vercel.app') || resolved.hostname === 'www.onelightmedical.com') {
      return `${SITE_URL}${resolved.pathname}${resolved.search}${resolved.hash}`
    }
    return resolved.toString()
  } catch {
    return null
  }
}

function cleanMain(main: Element): void {
  const elements = [...main.querySelectorAll('*')]
  for (const element of elements) {
    const tag = element.tagName.toLowerCase()
    if (DROP_TAGS.has(tag) || isHidden(element)) {
      element.remove()
      continue
    }
    if (element.getAttribute('aria-hidden') === 'true' && !textContent(element)) {
      element.remove()
    }
  }

  for (const image of [...main.querySelectorAll('img')]) {
    const alt = (image.getAttribute('alt') ?? '').trim()
    if (!alt) image.remove()
  }
}

function createTurndown(pageUrl: string): TurndownService {
  const service = new TurndownService({
    headingStyle: 'atx',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '*',
  })
  service.use(gfm)
  service.addRule('summary', {
    filter: 'summary',
    replacement: (content) => `\n\n### ${content.trim()}\n\n`,
  })
  service.addRule('details', {
    filter: 'details',
    replacement: (content) => `\n\n${content.trim()}\n\n`,
  })
  service.addRule('button', {
    filter: 'button',
    replacement: (content) => {
      const text = content.replace(/\s+/g, ' ').trim()
      return text ? ` ${text} ` : ''
    },
  })
  service.addRule('image', {
    filter: 'img',
    replacement: (_content, node) => {
      const element = node as HTMLElement
      const alt = (element.getAttribute('alt') ?? '').trim()
      if (!alt) return ''
      const src = absolutizeUrl(element.getAttribute('src') ?? '', pageUrl)
      return src ? `![${alt}](${src})` : alt
    },
  })
  service.addRule('anchor', {
    filter: 'a',
    replacement: (content, node) => {
      const element = node as HTMLElement
      const text = content.replace(/\s+/g, ' ').trim()
      const href = absolutizeUrl(element.getAttribute('href') ?? '', pageUrl)
      if (!href) return text
      if (!text) return href
      return `[${text}](${href})`
    },
  })
  return service
}

export function extractMainHtml(html: string): string | null {
  const match = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i)
  return match ? match[1] : null
}

export function extractTitle(html: string): string | null {
  const match = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)
  if (!match) return null
  return decodeBasicEntities(match[1]).replace(/\s+/g, ' ').trim() || null
}

export function extractMetaDescription(html: string): string | null {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? []
  for (const tag of tags) {
    if (!/\bname\s*=\s*["']description["']/i.test(tag)) continue
    const content = tag.match(/\bcontent\s*=\s*("([^"]*)"|'([^']*)')/i)
    const value = content?.[2] ?? content?.[3]
    if (value) return decodeBasicEntities(value).replace(/\s+/g, ' ').trim()
  }
  return null
}

export function extractH1(html: string): string | null {
  const main = extractMainHtml(html) ?? html
  const match = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)
  if (!match) return null
  return visibleText(match[1]) || null
}

function visibleText(html: string): string {
  return decodeBasicEntities(
    html
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/(span|div|p|strong|em|b|i|a)>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim()
}

function decodeBasicEntities(value: string): string {
  return value.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, ref: string) => {
    if (ref[0] === '#') {
      const code = ref[1] === 'x' || ref[1] === 'X' ? parseInt(ref.slice(2), 16) : parseInt(ref.slice(1), 10)
      return Number.isFinite(code) ? String.fromCodePoint(code) : match
    }
    const named: Record<string, string> = {
      amp: '&',
      lt: '<',
      gt: '>',
      quot: '"',
      apos: "'",
      nbsp: ' ',
    }
    return named[ref.toLowerCase()] ?? match
  })
}

function collapseMarkdown(markdown: string): string {
  return markdown
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function htmlToTwinMarkdown(html: string, htmlPath: string): string {
  const pageUrl = htmlAbsoluteUrl(htmlPath)
  const mainHtml = extractMainHtml(html)
  if (mainHtml == null) {
    throw new Error('published page is missing <main>')
  }

  const { document } = parseHTML(`<main>${mainHtml}</main>`)
  const main = document.querySelector('main')
  if (!main) throw new Error('published page is missing <main>')
  cleanMain(main)

  const h1 = extractH1(html) || extractTitle(html) || 'One Light Medical'
  const heading = main.querySelector('h1')
  if (heading) heading.remove()
  const body = collapseMarkdown(createTurndown(pageUrl).turndown(main.innerHTML))
  const source = htmlPath === '/' ? `${SITE_URL}/` : htmlAbsoluteUrl(htmlPath)

  return `# ${h1}\n\n${body}\n\nSource: ${source}\n`
}

