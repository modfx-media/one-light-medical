import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import {
  isCanonicalTwinPath,
  isLlmsPath,
  isUnsafeRequestPath,
  looksLikeAiLayerPath,
} from '@/lib/ai-layer/paths'

function noindexNotFound(): NextResponse {
  return new NextResponse('Not Found', {
    status: 404,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex',
    },
  })
}

export function proxy(request: NextRequest) {
  const raw = `${request.nextUrl.pathname}${request.nextUrl.search}`
  const pathname = request.nextUrl.pathname

  if (!looksLikeAiLayerPath(pathname) && !isUnsafeRequestPath(raw) && !isUnsafeRequestPath(pathname)) {
    return NextResponse.next()
  }

  if (isUnsafeRequestPath(raw) || isUnsafeRequestPath(pathname)) {
    return noindexNotFound()
  }

  if (pathname === '/llms.txt/' || pathname === '/llms-full.txt/') {
    return noindexNotFound()
  }

  if (isLlmsPath(pathname)) return NextResponse.next()

  if (looksLikeAiLayerPath(pathname) && !isCanonicalTwinPath(pathname)) {
    return noindexNotFound()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
