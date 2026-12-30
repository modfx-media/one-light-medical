import { connection } from 'next/server'

const CMS_TIMEOUT_MS = 4000

export function isProductionBuild(): boolean {
  return process.env.NEXT_PHASE === 'phase-production-build'
}

/**
 * Public CMS reads must not hang a page or the build. The timer rejects the
 * race; the original promise is still caught so a late failure is not unhandled.
 * Failures throw so a cached caller cannot store the error as a successful read.
 */
export async function withCMS<T>(fn: () => Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const pending = fn()
  void pending.catch(() => {})

  try {
    return await Promise.race([
      pending,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error('cms timeout')), CMS_TIMEOUT_MS)
      }),
    ])
  } catch (error) {
    if (error instanceof Error && error.message === 'cms timeout') {
      console.error('[cms] timed out')
    } else {
      console.error('[cms]', error instanceof Error ? error.name : 'error')
    }
    throw error
  } finally {
    if (timer) clearTimeout(timer)
  }
}

/**
 * A designed fallback may be shown, but it must not be written into the ISR
 * cache. `connection()` makes this render dynamic. During ISR regeneration that
 * dynamic render fails, and Next keeps serving the last good page.
 *
 * `next build` has no request, so the fallback is returned directly and the
 * build can finish while the database is unreachable. Route `revalidate` is a
 * static export, so that build-time fallback keeps the route's normal window
 * and is replaced by the existing on-demand revalidation hooks.
 */
export async function fallbackWithoutCaching<T>(fallback: T): Promise<T> {
  if (!isProductionBuild()) await connection()
  return fallback
}
