import type { Metadata } from 'next'

import { twinAbsoluteUrl } from '@/lib/ai-layer/paths'

/** Invisible alternate link so crawlers can find the Markdown twin. */
export function withMarkdownAlternate(path: string, metadata: Metadata): Metadata {
  const href = twinAbsoluteUrl(path)
  const types = {
    ...(metadata.alternates?.types ?? {}),
    'text/markdown': href,
  }
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types,
    },
  }
}
