import { renderOrigin } from '@/lib/ai-layer/origin'
import { htmlPathFromTwinSlug, isUnsafeRequestPath } from '@/lib/ai-layer/paths'
import { notFoundResponse, twinResponse } from '@/lib/ai-layer/response'
import { generateTwinMarkdown, TwinNotFoundError, twinCanonicalLink } from '@/lib/ai-layer/twin'

export const runtime = 'nodejs'
export const revalidate = 300

type RouteContext = { params: Promise<{ slug: string }> }

async function handle(request: Request, context: RouteContext): Promise<Response> {
  const url = new URL(request.url)
  if (isUnsafeRequestPath(url.pathname)) {
    return notFoundResponse()
  }

  const { slug } = await context.params
  const htmlPath = htmlPathFromTwinSlug(slug)
  if (!htmlPath) return notFoundResponse()

  try {
    const markdown = await generateTwinMarkdown(renderOrigin(request), slug)
    return twinResponse(markdown, twinCanonicalLink(htmlPath))
  } catch (error) {
    if (error instanceof TwinNotFoundError) return notFoundResponse()
    console.error('[md-twin]', error instanceof Error ? error.name : 'error')
    return notFoundResponse()
  }
}

export async function GET(request: Request, context: RouteContext): Promise<Response> {
  return handle(request, context)
}

export async function HEAD(request: Request, context: RouteContext): Promise<Response> {
  const response = await handle(request, context)
  return new Response(null, { status: response.status, headers: response.headers })
}
