import assert from 'node:assert/strict'
import test from 'node:test'

import { renderOrigin } from './origin'

function requestWith(headers: Record<string, string>): Request {
  return new Request('https://onelightmedical.com/about-us.md', { headers })
}

test('renderOrigin accepts production, preview, and local hosts only', () => {
  assert.equal(
    renderOrigin(requestWith({ host: 'onelightmedical.com' })),
    'https://onelightmedical.com',
  )
  assert.equal(
    renderOrigin(requestWith({ host: 'www.onelightmedical.com' })),
    'https://www.onelightmedical.com',
  )
  assert.equal(
    renderOrigin(requestWith({ host: 'localhost:3100' })),
    'http://localhost:3100',
  )
  assert.equal(
    renderOrigin(requestWith({ host: '127.0.0.1:3100' })),
    'http://127.0.0.1:3100',
  )

  const previous = process.env.VERCEL_URL
  process.env.VERCEL_URL = 'one-light-medical-git-preview.vercel.app'
  try {
    assert.equal(
      renderOrigin(requestWith({ host: 'one-light-medical-git-preview.vercel.app' })),
      'https://one-light-medical-git-preview.vercel.app',
    )
  } finally {
    if (previous === undefined) delete process.env.VERCEL_URL
    else process.env.VERCEL_URL = previous
  }
})

test('renderOrigin rejects an arbitrary forwarded host', () => {
  assert.equal(
    renderOrigin(
      requestWith({
        host: 'evil.example',
        'x-forwarded-host': 'attacker.test',
        'x-forwarded-proto': 'https',
      }),
    ),
    'https://onelightmedical.com',
  )
})
