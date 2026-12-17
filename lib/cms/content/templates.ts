import { normalizeCmsPath } from '@/lib/cms/path'

export const PAGE_TEMPLATES = [
  'home',
  'about',
  'contact',
  'blog',
  'regenerative',
  'services',
  'paperwork',
  'legal',
  'service',
  'legacy',
] as const

export type PageTemplate = (typeof PAGE_TEMPLATES)[number]

const BY_PATH: Record<string, PageTemplate> = {
  '/': 'home',
  '/about-us': 'about',
  '/contact': 'contact',
  '/blog': 'blog',
  '/regenerative': 'regenerative',
  '/services': 'services',
  '/patient-paperwork': 'paperwork',
  '/privacy-policy': 'legal',
  '/terms-and-conditions': 'legal',
  '/stem-cell': 'service',
  '/whartons-jelly': 'service',
  '/why-exosomes': 'service',
  '/knee-pain': 'service',
  '/neuropathy': 'service',
  '/spinal-decompression': 'service',
  '/softwave-trt-treatment': 'service',
  '/weight-loss': 'service',
  '/auto-injury': 'legacy',
  '/chiropractic-care': 'legacy',
  '/human-cellular-tissue-products-a-guide-for-healthcare-providers': 'legacy',
}

export function templateForPath(path: string): PageTemplate | null {
  return BY_PATH[normalizeCmsPath(path)] ?? null
}

export function designedPagePaths(): string[] {
  return Object.keys(BY_PATH)
}
