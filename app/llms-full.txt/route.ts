import { generateLlmsFullTxt } from '@/lib/ai-layer/llms'
import { renderOrigin } from '@/lib/ai-layer/origin'
import { isUnsafeRequestPath } from '@/lib/ai-layer/paths'
import { llmsResponse, notFoundResponse } from '@/lib/ai-layer/response'

export const runtime = 'nodejs'
export const revalidate = 300

async function handle(request: Request): Promise<Response> {
  const url = new URL(request.url)
  if (url.pathname !== '/llms-full.txt' || isUnsafeRequestPath(url.pathname)) {
    return notFoundResponse()
  }
  try {
    const body = await generateLlmsFullTxt(renderOrigin(request))
    return llmsResponse(body, 'text/markdown; charset=utf-8')
  } catch (error) {
    console.error('[llms-full.txt]', error instanceof Error ? error.name : 'error')
    return notFoundResponse()
  }
}

export async function GET(request: Request): Promise<Response> {
  return handle(request)
}

export async function HEAD(request: Request): Promise<Response> {
  const response = await handle(request)
  return new Response(null, { status: response.status, headers: response.headers })
}
