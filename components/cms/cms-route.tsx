import { draftMode } from 'next/headers'
import type { ReactNode } from 'react'

import { LivePreviewListener } from '@/components/cms/live-preview-listener'
import { RenderRoutedContent } from '@/components/cms/render-routed-content'
import { JsonLd } from '@/components/json-ld'
import { childrenAreDesigned, selectRoutedBody } from '@/lib/cms/designed-page'
import { queryRoutedContentByPath } from '@/lib/cms/query'
import { getPageSchema, schemaSourceFromRouted } from '@/lib/schema'

export async function CMSRoute({
  path,
  children,
}: {
  path: string
  children: ReactNode
}) {
  const [routed, draft] = await Promise.all([queryRoutedContentByPath(path), draftMode()])

  // Designed pages always render `children`. A published doc contributes
  // title, description, and canonical through generateMetadata. Posts with
  // a body still use the generic article renderer.
  const body = selectRoutedBody({
    hasDesignedPage: childrenAreDesigned(children),
    routed,
  })

  if (body !== 'generic' || !routed) {
    return (
      <>
        {draft.isEnabled && routed ? <LivePreviewListener /> : null}
        {children}
      </>
    )
  }

  // The designed fallback is what normally emits page JSON-LD. The generic
  // renderer replaces that fallback, so CMS-rendered routes would otherwise
  // ship with no page graph.
  const graphs =
    routed.collection === 'posts'
      ? getPageSchema(path, schemaSourceFromRouted(routed))
      : getPageSchema(path, schemaSourceFromRouted(routed))

  return (
    <>
      {draft.isEnabled ? <LivePreviewListener /> : null}
      {graphs.length > 0 ? <JsonLd graphs={graphs} /> : null}
      <RenderRoutedContent
        doc={routed.doc}
        fallback={children}
        cover={routed.collection === 'posts'}
      />
    </>
  )
}
