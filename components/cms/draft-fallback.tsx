import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import PrivacyPolicyPage from '@/app/(site)/privacy-policy/page'
import TermsPage from '@/app/(site)/terms-and-conditions/page'
import { AboutPage } from '@/components/about-page'
import { BlogPage } from '@/components/blog-page'
import { BlogPost } from '@/components/blog-post'
import { ContactPage } from '@/components/contact-page'
import { HomePage } from '@/components/home-page'
import { LegacyPage, legacyMetadata } from '@/components/legacy-page'
import { PaperworkPage } from '@/components/paperwork-page'
import { RegenerativePage } from '@/components/regenerative-page'
import { ServicePage } from '@/components/service-page'
import { ServicesPage } from '@/components/services-page'
import { SERVICES } from '@/content/services'
import { buildMetadata } from '@/lib/metadata'
import { getPostEntries, slugForPath } from '@/lib/route-map'

const SERVICE_SLUGS = new Set([
  'knee-pain',
  'neuropathy',
  'softwave-trt-treatment',
  'spinal-decompression',
  'stem-cell',
  'weight-loss',
  'whartons-jelly',
  'why-exosomes',
])

const LEGACY_SLUGS = new Set([
  'auto-injury',
  'chiropractic-care',
  'human-cellular-tissue-products-a-guide-for-healthcare-providers',
])

const BUILD_METADATA_PATHS = new Set([
  '/privacy-policy',
  '/regenerative',
  '/services',
  '/stem-cell',
  '/terms-and-conditions',
  '/whartons-jelly',
  '/why-exosomes',
])

function postSlugs(): Set<string> {
  return new Set(getPostEntries().map((entry) => slugForPath(entry.path)))
}

/**
 * Designed markup for a CMS path, matching the public page. Draft preview uses
 * this so a page draft keeps the designed layout and a post draft keeps the
 * same fallback the public route would show.
 */
export function draftFallback(cmsPath: string): ReactNode {
  const slug = cmsPath === '/' ? 'home' : cmsPath.replace(/^\/+/, '')

  if (cmsPath === '/') return <HomePage />
  if (cmsPath === '/about-us') return <AboutPage />
  if (cmsPath === '/blog') return <BlogPage />
  if (cmsPath === '/contact') return <ContactPage />
  if (cmsPath === '/patient-paperwork') return <PaperworkPage />
  if (cmsPath === '/regenerative') return <RegenerativePage />
  if (cmsPath === '/services') return <ServicesPage />
  if (cmsPath === '/privacy-policy') return <PrivacyPolicyPage />
  if (cmsPath === '/terms-and-conditions') return <TermsPage />
  if (LEGACY_SLUGS.has(slug)) return <LegacyPage slug={slug} />
  if (SERVICE_SLUGS.has(slug)) {
    return <ServicePage service={SERVICES[slug as keyof typeof SERVICES]} />
  }
  if (postSlugs().has(slug)) return <BlogPost slug={slug} />
  return null
}

export function draftMetadataFallback(cmsPath: string): Metadata {
  const slug = cmsPath === '/' ? 'home' : cmsPath.replace(/^\/+/, '')
  if (BUILD_METADATA_PATHS.has(cmsPath)) return buildMetadata(`${cmsPath}/`)
  if (draftFallback(cmsPath) != null || postSlugs().has(slug)) return legacyMetadata(slug)
  return {}
}
