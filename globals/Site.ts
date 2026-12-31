import type { GlobalConfig } from 'payload'

import { adminOnly } from '@/collections/access'
import { globalRevalidateHooks } from '@/lib/cms/revalidate-hooks'

// These globals have no draft versions, so they have no `_status` column.
// Public read stays open. A later draft-enabled global must use
// authenticatedOrPublished, and any public findGlobal must drop a doc whose
// `_status` is not `published` (see visibleToPublic). Designed header, footer,
// and settings stay in the components until a published global is wired in.

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
    update: adminOnly,
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'navItems',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
        },
        {
          name: 'href',
          type: 'text',
        },
      ],
    },
  ],
  hooks: globalRevalidateHooks,
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
    update: adminOnly,
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'quickLinks',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
        },
        {
          name: 'href',
          type: 'text',
        },
      ],
    },
    {
      name: 'serviceLinks',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
        },
        {
          name: 'href',
          type: 'text',
        },
      ],
    },
  ],
  hooks: globalRevalidateHooks,
}

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
    update: adminOnly,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'email',
      type: 'text',
    },
    {
      name: 'address',
      type: 'textarea',
    },
  ],
  hooks: globalRevalidateHooks,
}
