const CMS_TIMEOUT_MS = 4000

/**
 * Public CMS reads must not hang a page or the build. The timer rejects the
 * race; the original promise is still caught so a late failure is not unhandled.
 */
export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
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
    return fallback
  } finally {
    if (timer) clearTimeout(timer)
  }
}
