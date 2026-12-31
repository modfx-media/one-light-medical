import type { CollectionConfig } from 'payload'

import { adminOnly, adminOrPublisher, editorOrPublished } from '@/collections/access'
import {
  ContentBlock,
  CtaBlock,
  HeroBlock,
  MediaBlock,
  routingFields,
  seoControlFields,
} from '@/collections/fields'
import { previewFromPath } from '@/lib/cms/preview'
import { postRevalidateHooks } from '@/lib/cms/revalidate-hooks'

export const Posts: CollectionConfig = {
  slug: 'posts',
  access: {
    create: adminOrPublisher,
    delete: adminOnly,
    read: editorOrPublished,
    readVersions: adminOrPublisher,
    update: adminOrPublisher,
  },
  admin: {
    defaultColumns: ['title', 'path', 'updatedAt'],
    livePreview: {
      url: ({ data }) => previewFromPath(data?.path, data?.slug),
    },
    preview: (data) => previewFromPath(data?.path, data?.slug),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'h1',
      type: 'text',
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'body',
      type: 'richText',
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [HeroBlock, ContentBlock, MediaBlock, CtaBlock],
    },
    ...routingFields,
    ...seoControlFields,
  ],
  hooks: postRevalidateHooks,
  versions: {
    drafts: {
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
