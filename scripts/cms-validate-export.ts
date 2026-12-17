import { readFileSync } from 'node:fs'
import path from 'node:path'

import { templateForPath } from '../lib/cms/content/templates'
import { cmsPathFromSlug, toPublicPath } from '../lib/cms/path'
import { getRouteMap, slugForPath } from '../lib/route-map'
import { SITE_URL } from '../lib/site'

type ExportFile = {
  version: number
  records: Array<{
    collection: string
    legacyId?: string
    sourceUrl?: string
    data?: {
      path?: string
      _status?: string
      pageContent?: { template?: string } & Record<string, unknown>
    }
  }>
}

function main() {
  const file = path.join(process.cwd(), 'data', 'content-export.json')
  const exported = JSON.parse(readFileSync(file, 'utf8')) as ExportFile

  if (exported.version !== 1) {
    throw new Error(`Unexpected export version ${exported.version}`)
  }

  const covered = new Set<string>()
  for (const record of exported.records) {
    if (record.collection !== 'pages' && record.collection !== 'posts') continue
    if (record.sourceUrl) {
      covered.add(record.sourceUrl)
      continue
    }
    if (record.data?.path) {
      covered.add(`${SITE_URL}${toPublicPath(record.data.path)}`)
    }
  }

  const missing: string[] = []
  for (const entry of getRouteMap()) {
    const url = `${SITE_URL}${entry.path}`
    const alt = `${SITE_URL}${toPublicPath(cmsPathFromSlug(slugForPath(entry.path)))}`
    if (!covered.has(url) && !covered.has(alt)) missing.push(entry.path)
  }

  if (missing.length > 0) {
    console.error(`Export is missing ${missing.length} sitemap paths:`)
    for (const item of missing) console.error(`  ${item}`)
    process.exit(1)
  }

  const pageProblems: string[] = []
  const pages = exported.records.filter((record) => record.collection === 'pages')
  for (const record of pages) {
    const label = record.legacyId || record.data?.path || record.sourceUrl || 'page'
    if (record.data?._status !== 'draft') pageProblems.push(`${label} is not a draft`)
    const content = record.data?.pageContent
    const expected = record.data?.path ? templateForPath(record.data.path) : null
    if (!expected) {
      pageProblems.push(`${label} has no designed template`)
      continue
    }
    if (!content || content.template !== expected) {
      pageProblems.push(`${label} pageContent.template is not ${expected}`)
      continue
    }
    const slice = content[expected]
    if (!slice || typeof slice !== 'object') pageProblems.push(`${label} is missing ${expected} fields`)
  }

  const designed = getRouteMap().filter((entry) => entry.type === 'page')
  if (pages.length < designed.length) {
    pageProblems.push(`expected ${designed.length} page drafts, found ${pages.length}`)
  }

  if (pageProblems.length > 0) {
    console.error(`Export page content failed ${pageProblems.length} checks:`)
    for (const item of pageProblems) console.error(`  ${item}`)
    process.exit(1)
  }

  console.log(`Export covers all ${getRouteMap().length} sitemap paths`)
  console.log(`Export has ${pages.length} page drafts with designed fields`)
}

main()
