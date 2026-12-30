import type { CollectionConfig } from 'payload'

import { mediaRevalidateHooks } from '@/lib/cms/revalidate-hooks'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
  ],
  hooks: mediaRevalidateHooks,
  upload: true,
}
