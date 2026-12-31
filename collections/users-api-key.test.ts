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
  assert.match(source, /name:\s*'role'/)
  assert.match(source, /defaultValue:\s*'admin'/)
  assert.doesNotMatch(source, /disableLocalStrategy/)
})

test('generated user types include Payload API-key fields and role', () => {
  const types = readFileSync(join(root, 'payload-types.ts'), 'utf8')
  assert.match(types, /export interface User \{[\s\S]*enableAPIKey\?:/)
  assert.match(types, /export interface User \{[\s\S]*apiKey\?:/)
  assert.match(types, /export interface User \{[\s\S]*apiKeyIndex\?:/)
  assert.match(types, /export interface User \{[\s\S]*role: 'admin' \| 'publisher'/)
})

test('posts REST writes stay behind editor access and revalidation hooks', () => {
  const posts = readFileSync(join(root, 'collections/Posts.ts'), 'utf8')
  const pages = readFileSync(join(root, 'collections/Pages.ts'), 'utf8')
  const media = readFileSync(join(root, 'collections/Media.ts'), 'utf8')
  assert.match(posts, /create:\s*adminOrPublisher/)
  assert.match(posts, /update:\s*adminOrPublisher/)
  assert.match(posts, /delete:\s*adminOnly/)
  assert.match(posts, /read:\s*editorOrPublished/)
  assert.match(posts, /hooks:\s*postRevalidateHooks/)
  assert.match(pages, /create:\s*adminOnly/)
  assert.match(pages, /update:\s*adminOnly/)
  assert.match(media, /create:\s*adminOrPublisher/)
  assert.match(media, /update:\s*adminOnly/)
})

test('schema apply SQL is additive, idempotent, and uses adapter column names', () => {
  const sql = readFileSync(join(root, 'scripts/sql/users-api-key-role.sql'), 'utf8')
  assert.match(sql, /BEGIN;/)
  assert.match(sql, /COMMIT;/)
  assert.match(sql, /CREATE TYPE public\.enum_users_role AS ENUM \('admin', 'publisher'\)/)
  assert.match(sql, /ADD COLUMN IF NOT EXISTS enable_a_p_i_key boolean/)
  assert.match(sql, /ADD COLUMN IF NOT EXISTS api_key character varying/)
  assert.match(sql, /ADD COLUMN IF NOT EXISTS api_key_index character varying/)
  assert.match(sql, /ADD COLUMN IF NOT EXISTS role public\.enum_users_role/)
  assert.match(sql, /SET role = 'admin'/)
  assert.doesNotMatch(sql, /\bDROP\b/)
  assert.doesNotMatch(sql, /\bRENAME\b/)
})
