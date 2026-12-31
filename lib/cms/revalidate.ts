import { pathsForGlobal, pathsForPage, pathsForPost } from '@/lib/cms/revalidate-targets'

type CacheModule = {
  revalidatePath: (path: string, type?: 'layout' | 'page') => void
  revalidateTag: (tag: string, profile?: string) => void
}

/**
 * Payload hooks also run from the import CLI, where Next has no static
 * generation store. Missing that context must not fail an admin save.
 */
export async function revalidateCmsCache(
  paths: readonly string[],
  options?: { layout?: boolean },
): Promise<void> {
  if (!process.env.NEXT_RUNTIME) return

  try {
    const { revalidatePath, revalidateTag } = (await import('next/cache')) as CacheModule
    if (process.env.CMS_REVALIDATE_LOG === '1') {
      console.info('[cms] revalidate', [...new Set(paths.filter((path) => path.length > 0))].join(' '))
    }
    for (const path of [...new Set(paths.filter((path) => path.length > 0))]) {
      try {
        if (options?.layout) revalidatePath(path, 'layout')
        else revalidatePath(path)
      } catch (error) {
        console.error('[cms] revalidatePath skipped', error instanceof Error ? error.name : 'error')
      }
    }
    try {
      revalidateTag('cms', 'max')
    } catch (error) {
      console.error('[cms] revalidateTag skipped', error instanceof Error ? error.name : 'error')
    }
  } catch (error) {
    console.error('[cms] revalidate skipped', error instanceof Error ? error.name : 'error')
  }
}

export async function revalidatePageDoc(doc: unknown, previous?: unknown): Promise<void> {
  await revalidateCmsCache(pathsForPage(doc, previous))
}

export async function revalidatePostDoc(doc: unknown, previous?: unknown): Promise<void> {
  await revalidateCmsCache(pathsForPost(doc, previous))
}

export async function revalidateGlobals(): Promise<void> {
  await revalidateCmsCache(pathsForGlobal(), { layout: true })
}

export async function revalidateScheduledPublish(doc?: unknown): Promise<void> {
  const { pathsForScheduledPublish } = await import('@/lib/cms/revalidate-targets')
  await revalidateCmsCache(pathsForScheduledPublish(doc))
}
