import type { ReactNode } from 'react'

import { RenderRoutedContent } from '@/components/cms/render-routed-content'
import { JsonLd } from '@/components/json-ld'
import { childrenAreDesigned, selectRoutedBody } from '@/lib/cms/designed-page'
import { queryRoutedContentByPath, type RoutedContent } from '@/lib/cms/query'
import { getPageSchema, schemaSourceFromRouted } from '@/lib/schema'

/**
 * Public overlay. It reads only published docs and never touches draft mode, so
 * the page stays statically cached. Drafts render from the draft route.
 */
export async function CMSRoute({
  path,
  children,
}: {
  path: string
  children: ReactNode
}) {
  const routed = await queryRoutedContentByPath(path)

  // Designed pages always render `children`. A published doc contributes
  // title, description, and canonical through generateMetadata. Posts with
  // a body still use the generic article renderer.
  const body = selectRoutedBody({
    hasDesignedPage: childrenAreDesigned(children),
    routed,
  })

  if (body !== 'generic' || !routed) return <>{children}</>

  return <CmsRoutedBody path={path} routed={routed} fallback={children} />
}

export function CmsRoutedBody({
  path,
  routed,
  fallback,
}: {
  path: string
  routed: RoutedContent
  fallback: ReactNode
}) {
  // The designed fallback is what normally emits page JSON-LD. The generic
  // renderer replaces that fallback, so CMS-rendered routes would otherwise
  // ship with no page graph.
  const graphs = getPageSchema(path, schemaSourceFromRouted(routed))

  return (
    <>
      {graphs.length > 0 ? <JsonLd graphs={graphs} /> : null}
      <RenderRoutedContent
        doc={routed.doc}
        fallback={fallback}
        cover={routed.collection === 'posts'}
      />
    </>
  )
}
