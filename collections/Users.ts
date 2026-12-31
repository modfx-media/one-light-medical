import type { CollectionConfig } from 'payload'

import {
  adminFieldAccess,
  adminOnly,
  adminOrSelf,
  canAccessAdminPanel,
  isAdminUser,
} from '@/collections/access'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  // Keep Payload auth defaults (sessions, cookies, 2h tokens, lockout).
  // useAPIKey only adds API-key login for REST/GraphQL clients such as ARC.
  auth: {
    useAPIKey: true,
  },
  access: {
    admin: canAccessAdminPanel,
    create: adminOnly,
    delete: adminOnly,
    read: adminOrSelf,
    unlock: adminOnly,
    update: adminOrSelf,
  },
  hooks: {
    beforeChange: [
      ({ data, originalDoc, req }) => {
        if (!data || isAdminUser(req.user)) return data
        if ('role' in data) data.role = originalDoc?.role ?? 'publisher'
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      saveToJWT: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Publisher', value: 'publisher' },
      ],
      access: {
        create: adminFieldAccess,
        read: adminFieldAccess,
        update: adminFieldAccess,
      },
    },
  ],
}
