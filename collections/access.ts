import type { Access, FieldAccess, PayloadRequest } from 'payload'

export type UserRole = 'admin' | 'publisher'

type RoleUser = {
  id?: number | string
  role?: string | null
  collection?: string
} | null

export function readRole(user: RoleUser | undefined): UserRole | null {
  if (!user) return null
  // Missing role means a pre-role admin account. Schema backfill also sets admin.
  if (user.role == null || user.role === '' || user.role === 'admin') return 'admin'
  if (user.role === 'publisher') return 'publisher'
  return null
}

export function isAdminUser(user: RoleUser | undefined): boolean {
  return readRole(user) === 'admin'
}

export function isPublisherUser(user: RoleUser | undefined): boolean {
  return readRole(user) === 'publisher'
}

export function isEditorUser(user: RoleUser | undefined): boolean {
  const role = readRole(user)
  return role === 'admin' || role === 'publisher'
}

export const authenticated: Access = ({ req: { user } }) => Boolean(user)

export const adminOnly: Access = ({ req: { user } }) => isAdminUser(user as RoleUser)

export const adminOrPublisher: Access = ({ req: { user } }) => isEditorUser(user as RoleUser)

export const adminFieldAccess: FieldAccess = ({ req: { user } }) => isAdminUser(user as RoleUser)

export const canAccessAdminPanel = ({ req }: { req: PayloadRequest }): boolean =>
  isAdminUser(req.user as RoleUser)

export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) return true
  return {
    _status: {
      equals: 'published',
    },
  }
}

/** Admins see drafts. Everyone else, including publishers, sees published docs only. */
export const adminOrPublished: Access = ({ req: { user } }) => {
  if (isAdminUser(user as RoleUser)) return true
  return {
    _status: {
      equals: 'published',
    },
  }
}

/** Admins and publishers see drafts. Anonymous readers see published posts only. */
export const editorOrPublished: Access = ({ req: { user } }) => {
  if (isEditorUser(user as RoleUser)) return true
  return {
    _status: {
      equals: 'published',
    },
  }
}

export const adminOrSelf: Access = ({ req: { user } }) => {
  if (isAdminUser(user as RoleUser)) return true
  if (isPublisherUser(user as RoleUser) && user?.id != null) {
    return {
      id: {
        equals: user.id,
      },
    }
  }
  return false
}
