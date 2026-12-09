import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/collections/access'
import {
  ContentBlock,
  CtaBlock,
  HeroBlock,
  MediaBlock,
  routingFields,
  seoControlFields,
} from '@/collections/fields'
import { pageContentField } from '@/collections/page-content'
import { previewFromPath } from '@/lib/cms/preview'
import { pageRevalidateHooks } from '@/lib/cms/revalidate-hooks'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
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
      name: 'body',
      type: 'richText',
    },
    pageContentField,
    {
      name: 'layout',
      type: 'blocks',
      blocks: [HeroBlock, ContentBlock, MediaBlock, CtaBlock],
    },
    ...routingFields,
    ...seoControlFields,
  ],
  hooks: pageRevalidateHooks,
  versions: {
    drafts: {
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
