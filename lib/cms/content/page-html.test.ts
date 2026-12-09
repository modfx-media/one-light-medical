import assert from 'node:assert/strict'
import { createElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { prerender } from 'react-dom/static'
import test from 'node:test'

import { AboutPage } from '@/components/about-page'
import { ContactPage } from '@/components/contact-page'
import { HomePage } from '@/components/home-page'
import { LegacyPage } from '@/components/legacy-page'
import { PrivacyBody, TermsBody } from '@/components/legal-bodies'
import { PaperworkPage } from '@/components/paperwork-page'
import { RegenerativePage } from '@/components/regenerative-page'
import { ServicePage } from '@/components/service-page'
import { ServicesPage } from '@/components/services-page'
import { SERVICES } from '@/content/services'
import { aboutContent } from '@/lib/cms/content/about'
import { contactContent } from '@/lib/cms/content/contact'
import { applyPageContent } from '@/lib/cms/content/get-page-content'
import { homeContent } from '@/lib/cms/content/home'
import { legacyDefaults } from '@/lib/cms/content/legacy'
import { privacyContent, termsContent } from '@/lib/cms/content/legal'
import { pageContentForPath } from '@/lib/cms/content/page-defaults'
import { paperworkContent } from '@/lib/cms/content/paperwork'
import { regenerativeContent } from '@/lib/cms/content/regenerative'
import { servicesHubContent } from '@/lib/cms/content/services-hub'
import { designedPagePaths } from '@/lib/cms/content/templates'

async function htmlOf(node: ReactNode) {
  try {
    return renderToStaticMarkup(node)
  } catch {
    const { prelude } = await prerender(node)
    const reader = prelude.getReader()
    const chunks: Buffer[] = []
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      chunks.push(Buffer.from(value))
    }
    return Buffer.concat(chunks).toString('utf8')
  }
}

test('every designed route has draft export fields', () => {
  for (const path of designedPagePaths()) {
    const content = pageContentForPath(path)
    assert.ok(content, path)
    assert.equal(typeof content.template, 'string', path)
    assert.ok(content[content.template], path)
  }
})

test('a draft page does not change the public render', async () => {
  const content = pageContentForPath('/')
  const draft = applyPageContent(homeContent, { _status: 'draft', pageContent: content }, false)
  assert.equal(draft, homeContent)
  const empty = await htmlOf(createElement(HomePage, {}))
  const ignored = await htmlOf(createElement(HomePage, { content: draft }))
  assert.equal(ignored, empty)
  const publishedEmpty = applyPageContent(
    homeContent,
    { _status: 'published', pageContent: { template: 'home', home: {} } },
    false,
  )
  const blank = await htmlOf(createElement(HomePage, { content: publishedEmpty }))
  assert.equal(blank, empty)
})

test('exported designed content renders the same HTML as an empty CMS', async () => {
  const cases: Array<[string, unknown, (content: never) => ReactNode, () => ReactNode]> = [
    ['/', homeContent, (content) => createElement(HomePage, { content }), () => createElement(HomePage, {})],
    ['/about-us', aboutContent, (content) => createElement(AboutPage, { content }), () => createElement(AboutPage, {})],
    ['/contact', contactContent, (content) => createElement(ContactPage, { content }), () => createElement(ContactPage, {})],
    ['/patient-paperwork', paperworkContent, (content) => createElement(PaperworkPage, { content }), () => createElement(PaperworkPage, {})],
    ['/regenerative', regenerativeContent, (content) => createElement(RegenerativePage, { content }), () => createElement(RegenerativePage, {})],
    ['/services', servicesHubContent, (content) => createElement(ServicesPage, { content }), () => createElement(ServicesPage, {})],
    ['/privacy-policy', privacyContent, (content) => createElement(PrivacyBody, { content }), () => createElement(PrivacyBody, {})],
    ['/terms-and-conditions', termsContent, (content) => createElement(TermsBody, { content }), () => createElement(TermsBody, {})],
  ]

  for (const [path, defaults, withContent, plain] of cases) {
    const wrapped = pageContentForPath(path)
    const merged = applyPageContent(defaults, { _status: 'published', pageContent: wrapped }, false)
    const exported = await htmlOf(withContent(merged as never))
    const designed = await htmlOf(plain())
    assert.equal(exported, designed, path)
  }

  for (const [slug, service] of Object.entries(SERVICES)) {
    const path = `/${slug}`
    const wrapped = pageContentForPath(path)
    const merged = applyPageContent(service, { _status: 'published', pageContent: wrapped }, false)
    const exported = renderToStaticMarkup(createElement(ServicePage, { service: merged }))
    const designed = renderToStaticMarkup(createElement(ServicePage, { service }))
    assert.equal(exported, designed, path)
  }

  for (const slug of [
    'auto-injury',
    'chiropractic-care',
    'human-cellular-tissue-products-a-guide-for-healthcare-providers',
  ]) {
    const path = `/${slug}`
    const defaults = legacyDefaults(slug)
    const wrapped = pageContentForPath(path)
    const merged = applyPageContent(defaults, { _status: 'published', pageContent: wrapped }, false)
    const exported = renderToStaticMarkup(createElement(LegacyPage, { slug, content: merged as never }))
    const designed = renderToStaticMarkup(createElement(LegacyPage, { slug }))
    assert.equal(exported, designed, path)
  }
})
