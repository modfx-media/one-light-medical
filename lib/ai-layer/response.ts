export const NOINDEX_HEADER = { 'X-Robots-Tag': 'noindex' } as const

export function notFoundResponse(): Response {
  return new Response('Not Found', {
    status: 404,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      ...NOINDEX_HEADER,
    },
  })
}

export function twinResponse(markdown: string, canonical: string): Response {
  return new Response(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Robots-Tag': 'noindex',
      Link: canonical,
    },
  })
}

export function llmsResponse(body: string, contentType: string): Response {
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'X-Robots-Tag': 'noindex',
    },
  })
}
