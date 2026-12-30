import { notFoundResponse } from '@/lib/ai-layer/response'

export const runtime = 'nodejs'

export async function GET(): Promise<Response> {
  return notFoundResponse()
}

export async function HEAD(): Promise<Response> {
  const response = notFoundResponse()
  return new Response(null, { status: response.status, headers: response.headers })
}
