import { normalizeCmsPath, toPublicPath } from '@/lib/cms/path'

function pathVariants(value: unknown): string[] {
  if (typeof value !== 'string' || !value.trim()) return []
  const cms = normalizeCmsPath(value)
  return [...new Set([cms, toPublicPath(cms)])]
}

function isHome(doc: unknown): boolean {
  if (!doc || typeof doc !== 'object') return false
  const record = doc as { path?: unknown; slug?: unknown }
  if (record.slug === 'home') return true
  return typeof record.path === 'string' && normalizeCmsPath(record.path) === '/'
}

/** Public paths to revalidate for a page save or delete, including the previous path. */
export function pathsForPage(doc: unknown, previous?: unknown): string[] {
  const paths = [...pathVariants(readPath(doc)), ...pathVariants(readPath(previous))]
  if (isHome(doc) || isHome(previous)) paths.push('/')
  return [...new Set(paths)]
}

/** Post saves also refresh the blog listing and the sitemap. */
export function pathsForPost(doc: unknown, previous?: unknown): string[] {
  return [...new Set([...pathsForPage(doc, previous), '/blog', '/blog/', '/sitemap.xml'])]
}

/** Globals have no path. Refresh the root layout, which wraps every public route. */
export function pathsForGlobal(): string[] {
  return ['/']
}

function readPath(doc: unknown): unknown {
  if (!doc || typeof doc !== 'object') return undefined
  return (doc as { path?: unknown }).path
}
