import { SITE_URL } from '@/lib/site'

const PRODUCTION_HOSTS = new Set(['onelightmedical.com', 'www.onelightmedical.com'])

function hostnameOf(host: string): string {
  return host.trim().replace(/:\d+$/, '').toLowerCase()
}

function allowedHosts(): Set<string> {
  const hosts = new Set(PRODUCTION_HOSTS)
  hosts.add('localhost')
  hosts.add('127.0.0.1')
  for (const value of [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]) {
    if (!value) continue
    hosts.add(hostnameOf(value.replace(/^https?:\/\//, '')))
  }
  return hosts
}

function isLocalHost(host: string): boolean {
  const name = hostnameOf(host)
  return name === 'localhost' || name === '127.0.0.1'
}

/**
 * Origin used to fetch the HTML page that a twin is built from.
 * Only the production hosts, this deployment's Vercel URLs, and localhost
 * are accepted. Any other Host / X-Forwarded-Host falls back to production.
 */
export function renderOrigin(request: Request): string {
  const headers = request.headers
  const forwardedHost = headers.get('x-forwarded-host')?.split(',')[0]?.trim()
  const host = forwardedHost || headers.get('host')?.trim()
  if (host && allowedHosts().has(hostnameOf(host))) {
    const proto = isLocalHost(host) ? 'http' : 'https'
    return `${proto}://${host}`
  }

  return SITE_URL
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
