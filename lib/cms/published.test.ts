import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { authenticatedOrPublished } from '../../collections/access'
import { mergeCmsMetadata, metadataTitleText } from './merge-metadata'
import { publicFindArgs, visibleToPublic } from './published'
import type { RoutedDoc } from './query'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')

const fallback = {
  title: 'One Light Medical | Regenerative Medicine in Amarillo, TX',
  description: 'Designed description that must stay on the public page',
}

function draftPage(status: 'draft' | 'published'): RoutedDoc {
  return {
    id: 'home',
    _status: status,
    title: 'Draft title that must not go live',
    path: '/',
    meta: {
      title: status === 'draft' ? 'Draft SEO title' : 'Published SEO title',
      description: status === 'draft' ? 'Draft SEO description' : 'Published SEO description',
    },
  }
}

test('draft documents do not reach the public render path', () => {
  const draft = draftPage('draft')
  const visible = visibleToPublic(draft, false)
  assert.equal(visible, null)

  const metadata = visible ? mergeCmsMetadata(fallback, visible) : fallback
  assert.equal(metadata, fallback)
  assert.equal(metadataTitleText(metadata.title), fallback.title)
  assert.equal(metadata.description, fallback.description)

  const designedNav = [{ label: 'Home', href: '/' }]
  const draftGlobal = {
    _status: 'draft' as const,
    navItems: [{ label: 'Draft link', href: '/draft/' }],
  }
  const nav = visibleToPublic(draftGlobal, false) ? draftGlobal.navItems : designedNav
  assert.deepEqual(nav, designedNav)
})

test('draft mode and live preview still receive drafts', () => {
  const draft = draftPage('draft')
  const preview = visibleToPublic(draft, true)
  assert.equal(preview?.meta?.title, 'Draft SEO title')

  const reading = publicFindArgs(true, { path: { in: ['/'] } })
  assert.equal(reading.draft, true)
  assert.equal(reading.overrideAccess, true)
  assert.deepEqual(reading.where, { path: { in: ['/'] } })
})

test('a published doc can still override public metadata', () => {
  const published = visibleToPublic(draftPage('published'), false)
  assert.ok(published)
  const metadata = mergeCmsMetadata(fallback, published)
  assert.equal(metadataTitleText(metadata.title), 'Published SEO title')
  assert.equal(metadata.description, 'Published SEO description')
})

test('public local queries request published docs and do not bypass access', () => {
  assert.deepEqual(publicFindArgs(false), {
    draft: false,
    overrideAccess: false,
    where: { _status: { equals: 'published' } },
  })
  assert.deepEqual(publicFindArgs(false, { path: { in: ['/about-us', '/about-us/'] } }), {
    draft: false,
    overrideAccess: false,
    where: {
      and: [{ path: { in: ['/about-us', '/about-us/'] } }, { _status: { equals: 'published' } }],
    },
  })

  const query = readFileSync(join(root, 'lib/cms/query.ts'), 'utf8')
  const listed = readFileSync(join(root, 'lib/cms/listed-posts.ts'), 'utf8')
  const fallbackPosts = readFileSync(join(root, 'lib/cms/public-posts.ts'), 'utf8')
  for (const source of [query, listed]) {
    assert.match(source, /publicFindArgs\(/)
    assert.match(source, /visibleToPublic\(/)
  }
  assert.match(fallbackPosts, /where\[_status\]\[equals\]=published/)
  assert.match(fallbackPosts, /visibleToPublic\(/)
  assert.doesNotMatch(query, /overrideAccess:\s*true/)
  assert.doesNotMatch(listed, /overrideAccess:\s*true/)
})

test('anonymous API reads are limited to published documents', () => {
  assert.deepEqual(authenticatedOrPublished({ req: { user: null } } as never), {
    _status: { equals: 'published' },
  })
  assert.equal(authenticatedOrPublished({ req: { user: { id: 1 } } } as never), true)

  const pages = readFileSync(join(root, 'collections/Pages.ts'), 'utf8')
  const faqs = readFileSync(join(root, 'collections/Faqs.ts'), 'utf8')
  const posts = readFileSync(join(root, 'collections/Posts.ts'), 'utf8')
  assert.match(pages, /read: adminOrPublished/)
  assert.match(faqs, /read: adminOrPublished/)
  assert.match(posts, /read: editorOrPublished/)
  for (const file of ['collections/Pages.ts', 'collections/Posts.ts', 'collections/Faqs.ts']) {
    const source = readFileSync(join(root, file), 'utf8')
    assert.match(source, /versions:\s*\{[\s\S]*drafts:/, file)
  }
})

test('a document with no draft status stays visible', () => {
  const media = { id: 4, alt: 'Clinic photo', _status: undefined }
  assert.equal(visibleToPublic(media, false), media)
})
