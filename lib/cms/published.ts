import type { Where } from 'payload'

export type StatusDoc = {
  _status?: string | null
}

/**
 * Payload 3 keeps a draft as a normal row with `_status: 'draft'`.
 * `draft: false` still returns that row, and the local API defaults to
 * `overrideAccess: true`, which skips the access rule. Public reads have to
 * ask for published docs themselves.
 */
export function publicFindArgs(draft: boolean, where?: Where): {
  draft: boolean
  overrideAccess: boolean
  where: Where
} {
  if (draft) {
    return {
      draft: true,
      overrideAccess: true,
      where: where ?? {},
    }
  }

  const published: Where = { _status: { equals: 'published' } }
  return {
    draft: false,
    overrideAccess: false,
    where: where ? { and: [where, published] } : published,
  }
}

/**
 * Last gate before a document can affect public HTML.
 * Draft mode and live preview keep drafts. A missing `_status` is a
 * collection or global that has no draft versions, so it stays visible.
 * An explicit non-published status, including `'draft'`, does not.
 */
export function visibleToPublic<T extends StatusDoc>(doc: T | null | undefined, draft: boolean): T | null {
  if (!doc) return null
  if (draft) return doc
  if (doc._status == null || doc._status === '') return doc
  return doc._status === 'published' ? doc : null
}
