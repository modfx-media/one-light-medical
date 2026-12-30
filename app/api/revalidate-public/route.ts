import { revalidateScheduledPublish } from '@/lib/cms/revalidate'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function authorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return process.env.VERCEL !== '1'
  return request.headers.get('authorization') === `Bearer ${secret}`
}

/**
 * Time-based backstop for scheduled posts. A future publishedAt can become
 * public with no Payload write, so afterChange never runs. This cron refreshes
 * the sitemap, blog listing, twins allowlist consumers, and llms files.
 */
async function handle(request: Request): Promise<Response> {
  if (!authorized(request)) {
    return new Response('Unauthorized', { status: 401 })
  }
  await revalidateScheduledPublish()
  return Response.json({ revalidated: true })
}

export async function GET(request: Request): Promise<Response> {
  return handle(request)
}

export async function POST(request: Request): Promise<Response> {
  return handle(request)
}
