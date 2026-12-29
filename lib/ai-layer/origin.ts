import { SITE_URL } from '@/lib/site'

/**
 * Origin used to fetch the HTML page that a twin is built from.
 * Preview deployments must read their own host, never production.
 */
export function renderOrigin(request: Request): string {
  const headers = request.headers
  const forwardedHost = headers.get('x-forwarded-host')?.split(',')[0]?.trim()
  const host = forwardedHost || headers.get('host')?.trim()
  if (host) {
    const protoHeader = headers.get('x-forwarded-proto')?.split(',')[0]?.trim()
    const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host)
    const proto = protoHeader || (local ? 'http' : 'https')
    return `${proto}://${host}`
  }

  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return process.env.NEXT_PUBLIC_SERVER_URL || SITE_URL
}

export function htmlFetchHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    accept: 'text/html',
    'user-agent': 'one-light-medical-markdown-twin',
  }
  const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET
  if (bypass) headers['x-vercel-protection-bypass'] = bypass
  return headers
}
