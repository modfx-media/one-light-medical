import { NextResponse, type NextRequest } from 'next/server'

const DRAFT_COOKIE = '__prerender_bypass'

/**
 * Draft-mode visitors are sent to the dynamic draft route, so public pages never
 * read draft state and stay in the ISR cache. `cms_draft=off` opts a request
 * back into the cached page after the draft route finds nothing to show.
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  if (searchParams.get('cms_draft') === 'off') return NextResponse.next()
  if (!request.cookies.has(DRAFT_COOKIE)) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? '/next/draft' : `/next/draft${pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!_next/|api/|next/|admin(?:/|$)|.*\\..*).*)'],
}
