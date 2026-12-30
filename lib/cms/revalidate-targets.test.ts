import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { pathsForGlobal, pathsForPage, pathsForPost, pathsForScheduledPublish } from './revalidate-targets'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')

test('page revalidation covers the path, the previous path, and home', () => {
  assert.deepEqual(pathsForPage({ path: '/about-us', slug: 'about-us' }), [
    '/about-us',
    '/about-us/',
    '/md-twin/about-us',
    '/about-us.md',
    '/llms.txt',
    '/llms-full.txt',
  ])
  assert.deepEqual(
    pathsForPage({ path: '/contact', slug: 'contact' }, { path: '/contact-us', slug: 'contact' }),
    [
      '/contact',
      '/contact/',
      '/contact-us',
      '/contact-us/',
      '/md-twin/contact',
      '/contact.md',
      '/md-twin/contact-us',
      '/contact-us.md',
      '/llms.txt',
      '/llms-full.txt',
    ],
  )
  assert.deepEqual(pathsForPage({ path: '/', slug: 'home' }), [
    '/',
    '/md-twin/index',
    '/index.md',
    '/llms.txt',
    '/llms-full.txt',
  ])
  assert.deepEqual(pathsForPage({ slug: 'home' }), [
    '/',
    '/md-twin/index',
    '/index.md',
    '/llms.txt',
    '/llms-full.txt',
  ])
  assert.deepEqual(pathsForPage({ path: '/about-us' }, { path: '/', slug: 'home' }), [
    '/about-us',
    '/about-us/',
    '/',
    '/md-twin/about-us',
    '/about-us.md',
    '/md-twin/index',
    '/index.md',
    '/llms.txt',
    '/llms-full.txt',
  ])
})

test('post revalidation includes the listing and the sitemap', () => {
  assert.deepEqual(pathsForPost({ path: '/knee-pain-notes', slug: 'knee-pain-notes' }), [
    '/knee-pain-notes',
    '/knee-pain-notes/',
    '/md-twin/knee-pain-notes',
    '/knee-pain-notes.md',
    '/llms.txt',
    '/llms-full.txt',
    '/blog',
    '/blog/',
    '/md-twin/blog',
    '/blog.md',
    '/sitemap.xml',
  ])
})

test('globals revalidate the root layout path', () => {
  assert.deepEqual(pathsForGlobal(), ['/', '/llms.txt', '/llms-full.txt'])
})

test('scheduled publish refreshes sitemap, blog, twins, and llms files', () => {
  assert.deepEqual(pathsForScheduledPublish(), [
    '/blog',
    '/blog/',
    '/md-twin/blog',
    '/blog.md',
    '/sitemap.xml',
    '/llms.txt',
    '/llms-full.txt',
  ])
  const withPost = pathsForScheduledPublish({
    path: '/non-surgical-knee-treatment-vs-waiting',
    slug: 'non-surgical-knee-treatment-vs-waiting',
  })
  for (const path of [
    '/non-surgical-knee-treatment-vs-waiting/',
    '/md-twin/non-surgical-knee-treatment-vs-waiting',
    '/non-surgical-knee-treatment-vs-waiting.md',
    '/blog/',
    '/sitemap.xml',
    '/llms.txt',
    '/llms-full.txt',
  ]) {
    assert.equal(withPost.includes(path), true, path)
  }
})

test('scheduled publish and sitemap data use a bounded time-based refresh', () => {
  const sitemap = readFileSync(join(root, 'app/sitemap.ts'), 'utf8')
  const query = readFileSync(join(root, 'lib/cms/query.ts'), 'utf8')
  const cache = readFileSync(join(root, 'lib/cms/sitemap-cache.ts'), 'utf8')
  const plugin = readFileSync(join(root, 'scheduled-publish.ts'), 'utf8')
  const cron = readFileSync(join(root, 'vercel.json'), 'utf8')
  const route = readFileSync(join(root, 'app/api/revalidate-public/route.ts'), 'utf8')

  assert.match(sitemap, /export const revalidate = 900/)
  assert.match(cache, /SITEMAP_DATA_REVALIDATE_SECONDS = 900/)
  assert.match(query, /unstable_cache/)
  assert.match(query, /tags: \['cms'\]/)
  assert.match(plugin, /schedulePublish/)
  assert.match(plugin, /revalidateScheduledPublish/)
  assert.match(plugin, /runHooks: true/)
  assert.match(cron, /\/api\/revalidate-public\//)
  assert.match(cron, /\*\/15 \* \* \* \*/)
  assert.match(route, /revalidateScheduledPublish/)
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

test('routes that read CMS content revalidate every 300 seconds', () => {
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
    'app/md-twin/[slug]/route.ts',
    'app/llms.txt/route.ts',
    'app/llms-full.txt/route.ts',
  ]

  for (const file of files) {
    const source = readFileSync(join(root, file), 'utf8')
    assert.match(source, /export const revalidate = 300/, file)
    assert.doesNotMatch(source, /revalidate = 86400/, file)
  }
})
