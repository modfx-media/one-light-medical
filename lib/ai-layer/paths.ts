import { SITE_URL } from '@/lib/site'

/** Twin slugs are lowercase URL segments. Home is the reserved slug `index`. */
export const TWIN_SLUG = /^[a-z0-9-]+$/

const SERVICE_PATHS = [
  '/regenerative/',
  '/stem-cell/',
  '/whartons-jelly/',
  '/why-exosomes/',
  '/knee-pain/',
  '/neuropathy/',
  '/spinal-decompression/',
  '/softwave-trt-treatment/',
  '/weight-loss/',
  '/red-light-therapy/',
  '/auto-injury/',
  '/chiropractic-care/',
  '/services/',
] as const

const PATIENT_LEGAL_PATHS = [
  '/patient-paperwork/',
  '/privacy-policy/',
  '/terms-and-conditions/',
] as const

export type LlmsGroup = 'main' | 'services' | 'blog' | 'patient-legal'

export function htmlPathFromTwinSlug(slug: string): string | null {
  if (slug === 'index') return '/'
  if (!TWIN_SLUG.test(slug) || slug === 'index') return null
  return `/${slug}/`
}

export function twinSlugFromHtmlPath(path: string): string {
  if (path === '/') return 'index'
  return path.replace(/^\/+|\/+$/g, '')
}

export function twinPathFromHtmlPath(path: string): string {
  return `/${twinSlugFromHtmlPath(path)}.md`
}

export function htmlAbsoluteUrl(path: string): string {
  const publicPath = path === '/' ? '/' : path.endsWith('/') ? path : `${path}/`
  return `${SITE_URL}${publicPath}`
}

export function twinAbsoluteUrl(path: string): string {
  return `${SITE_URL}${twinPathFromHtmlPath(path)}`
}

export function llmsGroupForPath(path: string, kind: 'page' | 'post'): LlmsGroup {
  if (kind === 'post' || path === '/blog/') return 'blog'
  if ((SERVICE_PATHS as readonly string[]).includes(path)) return 'services'
  if ((PATIENT_LEGAL_PATHS as readonly string[]).includes(path)) return 'patient-legal'
  return 'main'
}

/**
 * True when the raw or decoded path is unsafe to map. Checks `..`, encoded
 * dots/slashes/backslashes, a literal backslash, a NUL, and a double slash.
 */
export function isUnsafeRequestPath(rawPath: string): boolean {
  const candidates = [rawPath]
  let current = rawPath
  for (let i = 0; i < 3; i += 1) {
    try {
      const decoded = decodeURIComponent(current)
      if (decoded === current) break
      candidates.push(decoded)
      current = decoded
    } catch {
      return true
    }
  }

  for (const value of candidates) {
    const lower = value.toLowerCase()
    if (lower.includes('..')) return true
    if (lower.includes('%2e') || lower.includes('%2f') || lower.includes('%5c')) return true
    if (value.includes('\\') || value.includes('\0') || value.includes('\u0000')) return true
    if (value.includes('//')) return true
  }
  return false
}

export function isCanonicalTwinPath(pathname: string): boolean {
  if (pathname === '/index.md') return true
  const match = pathname.match(/^\/([a-z0-9-]+)\.md$/)
  return Boolean(match && match[1] !== 'index')
}

export function isLlmsPath(pathname: string): boolean {
  return pathname === '/llms.txt' || pathname === '/llms-full.txt'
}

export function looksLikeAiLayerPath(pathname: string): boolean {
  const lower = pathname.toLowerCase()
  return (
    lower.includes('.md') ||
    lower === '/llms.txt' ||
    lower === '/llms.txt/' ||
    lower === '/llms-full.txt' ||
    lower === '/llms-full.txt/' ||
    lower.startsWith('/llms.txt') ||
    lower.startsWith('/llms-full.txt')
  )
}
