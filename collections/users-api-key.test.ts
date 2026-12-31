import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { Users } from './Users'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

test('users collection enables API-key auth without replacing local login', () => {
  assert.equal(typeof Users.auth, 'object')
  assert.ok(Users.auth && typeof Users.auth === 'object')
  assert.equal(Users.auth.useAPIKey, true)
  assert.equal(Users.auth.disableLocalStrategy, undefined)
  assert.equal(Users.auth.tokenExpiration, undefined)
  assert.equal(Users.auth.useSessions, undefined)
  assert.equal(Users.auth.cookies, undefined)
})

test('users source keeps the existing name field and admin title', () => {
  const source = readFileSync(join(root, 'collections/Users.ts'), 'utf8')
  assert.match(source, /useAPIKey:\s*true/)
  assert.match(source, /useAsTitle:\s*'email'/)
  assert.match(source, /name:\s*'name'/)
  assert.doesNotMatch(source, /disableLocalStrategy/)
})

test('generated user types include Payload API-key fields', () => {
  const types = readFileSync(join(root, 'payload-types.ts'), 'utf8')
  assert.match(types, /export interface User \{[\s\S]*enableAPIKey\?:/)
  assert.match(types, /export interface User \{[\s\S]*apiKey\?:/)
  assert.match(types, /export interface User \{[\s\S]*apiKeyIndex\?:/)
})

test('posts REST writes stay behind authenticated access and revalidation hooks', () => {
  const posts = readFileSync(join(root, 'collections/Posts.ts'), 'utf8')
  const access = readFileSync(join(root, 'collections/access.ts'), 'utf8')
  assert.match(posts, /create:\s*authenticated/)
  assert.match(posts, /update:\s*authenticated/)
  assert.match(posts, /read:\s*authenticatedOrPublished/)
  assert.match(posts, /hooks:\s*postRevalidateHooks/)
  assert.match(access, /export const authenticated: Access = \(\{ req: \{ user \} \}\) => Boolean\(user\)/)
})
