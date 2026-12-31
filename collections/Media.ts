import type { CollectionConfig } from 'payload'

import { adminOnly, adminOrPublisher } from '@/collections/access'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    create: adminOrPublisher,
    delete: adminOnly,
    read: () => true,
    update: adminOnly,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
  ],
  upload: true,
}
