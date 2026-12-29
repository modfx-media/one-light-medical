import assert from 'node:assert/strict'
import test from 'node:test'

import {
  htmlPathFromTwinSlug,
  isCanonicalTwinPath,
  isUnsafeRequestPath,
  twinPathFromHtmlPath,
} from './paths'

test('home twins to /index.md and other pages drop the trailing slash', () => {
  assert.equal(twinPathFromHtmlPath('/'), '/index.md')
  assert.equal(twinPathFromHtmlPath('/about-us/'), '/about-us.md')
  assert.equal(htmlPathFromTwinSlug('index'), '/')
  assert.equal(htmlPathFromTwinSlug('about-us'), '/about-us/')
  assert.equal(htmlPathFromTwinSlug('About-us'), null)
  assert.equal(htmlPathFromTwinSlug('../x'), null)
})

test('only canonical twin paths are accepted', () => {
  assert.equal(isCanonicalTwinPath('/index.md'), true)
  assert.equal(isCanonicalTwinPath('/about-us.md'), true)
  assert.equal(isCanonicalTwinPath('/about-us.md/'), false)
  assert.equal(isCanonicalTwinPath('/about-us/.md'), false)
  assert.equal(isCanonicalTwinPath('/INDEX.md'), false)
  assert.equal(isCanonicalTwinPath('/about-us.MD'), false)
})

test('path traversal and encoded separators are rejected', () => {
  assert.equal(isUnsafeRequestPath('/about-us.md'), false)
  assert.equal(isUnsafeRequestPath('/../x.md'), true)
  assert.equal(isUnsafeRequestPath('/%2e%2e/x.md'), true)
  assert.equal(isUnsafeRequestPath('/foo%2fbar.md'), true)
  assert.equal(isUnsafeRequestPath('/foo\\bar.md'), true)
  assert.equal(isUnsafeRequestPath('/foo//bar.md'), true)
})
