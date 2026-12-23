import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { mergeCmsMetadata } from './merge-metadata'
import { absoluteSocialImageUrl, withPageMetaImage } from './metadata'
import type { RoutedContent, RoutedDoc } from './query'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')

const BRANDED = {
  id: 15,
  url: 'https://onelightmedical.com/api/media/file/one-light-medical-og-card-1200x630.png/',
  alt: 'One Light Medical — Regenerative Medicine & Non-Surgical Pain Relief in Amarillo, TX',
  width: 1200,
  height: 630,
}

const fallback = {
  title: 'Stem Cell Therapy',
  description: 'Designed description',
  openGraph: {
    title: 'Stem Cell Therapy',
    description: 'Designed description',
    url: 'https://onelightmedical.com/stem-cell/',
  },
  twitter: {
    card: 'summary_large_image' as const,
    title: 'Stem Cell Therapy',
    description: 'Designed description',
  },
}

const legacyFallback = {
  ...fallback,
  openGraph: {
    ...fallback.openGraph,
    images: [
      {
        url: 'https://onelightmedical.com/wp-content/uploads/2024/10/Back-knee-Pain-04.png',
        alt: 'Knee Pain',
      },
    ],
  },
  twitter: {
    ...fallback.twitter,
    images: ['https://onelightmedical.com/wp-content/uploads/2024/10/Back-knee-Pain-04.png'],
  },
}

function page(metaImage: unknown, extra: Partial<RoutedDoc> = {}): RoutedContent {
  return {
    collection: 'pages',
    doc: {
      id: 1,
      title: 'Stem Cell',
      h1: 'Stem Cell Therapy',
      path: '/stem-cell',
      meta: { title: 'Stem Cell Therapy in Amarillo', description: 'CMS description', image: metaImage },
      ...extra,
    },
  }
}

function ogImages(metadata: ReturnType<typeof withPageMetaImage>) {
  const og = metadata.openGraph
  if (!og || Array.isArray(og)) return undefined
  return og.images
}

function twitterImages(metadata: ReturnType<typeof withPageMetaImage>) {
  const twitter = metadata.twitter
  if (!twitter || typeof twitter !== 'object') return undefined
  return twitter.images
}

test('Payload media URLs become absolute social image URLs', () => {
  assert.equal(
    absoluteSocialImageUrl(BRANDED.url),
    'https://onelightmedical.com/api/media/file/one-light-medical-og-card-1200x630.png',
  )
  assert.equal(
    absoluteSocialImageUrl('/api/media/file/Regenerative%20Therapy.jpg/'),
    'https://onelightmedical.com/api/media/file/Regenerative%20Therapy.jpg',
  )
})

test('a published page Meta Image becomes og:image and twitter:image', () => {
  const merged = mergeCmsMetadata(fallback, page(BRANDED).doc)
  const metadata = withPageMetaImage(page(BRANDED), merged)
  assert.deepEqual(ogImages(metadata), [
    {
      url: 'https://onelightmedical.com/api/media/file/one-light-medical-og-card-1200x630.png',
      alt: BRANDED.alt,
      width: 1200,
      height: 630,
    },
  ])
  assert.deepEqual(twitterImages(metadata), [
    'https://onelightmedical.com/api/media/file/one-light-medical-og-card-1200x630.png',
  ])
  assert.equal(
    metadata.openGraph && !Array.isArray(metadata.openGraph) ? metadata.openGraph.title : undefined,
    'Stem Cell Therapy in Amarillo',
  )
})

test('a page Meta Image replaces a legacy wp-content fallback', () => {
  const metadata = withPageMetaImage(page(BRANDED), mergeCmsMetadata(legacyFallback, page(BRANDED).doc))
  const images = ogImages(metadata)
  const first = Array.isArray(images) ? images[0] : images
  const url = first && typeof first === 'object' && 'url' in first ? first.url : first
  assert.equal(url, 'https://onelightmedical.com/api/media/file/one-light-medical-og-card-1200x630.png')
  assert.equal(JSON.stringify(metadata).includes('/wp-content/uploads/'), false)
})

test('pages keep the harvested image when Meta Image is empty or unpopulated', () => {
  assert.equal(withPageMetaImage(page(null), legacyFallback), legacyFallback)
  assert.equal(withPageMetaImage(page(15), legacyFallback), legacyFallback)
  assert.equal(withPageMetaImage(page({ id: 15 }), legacyFallback), legacyFallback)
})

test('page social images keep the editor file even when posts would swap it', () => {
  const knee = {
    id: 5,
    url: 'https://onelightmedical.com/api/media/file/getty-images-SpaC7NkDIxk-unsplash.jpg/',
    alt: 'Knee Osteoarthritis',
    width: 1920,
    height: 1280,
  }
  const routed = page(knee, { path: '/knee-pain', title: 'Knee Pain', h1: 'Knee Pain' })
  const metadata = withPageMetaImage(routed, legacyFallback)
  const images = ogImages(metadata)
  const url =
    Array.isArray(images) && images[0] && typeof images[0] === 'object' && 'url' in images[0]
      ? images[0].url
      : images
  assert.equal(url, 'https://onelightmedical.com/api/media/file/getty-images-SpaC7NkDIxk-unsplash.jpg')
})

test('post social images stay on the existing cover helper', () => {
  const source = readFileSync(join(root, 'lib/cms/metadata.ts'), 'utf8')
  assert.match(source, /blogCoverOrFallback/)
  assert.match(source, /if \(routed\.collection === 'posts'\) return withPostCover/)
  assert.match(source, /return withPageMetaImage/)
  const post: RoutedContent = {
    collection: 'posts',
    doc: { id: 9, path: '/chronic-joint-pain', meta: { image: BRANDED } },
  }
  assert.equal(withPageMetaImage(post, legacyFallback), legacyFallback)
})

test('database-less page reads populate Meta Image from the public pages API', () => {
  const query = readFileSync(join(root, 'lib/cms/query.ts'), 'utf8')
  const pages = readFileSync(join(root, 'lib/cms/public-posts.ts'), 'utf8')
  assert.match(query, /findPublicPage/)
  assert.match(query, /collection: 'pages'/)
  assert.match(pages, /export async function findPublicPage/)
  assert.match(pages, /\/api\/pages\?limit=100&depth=2/)
})
