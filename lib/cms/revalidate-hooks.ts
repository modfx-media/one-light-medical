import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
  GlobalAfterChangeHook,
} from 'payload'

import {
  type CmsCollection,
  revalidateCmsCache,
  revalidateGlobals,
  revalidatePageDoc,
  revalidatePostDoc,
} from '@/lib/cms/revalidate'

type CollectionHooks = NonNullable<CollectionConfig['hooks']>

function report(error: unknown) {
  console.error('[cms] revalidate hook skipped', error instanceof Error ? error.name : 'error')
}

/**
 * Pages and posts revalidate the current and previous path. Media revalidates the
 * root layout because any page can embed an upload. Faqs have no public path, so
 * they only drop the CMS tags.
 */
function contentHooks(
  _collection: CmsCollection,
  run: (doc: unknown, previous?: unknown) => Promise<void>,
): CollectionHooks {
  const afterChange: CollectionAfterChangeHook = async ({ doc, previousDoc, context }) => {
    if (!context?.disableRevalidate) {
      try {
        await run(doc, previousDoc)
      } catch (error) {
        report(error)
      }
    }
    return doc
  }
  const afterDelete: CollectionAfterDeleteHook = async ({ doc, context }) => {
    if (!context?.disableRevalidate) {
      try {
        await run(doc)
      } catch (error) {
        report(error)
      }
    }
    return doc
  }
  return { afterChange: [afterChange], afterDelete: [afterDelete] }
}

export const pageRevalidateHooks = contentHooks('pages', revalidatePageDoc)

export const postRevalidateHooks = contentHooks('posts', revalidatePostDoc)

export const mediaRevalidateHooks = contentHooks('media', () =>
  revalidateCmsCache(['/'], { layout: true, collection: 'media' }),
)

export const faqRevalidateHooks = contentHooks('faqs', () =>
  revalidateCmsCache([], { collection: 'faqs' }),
)

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = async ({ context }) => {
  if (context?.disableRevalidate) return
  try {
    await revalidateGlobals()
  } catch (error) {
    report(error)
  }
}

export const globalRevalidateHooks = {
  afterChange: [revalidateGlobalAfterChange],
}
