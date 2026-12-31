import assert from 'node:assert/strict'
import test from 'node:test'

import {
  adminOnly,
  adminOrPublished,
  adminOrPublisher,
  adminOrSelf,
  canAccessAdminPanel,
  editorOrPublished,
  isAdminUser,
  isPublisherUser,
  readRole,
} from './access'

const admin = { id: 1, role: 'admin', collection: 'users' }
const publisher = { id: 2, role: 'publisher', collection: 'users' }
const legacyAdmin = { id: 3, collection: 'users' }

function req(user: unknown) {
  return { req: { user } } as never
}

test('missing role is treated as admin so existing users keep access', () => {
  assert.equal(readRole(legacyAdmin), 'admin')
  assert.equal(isAdminUser(legacyAdmin), true)
  assert.equal(isPublisherUser(publisher), true)
  assert.equal(readRole(null), null)
})

test('admin panel access is limited to admins', () => {
  assert.equal(canAccessAdminPanel(req(admin)), true)
  assert.equal(canAccessAdminPanel(req(legacyAdmin)), true)
  assert.equal(canAccessAdminPanel(req(publisher)), false)
  assert.equal(canAccessAdminPanel(req(null)), false)
})

test('adminOnly allows admins and refuses publishers and anonymous users', () => {
  assert.equal(adminOnly(req(admin)), true)
  assert.equal(adminOnly(req(publisher)), false)
  assert.equal(adminOnly(req(null)), false)
})

test('publishers can edit posts and read drafts, anonymous users cannot', () => {
  assert.equal(adminOrPublisher(req(admin)), true)
  assert.equal(adminOrPublisher(req(publisher)), true)
  assert.equal(adminOrPublisher(req(null)), false)
  assert.equal(editorOrPublished(req(publisher)), true)
  assert.deepEqual(editorOrPublished(req(null)), { _status: { equals: 'published' } })
})

test('publishers cannot read page or FAQ drafts', () => {
  assert.equal(adminOrPublished(req(admin)), true)
  assert.deepEqual(adminOrPublished(req(publisher)), { _status: { equals: 'published' } })
  assert.deepEqual(adminOrPublished(req(null)), { _status: { equals: 'published' } })
})

test('publishers can read or update only their own user document', () => {
  assert.equal(adminOrSelf(req(admin)), true)
  assert.deepEqual(adminOrSelf(req(publisher)), { id: { equals: 2 } })
  assert.equal(adminOrSelf(req(null)), false)
})
