import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound, redirect } from 'next/navigation'

import { CmsRoutedBody } from '@/components/cms/cms-route'
import { draftFallback, draftMetadataFallback } from '@/components/cms/draft-fallback'
import { LivePreviewListener } from '@/components/cms/live-preview-listener'
import { childrenAreDesigned, selectRoutedBody } from '@/lib/cms/designed-page'
import { metadataFromRouted } from '@/lib/cms/metadata'
import { normalizeCmsPath, toPublicPath } from '@/lib/cms/path'
import { queryDraftRoutedContentByPath } from '@/lib/cms/query'

export const dynamic = 'force-dynamic'

type DraftParams = Promise<{ path?: string[] }>

/**
 * Reached only through the proxy rewrite when the draft-mode cookie is set.
 * Public pages never call draftMode(). This route checks it, renders the draft
 * with the same designed-or-generic choice as the public page, and redirects to
 * `<path>?cms_draft=off` when draft mode is off or no draft document exists.
 */
function cmsPathFrom(segments: string[] | undefined): string {
  return normalizeCmsPath(`/${(segments ?? []).join('/')}`)
}

export async function generateMetadata({ params }: { params: DraftParams }): Promise<Metadata> {
  const cmsPath = cmsPathFrom((await params).path)
  const hidden: Metadata = { robots: { index: false, follow: false } }
  if (!(await draftMode()).isEnabled) return hidden
  let routed = null
  try {
    routed = await queryDraftRoutedContentByPath(cmsPath)
  } catch {
    return hidden
  }
  if (!routed) return hidden
  return {
    ...metadataFromRouted(cmsPath, draftMetadataFallback(cmsPath), routed),
    robots: { index: false, follow: false },
  }
}

export default async function DraftPage({ params }: { params: DraftParams }) {
  const cmsPath = cmsPathFrom((await params).path)
  const draft = await draftMode()
  let routed = null
  if (draft.isEnabled) {
    try {
      routed = await queryDraftRoutedContentByPath(cmsPath)
    } catch {
      routed = null
    }
  }

  if (!routed) redirect(`${toPublicPath(cmsPath)}?cms_draft=off`)

  const fallback = draftFallback(cmsPath)
  const body = selectRoutedBody({
    hasDesignedPage: childrenAreDesigned(fallback),
    routed,
  })

  if (body === 'none') notFound()

  return (
    <>
      <LivePreviewListener />
      {body === 'generic' ? (
        <CmsRoutedBody path={cmsPath} routed={routed} fallback={fallback} />
      ) : (
        fallback
      )}
    </>
  )
}
