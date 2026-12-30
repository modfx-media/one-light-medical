import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { fallbackWithoutCaching, isProductionBuild, withCMS } from './safe'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')

test('a failed CMS read throws instead of returning a fallback', async () => {
  await assert.rejects(
    () => withCMS(async () => {
      throw new Error('database unreachable')
    }),
    /database unreachable/,
  )
})

test('the fallback path calls connection outside the production build', async () => {
  const previous = process.env.NEXT_PHASE
  delete process.env.NEXT_PHASE
  assert.equal(isProductionBuild(), false)
  await assert.rejects(() => fallbackWithoutCaching('designed fallback'))
  if (previous === undefined) delete process.env.NEXT_PHASE
  else process.env.NEXT_PHASE = previous
})

test('the production build returns the fallback without a request', async () => {
  const previous = process.env.NEXT_PHASE
  process.env.NEXT_PHASE = 'phase-production-build'
  assert.equal(await fallbackWithoutCaching('designed fallback'), 'designed fallback')
  if (previous === undefined) delete process.env.NEXT_PHASE
  else process.env.NEXT_PHASE = previous
})

test('cached readers throw and fallback callers opt out of the ISR cache', () => {
  const safe = readFileSync(join(root, 'lib/cms/safe.ts'), 'utf8')
  const reviews = readFileSync(join(root, 'lib/google-reviews.ts'), 'utf8')
  const sitemap = readFileSync(join(root, 'app/sitemap.ts'), 'utf8')
  const posts = readFileSync(join(root, 'lib/cms/public-posts.ts'), 'utf8')
  const slug = readFileSync(join(root, 'app/(site)/[slug]/page.tsx'), 'utf8')

  assert.match(safe, /await connection\(\)/)
  assert.match(safe, /phase-production-build/)
  assert.match(safe, /throw error/)
  assert.match(safe, /if \(!isProductionBuild\(\)\) await connection\(\)/)

  assert.match(reviews, /AbortSignal\.timeout\(PLACES_TIMEOUT_MS\)/)
  assert.match(reviews, /throw new Error/)
  assert.match(reviews, /fallbackWithoutCaching\(fallbackPayload\(\)\)/)
  assert.doesNotMatch(reviews, /return fallbackPayload\(\)/)

  assert.match(sitemap, /if \(!isProductionBuild\(\)\) throw error/)
  assert.match(posts, /throw new Error\(`public posts request failed/)
  assert.match(posts, /throw error/)
  assert.match(slug, /strict/)
})
