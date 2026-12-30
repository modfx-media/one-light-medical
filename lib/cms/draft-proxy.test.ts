import assert from 'node:assert/strict'
import test from 'node:test'

import { NextRequest } from 'next/server'

import { config, proxy } from '../../proxy'

function request(path: string, cookie?: string) {
  const headers = cookie ? { cookie: `__prerender_bypass=${cookie}` } : undefined
  return new NextRequest(`https://onelightmedical.com${path}`, { headers })
}

function rewrittenTo(response: Response) {
  return response.headers.get('x-middleware-rewrite')
}

test('draft-mode cookie rewrites public pages to the draft route', () => {
  const response = proxy(request('/knee-pain/', 'secret'))
  assert.equal(rewrittenTo(response), 'https://onelightmedical.com/next/draft/knee-pain/')
  assert.equal(rewrittenTo(proxy(request('/', 'secret'))), 'https://onelightmedical.com/next/draft')
})

test('requests without the cookie or with cms_draft=off stay on the cached page', () => {
  assert.equal(rewrittenTo(proxy(request('/knee-pain/'))), null)
  assert.equal(rewrittenTo(proxy(request('/knee-pain/?cms_draft=off', 'secret'))), null)
})

test('the matcher leaves admin, api, assets and the preview routes alone', () => {
  const pattern = new RegExp(`^${(config.matcher[0] as string).replace(/^\//, '\\/')}$`)
  assert.match('/knee-pain/', pattern)
  assert.match('/', pattern)
  for (const path of ['/admin', '/admin/collections/pages', '/api/graphql', '/_next/static/x.js', '/next/preview', '/sitemap.xml', '/logo.png']) {
    assert.doesNotMatch(path, pattern, path)
  }
})
