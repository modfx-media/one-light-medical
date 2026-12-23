import { draftMode } from 'next/headers'

import { deepMerge } from '@/lib/cms/content/merge'
import { templateForPath, type PageTemplate } from '@/lib/cms/content/templates'
import { visibleToPublic } from '@/lib/cms/published'
import { queryRoutedContentByPath } from '@/lib/cms/query'

type ContentDoc = {
  _status?: string | null
  pageContent?: Record<string, unknown> | null
}

/**
 * Published page fields over the designed defaults. Draft rows, including a
 * full draft import, do not change public HTML. Draft mode and live preview
 * still merge the draft. Empty CMS fields keep the default.
 */
export function applyPageContent<T>(defaults: T, doc: ContentDoc | null | undefined, draft: boolean): T {
  const visible = visibleToPublic(doc, draft)
  if (!visible?.pageContent) return defaults
  const content = visible.pageContent
  const template = typeof content.template === 'string' ? content.template : ''
  const slice = content[template]
  if (!slice || typeof slice !== 'object') return defaults
  return deepMerge(defaults, slice)
}

export async function getPageContent<T>(path: string, defaults: T): Promise<T> {
  const template: PageTemplate | null = templateForPath(path)
  if (!template) return defaults

  let draft = false
  try {
    draft = (await draftMode()).isEnabled
  } catch {
    draft = false
  }

  const routed = await queryRoutedContentByPath(path)
  if (!routed || routed.collection !== 'pages') return defaults
  const doc = routed.doc as ContentDoc & { pageContent?: Record<string, unknown> | null }
  if (doc.pageContent && doc.pageContent.template && doc.pageContent.template !== template) {
    return defaults
  }
  return applyPageContent(defaults, doc, draft)
}
