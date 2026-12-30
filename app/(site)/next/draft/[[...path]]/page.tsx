import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

import { CmsRoutedBody } from '@/components/cms/cms-route'
import { LivePreviewListener } from '@/components/cms/live-preview-listener'
import { pageHasRealContent } from '@/lib/cms/designed-page'
import { normalizeCmsPath, toPublicPath } from '@/lib/cms/path'
import { mergeCmsMetadata } from '@/lib/cms/merge-metadata'
import { queryDraftRoutedContentByPath } from '@/lib/cms/query'

type DraftParams = Promise<{ path?: string[] }>

/**
 * Reached only through the proxy rewrite when the draft-mode cookie is set.
 * Pages render their designed component on the public route, which ignores the
 * CMS body, so a draft page shows the same markup as the published one. Only
 * posts render the draft body here. Everything else, including a missing draft,
 * redirects to the public URL with `cms_draft=off` so the proxy serves the
 * cached page.
 */
function cmsPathFrom(segments: string[] | undefined): string {
  return normalizeCmsPath(`/${(segments ?? []).join('/')}`)
}

export async function generateMetadata({ params }: { params: DraftParams }): Promise<Metadata> {
  const cmsPath = cmsPathFrom((await params).path)
  const fallback: Metadata = { robots: { index: false, follow: false } }
  const routed = await queryDraftRoutedContentByPath(cmsPath)
  return routed ? mergeCmsMetadata(fallback, routed.doc) : fallback
}

export default async function DraftPage({ params }: { params: DraftParams }) {
  const cmsPath = cmsPathFrom((await params).path)
  const draft = await draftMode()
  const routed = draft.isEnabled ? await queryDraftRoutedContentByPath(cmsPath) : null

  if (!routed || routed.collection !== 'posts' || !pageHasRealContent(routed.doc)) {
    redirect(`${toPublicPath(cmsPath)}?cms_draft=off`)
  }

  return (
    <>
      <LivePreviewListener />
      <CmsRoutedBody path={cmsPath} routed={routed} fallback={null} />
    </>
  )
}
