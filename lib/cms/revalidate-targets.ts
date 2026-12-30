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

function twinRewritePaths(paths: string[]): string[] {
  const twins: string[] = []
  for (const path of paths) {
    if (path === '/' || path === '') {
      twins.push('/md-twin/index', '/index.md')
      continue
    }
    const slug = path.replace(/^\/+|\/+$/g, '')
    if (!slug || slug.includes('/')) continue
    twins.push(`/md-twin/${slug}`, `/${slug}.md`)
  }
  return twins
}

const LLMS_PATHS = ['/llms.txt', '/llms-full.txt']

/** Public paths to revalidate for a page save or delete, including the previous path. */
export function pathsForPage(doc: unknown, previous?: unknown): string[] {
  const paths = [...pathVariants(readPath(doc)), ...pathVariants(readPath(previous))]
  if (isHome(doc) || isHome(previous)) paths.push('/')
  return [...new Set([...paths, ...twinRewritePaths(paths), ...LLMS_PATHS])]
}

/** Post saves also refresh the blog listing and the sitemap. */
export function pathsForPost(doc: unknown, previous?: unknown): string[] {
  return [
    ...new Set([
      ...pathsForPage(doc, previous),
      '/blog',
      '/blog/',
      '/md-twin/blog',
      '/blog.md',
      '/sitemap.xml',
    ]),
  ]
}

/**
 * Surfaces that must refresh when a scheduled post becomes public.
 * A future `publishedAt` can pass with no document write, so these paths
 * cannot rely on afterChange alone.
 */
export function pathsForScheduledPublish(doc?: unknown): string[] {
  const postPaths = doc ? pathsForPost(doc) : []
  return [
    ...new Set([
      ...postPaths,
      '/blog',
      '/blog/',
      '/md-twin/blog',
      '/blog.md',
      '/sitemap.xml',
      ...LLMS_PATHS,
    ]),
  ]
}

/** Globals have no path. Refresh the root layout, which wraps every public route. */
export function pathsForGlobal(): string[] {
  return ['/', ...LLMS_PATHS]
}

function readPath(doc: unknown): unknown {
  if (!doc || typeof doc !== 'object') return undefined
  return (doc as { path?: unknown }).path
}
