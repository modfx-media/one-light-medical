import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import { queryPathsFor } from '@/lib/cms/path'
import { publicFindArgs, visibleToPublic } from '@/lib/cms/published'
import {
  findPublicPage,
  findPublicPost,
  loadPublicPages,
  loadPublicPosts,
  publicPostFallbackEnabled,
  type PublicPostDoc,
} from '@/lib/cms/public-posts'
import { withCMS } from '@/lib/cms/safe'
import config from '@payload-config'

/**
 * Public CMS reads are cached in the Next data cache for an hour and are
 * dropped by `revalidateTag('cms')` from the Payload hooks. Draft reads are
 * never cached and only run from the draft route, which is dynamic on purpose.
 */
const PUBLIC_CACHE_SECONDS = 3600

const PUBLIC_TAGS = ['cms', 'cms:pages', 'cms:posts']

function cmsReady() {
  return Boolean(process.env.PAYLOAD_SECRET && (process.env.DATABASE_URL || process.env.POSTGRES_URL))
}

export type RoutedCollection = 'pages' | 'posts'

export type RoutedDoc = {
  id: number | string
  title?: string | null
  h1?: string | null
  path?: string | null
  body?: unknown
  layout?: unknown[] | null
  canonicalUrl?: string | null
  noIndex?: boolean | null
  noFollow?: boolean | null
  excludeFromSitemap?: boolean | null
  sourceUpdatedAt?: string | null
  updatedAt?: string
  publishedAt?: string | null
  _status?: string | null
  meta?: {
    title?: string | null
    description?: string | null
    image?: unknown
  }
}

export type RoutedContent = {
  collection: RoutedCollection
  doc: RoutedDoc
}

async function findByPath(collection: RoutedCollection, paths: string[], draft: boolean) {
  const payload = await getPayload({ config })
  const reading = publicFindArgs(draft, {
    path: {
      in: paths,
    },
  })
  const result = await payload.find({
    collection,
    depth: 2,
    limit: 1,
    pagination: false,
    ...reading,
  })

  return visibleToPublic(result.docs[0] as RoutedDoc | undefined, draft)
}

async function findPublishedRoutedByPath(path: string): Promise<RoutedContent | null> {
  const paths = queryPathsFor(path)

  const page = await findByPath('pages', paths, false)
  if (page) return { collection: 'pages', doc: page }

  const post = await findByPath('posts', paths, false)
  if (post) return { collection: 'posts', doc: post }

  return null
}

/**
 * Errors throw out of the cached function, so a failed read is never stored.
 * The timeout wrapper is outside the cache for the same reason.
 */
const cachedPublishedRoutedByPath = unstable_cache(findPublishedRoutedByPath, ['cms-routed-by-path'], {
  tags: PUBLIC_TAGS,
  revalidate: PUBLIC_CACHE_SECONDS,
})

function routedFromPublicDoc(
  collection: RoutedCollection,
  doc: PublicPostDoc,
): RoutedContent | null {
  if (doc.id == null) return null
  const visible = visibleToPublic(
    {
      ...doc,
      id: doc.id,
      meta: doc.meta ?? undefined,
    } as RoutedDoc,
    false,
  )
  return visible ? { collection, doc: visible } : null
}

async function queryPublicSitemapDocs(): Promise<RoutedContent[]> {
  const [pages, posts] = await Promise.all([loadPublicPages(), loadPublicPosts()])
  return [
    ...pages.flatMap((doc) => {
      const routed = routedFromPublicDoc('pages', doc)
      return routed ? [routed] : []
    }),
    ...posts.flatMap((doc) => {
      const routed = routedFromPublicDoc('posts', doc)
      return routed ? [routed] : []
    }),
  ]
}

export async function queryRoutedContentByPath(path: string): Promise<RoutedContent | null> {
  if (!cmsReady()) {
    if (!publicPostFallbackEnabled()) return null
    const page = await findPublicPage(path)
    if (page && page.id != null) {
      const doc: RoutedDoc = {
        ...page,
        id: page.id,
        meta: page.meta ?? undefined,
      }
      return { collection: 'pages', doc }
    }
    const post = await findPublicPost(path)
    if (!post || post.id == null) return null
    const doc: RoutedDoc = {
      ...post,
      id: post.id,
      meta: post.meta ?? undefined,
    }
    return { collection: 'posts', doc }
  }
  return withCMS(() => cachedPublishedRoutedByPath(path), null)
}

/**
 * Draft read for the draft route only. It bypasses the cache and access rules
 * on purpose, so it must never be called from a public page.
 */
export async function queryDraftRoutedContentByPath(path: string): Promise<RoutedContent | null> {
  if (!cmsReady()) return null
  return withCMS(async () => {
    const paths = queryPathsFor(path)

    const page = await findByPath('pages', paths, true)
    if (page) return { collection: 'pages' as const, doc: page }

    const post = await findByPath('posts', paths, true)
    if (post) return { collection: 'posts' as const, doc: post }

    return null
  }, null)
}

async function findPublishedSitemapDocs(): Promise<RoutedContent[]> {
  const payload = await getPayload({ config })
  const reading = publicFindArgs(false)
  const [pages, posts] = await Promise.all([
    payload.find({
      collection: 'pages',
      depth: 0,
      limit: 1000,
      pagination: false,
      ...reading,
    }),
    payload.find({
      collection: 'posts',
      depth: 0,
      limit: 1000,
      pagination: false,
      ...reading,
    }),
  ])

  return [
    ...pages.docs.flatMap((doc) => {
      const visible = visibleToPublic(doc as RoutedDoc, false)
      return visible ? [{ collection: 'pages' as const, doc: visible }] : []
    }),
    ...posts.docs.flatMap((doc) => {
      const visible = visibleToPublic(doc as RoutedDoc, false)
      return visible ? [{ collection: 'posts' as const, doc: visible }] : []
    }),
  ]
}

const cachedPublishedSitemapDocs = unstable_cache(findPublishedSitemapDocs, ['cms-sitemap-docs'], {
  tags: PUBLIC_TAGS,
  revalidate: PUBLIC_CACHE_SECONDS,
})

export async function queryPublishedSitemapDocs(): Promise<RoutedContent[]> {
  if (!cmsReady()) {
    if (!publicPostFallbackEnabled()) return []
    return queryPublicSitemapDocs()
  }
  return withCMS(() => cachedPublishedSitemapDocs(), [])
}
