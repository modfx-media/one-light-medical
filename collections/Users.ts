import type { CollectionConfig } from 'payload'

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
  fields: [
    {
      name: 'name',
      type: 'text',
    },
  ],
}
