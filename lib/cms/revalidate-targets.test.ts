import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { pathsForGlobal, pathsForPage, pathsForPost } from './revalidate-targets'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')

test('page revalidation covers the path, the previous path, and home', () => {
  assert.deepEqual(pathsForPage({ path: '/about-us', slug: 'about-us' }), ['/about-us', '/about-us/'])
  assert.deepEqual(
    pathsForPage({ path: '/contact', slug: 'contact' }, { path: '/contact-us', slug: 'contact' }),
    ['/contact', '/contact/', '/contact-us', '/contact-us/'],
  )
  assert.deepEqual(pathsForPage({ path: '/', slug: 'home' }), ['/'])
  assert.deepEqual(pathsForPage({ slug: 'home' }), ['/'])
  assert.deepEqual(pathsForPage({ path: '/about-us' }, { path: '/', slug: 'home' }), [
    '/about-us',
    '/about-us/',
    '/',
  ])
})

test('post revalidation includes the listing and the sitemap', () => {
  assert.deepEqual(pathsForPost({ path: '/knee-pain-notes', slug: 'knee-pain-notes' }), [
    '/knee-pain-notes',
    '/knee-pain-notes/',
    '/blog',
    '/blog/',
    '/sitemap.xml',
  ])
})

test('globals revalidate the root layout path', () => {
  assert.deepEqual(pathsForGlobal(), ['/'])
})

test('pages, posts, and globals register revalidation hooks', () => {
  const pages = readFileSync(join(root, 'collections/Pages.ts'), 'utf8')
  const posts = readFileSync(join(root, 'collections/Posts.ts'), 'utf8')
  const globals = readFileSync(join(root, 'globals/Site.ts'), 'utf8')

  assert.match(pages, /pageRevalidateHooks/)
  assert.match(posts, /postRevalidateHooks/)
  for (const slug of ['header', 'footer', 'site-settings']) {
    assert.match(globals, new RegExp(`slug: '${slug}'`))
  }
  assert.equal(globals.match(/hooks: globalRevalidateHooks/g)?.length, 3)
})

test('media and faqs register revalidation hooks', () => {
  const media = readFileSync(join(root, 'collections/Media.ts'), 'utf8')
  const faqs = readFileSync(join(root, 'collections/Faqs.ts'), 'utf8')
  assert.match(media, /hooks: mediaRevalidateHooks/)
  assert.match(faqs, /hooks: faqRevalidateHooks/)
})

test('public CMS reads never touch request-time APIs or draft mode', () => {
  const publicFiles = [
    'lib/cms/query.ts',
    'lib/cms/listed-posts.ts',
    'lib/cms/metadata.ts',
    'components/cms/cms-route.tsx',
    'app/sitemap.ts',
  ]
  for (const file of publicFiles) {
    const source = readFileSync(join(root, file), 'utf8')
    assert.doesNotMatch(source, /draftMode|headers\(\)|cookies\(\)|noStore|force-dynamic/, file)
    if (file !== 'lib/cms/metadata.ts' && file !== 'components/cms/cms-route.tsx') {
      assert.doesNotMatch(source, /connection\(\)/, file)
    }
    assert.doesNotMatch(source, /no-store/, file)
  }
  const query = readFileSync(join(root, 'lib/cms/query.ts'), 'utf8')
  assert.match(query, /unstable_cache\(findPublishedRoutedByPath/)
  assert.match(query, /unstable_cache\(findPublishedSitemapDocs/)
  assert.match(query, /revalidate: PUBLIC_CACHE_SECONDS/)
})

test('draft mode is only read by the draft and preview routes', () => {
  const draftMode = /draftMode\(/
  const allowed = new Set([
    'app/(site)/next/draft/[[...path]]/page.tsx',
    'app/(site)/next/preview/route.ts',
    'app/(site)/next/exit-preview/route.ts',
  ])
  const pages = [
    'app/(site)/page.tsx',
    'app/(site)/[slug]/page.tsx',
    'app/(site)/blog/page.tsx',
    'app/(site)/contact/page.tsx',
  ]
  for (const file of allowed) {
    assert.match(readFileSync(join(root, file), 'utf8'), draftMode, file)
  }
  for (const file of pages) {
    assert.doesNotMatch(readFileSync(join(root, file), 'utf8'), draftMode, file)
  }
  const proxy = readFileSync(join(root, 'proxy.ts'), 'utf8')
  assert.doesNotMatch(proxy, draftMode)
  assert.match(proxy, /__prerender_bypass/)
  assert.match(proxy, /cms_draft/)

  const draftPage = readFileSync(join(root, 'app/(site)/next/draft/[[...path]]/page.tsx'), 'utf8')
  assert.match(draftPage, /queryDraftRoutedContentByPath/)
  assert.match(draftPage, /cms_draft=off/)
  assert.doesNotMatch(draftPage, /collection !== 'posts'/)
})

test('routes that read CMS content revalidate every 3600 seconds', () => {
  const files = [
    'app/(site)/page.tsx',
    'app/(site)/about-us/page.tsx',
    'app/(site)/auto-injury/page.tsx',
    'app/(site)/blog/page.tsx',
    'app/(site)/chiropractic-care/page.tsx',
    'app/(site)/contact/page.tsx',
    'app/(site)/fall-pain-relief-tips-for-active-adults-in-amarillo/page.tsx',
    'app/(site)/human-cellular-tissue-products-a-guide-for-healthcare-providers/page.tsx',
    'app/(site)/knee-pain/page.tsx',
    'app/(site)/neuropathy/page.tsx',
    'app/(site)/neuropathy-warning-signs-and-care-options-in-amarillo/page.tsx',
    'app/(site)/patient-paperwork/page.tsx',
    'app/(site)/privacy-policy/page.tsx',
    'app/(site)/regenerative/page.tsx',
    'app/(site)/services/page.tsx',
    'app/(site)/shockwave-therapy-in-amarillo-key-questions-to-ask/page.tsx',
    'app/(site)/[slug]/page.tsx',
    'app/(site)/softwave-trt-treatment/page.tsx',
    'app/(site)/spinal-decompression/page.tsx',
    'app/(site)/stem-cell/page.tsx',
    'app/(site)/terms-and-conditions/page.tsx',
    'app/(site)/weight-loss/page.tsx',
    'app/(site)/whartons-jelly/page.tsx',
    'app/(site)/why-exosomes/page.tsx',
    'app/sitemap.ts',
  ]

  for (const file of files) {
    const source = readFileSync(join(root, file), 'utf8')
    assert.match(source, /export const revalidate = 3600;/, file)
    assert.doesNotMatch(source, /revalidate = (300|86400)\b/, file)
  }
})
