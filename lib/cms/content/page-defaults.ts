import { SERVICES, type ServiceSlug } from '@/content/services'

import { aboutContent } from '@/lib/cms/content/about'
import { blogContent } from '@/lib/cms/content/blog'
import { contactContent } from '@/lib/cms/content/contact'
import { homeContent } from '@/lib/cms/content/home'
import { legacyDefaults } from '@/lib/cms/content/legacy'
import { privacyContent, termsContent } from '@/lib/cms/content/legal'
import { paperworkContent } from '@/lib/cms/content/paperwork'
import { regenerativeContent } from '@/lib/cms/content/regenerative'
import { servicesHubContent } from '@/lib/cms/content/services-hub'
import { templateForPath, type PageTemplate } from '@/lib/cms/content/templates'
import { normalizeCmsPath } from '@/lib/cms/path'
import { toPayload } from '@/lib/cms/content/merge'

export function defaultsForPath(path: string): unknown {
  const template = templateForPath(path)
  const slug = normalizeCmsPath(path).replace(/^\//, '')
  switch (template) {
    case 'home':
      return homeContent
    case 'about':
      return aboutContent
    case 'contact':
      return contactContent
    case 'blog':
      return blogContent
    case 'regenerative':
      return regenerativeContent
    case 'services':
      return servicesHubContent
    case 'paperwork':
      return paperworkContent
    case 'legal':
      return slug === 'terms-and-conditions' ? termsContent : privacyContent
    case 'service':
      return SERVICES[slug as ServiceSlug]
    case 'legacy':
      return legacyDefaults(slug)
    default:
      return null
  }
}

export function pageContentForPath(path: string): { template: PageTemplate; [key: string]: unknown } | null {
  const template = templateForPath(path)
  const defaults = defaultsForPath(path)
  if (!template || defaults == null) return null
  return {
    template,
    [template]: toPayload(defaults),
  }
}
