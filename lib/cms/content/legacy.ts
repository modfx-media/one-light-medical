import { loadPage, type MarkdownNode } from '@/lib/markdown'

export type LegacyContent = {
  h1: string
  nodes: MarkdownNode[]
}

export function legacyDefaults(slug: string): LegacyContent {
  const document = loadPage(slug)
  if (!document) {
    throw new Error(`Missing designed page ${slug}`)
  }
  return {
    h1: document.frontmatter.h1,
    nodes: document.nodes,
  }
}
