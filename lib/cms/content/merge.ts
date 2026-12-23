function isEmpty(value: unknown): boolean {
  if (value == null) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  return false
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

/**
 * Copy CMS values over designed defaults. Blank strings, nulls, and empty
 * arrays keep the default. Payload array rows shaped `{ text }` fill string
 * lists. Keys the default does not have, including Payload `id`s, are ignored.
 */
export function deepMerge<T>(defaults: T, override: unknown): T {
  if (isEmpty(override)) return defaults

  if (typeof defaults === 'string') {
    if (typeof override === 'string') return (override.trim() ? override : defaults) as T
    if (isRecord(override) && typeof override.text === 'string') {
      return (override.text.trim() ? override.text : defaults) as T
    }
    return defaults
  }

  if (typeof defaults === 'number' || typeof defaults === 'boolean') {
    return typeof override === typeof defaults ? (override as T) : defaults
  }

  if (Array.isArray(defaults)) {
    if (!Array.isArray(override) || override.length === 0) return defaults
    return override.map((item, index) => {
      const fallback = defaults[index]
      if (fallback === undefined) {
        if (isRecord(item) && typeof item.text === 'string') return item.text.trim() ? item.text : item
        return item
      }
      return deepMerge(fallback, item)
    }) as T
  }

  if (defaults == null) {
    if (typeof override === 'string') return (override.trim() ? override : defaults) as T
    return defaults
  }

  if (isRecord(defaults) && isRecord(override)) {
    const base = defaults as Record<string, unknown>
    const result: Record<string, unknown> = { ...base }
    for (const key of Object.keys(base)) {
      result[key] = deepMerge(base[key], override[key])
    }
    return result as T
  }

  return defaults
}

/** Shape designed defaults the way Payload array fields store them. */
export function toPayload(value: unknown): unknown {
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item === 'string')) {
      return value.map((item) => ({ text: item }))
    }
    return value.map((item) => toPayload(item))
  }
  if (isRecord(value)) {
    const result: Record<string, unknown> = {}
    for (const [key, child] of Object.entries(value)) {
      result[key] = toPayload(child)
    }
    return result
  }
  return value
}
