import type { Metadata } from 'next'

import { blogCoverOrFallback } from '@/lib/blog-covers'
import { metadataTitleText, mergeCmsMetadata, withSelfCanonical } from '@/lib/cms/merge-metadata'
import { toPublicPath } from '@/lib/cms/path'
import { queryRoutedContentByPath, type RoutedContent } from '@/lib/cms/query'
import { fallbackWithoutCaching } from '@/lib/cms/safe'
import { SITE_URL } from '@/lib/site'

type SocialImage = {
  url: string
  alt: string | null
  width: number | null
  height: number | null
}

function imageFields(value: unknown): SocialImage | null {
  if (!value || typeof value !== 'object') return null
  const image = value as {
    url?: unknown
    alt?: unknown
    width?: unknown
    height?: unknown
  }
  const url = typeof image.url === 'string' ? image.url.trim() : ''
  if (!url) return null
  return {
    url,
    alt: typeof image.alt === 'string' && image.alt.trim() ? image.alt.trim() : null,
    width: typeof image.width === 'number' && image.width > 0 ? image.width : null,
    height: typeof image.height === 'number' && image.height > 0 ? image.height : null,
  }
}

/**
 * Payload stores media file URLs with a trailing slash. Social crawlers need an
 * absolute URL for the same file. Relative CMS paths are resolved against the
 * public site origin.
 */
export function absoluteSocialImageUrl(raw: string): string | null {
  let src = raw.trim()
  if (!src) return null
  src = src.replace(/(\/api\/media\/file\/[^/?#]+?\.[a-z0-9]+)\/+$/i, '$1')
  if (src.startsWith('https://') || src.startsWith('http://')) return src
  if (src.startsWith('//')) return `https:${src}`
  const path = src.startsWith('/') ? src : `/${src}`
  return `${SITE_URL}${path}`
}

function withSocialImage(
  metadata: Metadata,
  image: { url: string; alt?: string; width?: number; height?: number },
): Metadata {
  const openGraph = metadata.openGraph && typeof metadata.openGraph === 'object' ? metadata.openGraph : {}
  const twitter = metadata.twitter && typeof metadata.twitter === 'object' ? metadata.twitter : {}
  const title = metadataTitleText(metadata.title)
  const description = typeof metadata.description === 'string' ? metadata.description : undefined
  return {
    ...metadata,
    openGraph: {
      ...openGraph,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [
        {
          url: image.url,
          ...(image.alt ? { alt: image.alt } : {}),
          ...(image.width ? { width: image.width } : {}),
          ...(image.height ? { height: image.height } : {}),
        },
      ],
    },
    twitter: {
      ...twitter,
      card: 'summary_large_image',
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [image.url],
    },
  }
}

function withPostCover(routed: RoutedContent, metadata: Metadata): Metadata {
  if (routed.collection !== 'posts') return metadata
  const doc = routed.doc
  const image = imageFields(doc.meta?.image)
  const path = toPublicPath(doc.path || '/')
  const cover = blogCoverOrFallback(path, image?.url, image?.alt || doc.h1 || doc.title)
  return withSocialImage(metadata, { url: cover.src, alt: cover.alt })
}

/**
 * Pages keep the harvested fallback image until an editor saves a Meta Image.
 * When that upload is populated, it becomes og:image and twitter:image as
 * stored, including files the blog cover denylist would swap on posts.
 */
export function withPageMetaImage(routed: RoutedContent, metadata: Metadata): Metadata {
  if (routed.collection !== 'pages') return metadata
  const image = imageFields(routed.doc.meta?.image)
  if (!image) return metadata
  const url = absoluteSocialImageUrl(image.url)
  if (!url) return metadata
  const alt = image.alt || routed.doc.h1 || routed.doc.title || undefined
  return withSocialImage(metadata, {
    url,
    ...(alt ? { alt } : {}),
    ...(image.width ? { width: image.width } : {}),
    ...(image.height ? { height: image.height } : {}),
  })
}

export function metadataFromRouted(
  path: string,
  fallback: Metadata,
  routed: RoutedContent | null,
): Metadata {
  if (!routed) return withSelfCanonical(path, fallback)
  const merged = mergeCmsMetadata(fallback, routed.doc)
  const withImage =
    routed.collection === 'posts' ? withPostCover(routed, merged) : withPageMetaImage(routed, merged)
  return withSelfCanonical(path, withImage)
}

export async function cmsMetadata(path: string, fallback: Metadata): Promise<Metadata> {
  try {
    const routed = await queryRoutedContentByPath(path)
    return metadataFromRouted(path, fallback, routed)
  } catch (error) {
    // Unknown CMS-only paths pass an empty fallback. A failed read must not
    // become cached metadata, and the page itself decides whether to 404.
    if (!fallback.title && !fallback.description) throw error
    await fallbackWithoutCaching(null)
    return metadataFromRouted(path, fallback, null)
  }
}
