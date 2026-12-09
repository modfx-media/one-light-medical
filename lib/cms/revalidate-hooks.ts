import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

import { revalidateGlobals, revalidatePageDoc, revalidatePostDoc } from '@/lib/cms/revalidate'

function report(error: unknown) {
  console.error('[cms] revalidate hook skipped', error instanceof Error ? error.name : 'error')
}

export const revalidatePageAfterChange: CollectionAfterChangeHook = async ({ doc, previousDoc }) => {
  try {
    await revalidatePageDoc(doc, previousDoc)
  } catch (error) {
    report(error)
  }
}

export const revalidatePageAfterDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  try {
    await revalidatePageDoc(doc)
  } catch (error) {
    report(error)
  }
}

export const revalidatePostAfterChange: CollectionAfterChangeHook = async ({ doc, previousDoc }) => {
  try {
    await revalidatePostDoc(doc, previousDoc)
  } catch (error) {
    report(error)
  }
}

export const revalidatePostAfterDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  try {
    await revalidatePostDoc(doc)
  } catch (error) {
    report(error)
  }
}

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = async () => {
  try {
    await revalidateGlobals()
  } catch (error) {
    report(error)
  }
}

export const pageRevalidateHooks = {
  afterChange: [revalidatePageAfterChange],
  afterDelete: [revalidatePageAfterDelete],
}

export const postRevalidateHooks = {
  afterChange: [revalidatePostAfterChange],
  afterDelete: [revalidatePostAfterDelete],
}

export const globalRevalidateHooks = {
  afterChange: [revalidateGlobalAfterChange],
}
