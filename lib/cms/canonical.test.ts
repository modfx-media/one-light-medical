import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { mergeCmsMetadata, selfCanonicalHref, withSelfCanonical } from './merge-metadata'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')

test('self canonical uses the public trailing-slash URL', () => {
  assert.equal(selfCanonicalHref('/'), 'https://onelightmedical.com/')
  assert.equal(selfCanonicalHref('/body-composition-analysis'), 'https://onelightmedical.com/body-composition-analysis/')
  assert.equal(selfCanonicalHref('/contact/'), 'https://onelightmedical.com/contact/')
})

test('empty canonicalUrl still gets a self-referencing canonical', () => {
  const fallback = {}
  const merged = mergeCmsMetadata(fallback, {
    id: 1,
    path: '/body-composition-analysis',
    canonicalUrl: null,
    meta: { title: 'How Body Composition Testing Supports Health Goals' },
  })
  assert.equal(merged.alternates?.canonical, undefined)
  const withCanonical = withSelfCanonical('/body-composition-analysis', merged)
  assert.equal(
    withCanonical.alternates?.canonical,
    'https://onelightmedical.com/body-composition-analysis/',
  )
  assert.equal(
    withCanonical.openGraph && !Array.isArray(withCanonical.openGraph)
      ? withCanonical.openGraph.url
      : undefined,
    'https://onelightmedical.com/body-composition-analysis/',
  )
})

test('an editor canonical is kept and a harvested fallback canonical is kept', () => {
  const harvested = {
    alternates: { canonical: 'https://onelightmedical.com/contact/' },
    openGraph: { url: 'https://onelightmedical.com/contact/' },
  }
  assert.equal(withSelfCanonical('/contact', harvested), harvested)

  const editor = mergeCmsMetadata(harvested, {
    id: 2,
    canonicalUrl: 'https://onelightmedical.com/contact/',
    meta: {},
  })
  const kept = withSelfCanonical('/contact', editor)
  assert.equal(kept.alternates?.canonical, 'https://onelightmedical.com/contact/')
})

test('cmsMetadata always applies the default self canonical', () => {
  const source = readFileSync(join(root, 'lib/cms/metadata.ts'), 'utf8')
  assert.match(source, /withSelfCanonical\(path, fallback\)/)
  assert.match(source, /withMarkdownAlternate\(path, withSelfCanonical\(path, withImage\)\)/)
})
