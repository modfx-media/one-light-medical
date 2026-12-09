import { draftMode } from 'next/headers'
import { getPayload } from 'payload'

import { queryPathsFor } from '@/lib/cms/path'
import { publicFindArgs, visibleToPublic } from '@/lib/cms/published'
import { findPublicPost, publicPostFallbackEnabled } from '@/lib/cms/public-posts'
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

export async function queryPublishedSitemapDocs(): Promise<RoutedContent[]> {
  if (!cmsReady()) return []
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
