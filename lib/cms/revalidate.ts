import { pathsForGlobal, pathsForPage, pathsForPost } from '@/lib/cms/revalidate-targets'

type CacheModule = {
  revalidatePath: (path: string, type?: 'layout' | 'page') => void
  revalidateTag: (tag: string, profile: string) => void
}

export type CmsCollection = 'pages' | 'posts' | 'media' | 'faqs'

/**
 * Payload hooks also run from the import CLI, where Next has no static
 * generation store. Missing that context must not fail an admin save.
 */
export async function revalidateCmsCache(
  paths: readonly string[],
  options?: { layout?: boolean; collection?: CmsCollection },
): Promise<void> {
  if (!process.env.NEXT_RUNTIME) return

  try {
    const { revalidatePath, revalidateTag } = (await import('next/cache')) as CacheModule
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
    if (options?.collection) {
      try {
        revalidateTag(`cms:${options.collection}`, 'max')
      } catch (error) {
        console.error('[cms] revalidateTag skipped', error instanceof Error ? error.name : 'error')
      }
    }
  } catch (error) {
    console.error('[cms] revalidate skipped', error instanceof Error ? error.name : 'error')
  }
}

export async function revalidatePageDoc(doc: unknown, previous?: unknown): Promise<void> {
  await revalidateCmsCache(pathsForPage(doc, previous), { collection: 'pages' })
}

export async function revalidatePostDoc(doc: unknown, previous?: unknown): Promise<void> {
  await revalidateCmsCache(pathsForPost(doc, previous), { collection: 'posts' })
}

export async function revalidateGlobals(): Promise<void> {
  await revalidateCmsCache(pathsForGlobal(), { layout: true })
}
