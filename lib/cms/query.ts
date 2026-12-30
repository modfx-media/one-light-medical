import { unstable_cache } from 'next/cache'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'

import { SITEMAP_DATA_REVALIDATE_SECONDS } from '@/lib/cms/sitemap-cache'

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
  return withCMS(async () => {
    const draft = (await draftMode()).isEnabled
    const paths = queryPathsFor(path)

    const page = await findByPath('pages', paths, draft)
    if (page) return { collection: 'pages', doc: page }

    const post = await findByPath('posts', paths, draft)
    if (post) return { collection: 'posts', doc: post }

    return null
  }, null)
}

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

async function queryPublishedSitemapDocsUncached(): Promise<RoutedContent[]> {
  if (!cmsReady()) {
    if (!publicPostFallbackEnabled()) return []
    return queryPublicSitemapDocs()
  }
  return withCMS(async () => {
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
  }, [])
}

/**
 * Sitemap and twin allowlist share this published set. Cache it for 15 minutes
 * so a scheduled post whose publishedAt has passed appears even when no
 * afterChange hook ran. Payload publishes still bust the `cms` tag immediately.
 */
export async function queryPublishedSitemapDocs(): Promise<RoutedContent[]> {
  if (!process.env.NEXT_RUNTIME) return queryPublishedSitemapDocsUncached()
  return unstable_cache(queryPublishedSitemapDocsUncached, ['published-sitemap-docs'], {
    revalidate: SITEMAP_DATA_REVALIDATE_SECONDS,
    tags: ['cms'],
  })()
}
