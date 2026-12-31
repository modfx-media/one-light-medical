/**
 * Apply the additive users API-key/role schema.
 *
 *   npm run db:apply-users-api-key -- --dry-run
 *   npm run db:apply-users-api-key -- --verify
 *   npm run db:apply-users-api-key -- --apply
 *
 * Remote databases also require OLM_ALLOW_REMOTE_SCHEMA=1.
 * Never paste a production key or connection string into chat.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import pg from 'pg'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const sqlPath = join(root, 'scripts/sql/users-api-key-role.sql')
const sql = readFileSync(sqlPath, 'utf8')

const REQUIRED_COLUMNS = [
  { name: 'enable_a_p_i_key', udt: 'bool' },
  { name: 'api_key', udt: 'varchar' },
  { name: 'api_key_index', udt: 'varchar' },
  { name: 'role', udt: 'enum_users_role' },
] as const

function connectionString(): string {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || ''
}

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname
  } catch {
    return ''
  }
}

function isLocalHost(host: string): boolean {
  return host === 'localhost' || host === '127.0.0.1'
}

function mode(): 'dry-run' | 'verify' | 'apply' {
  if (process.argv.includes('--apply')) return 'apply'
  if (process.argv.includes('--verify')) return 'verify'
  return 'dry-run'
}

async function verify(client: pg.Client): Promise<void> {
  const columns = await client.query<{
    column_name: string
    udt_name: string
    is_nullable: string
    column_default: string | null
  }>(
    `SELECT column_name, udt_name, is_nullable, column_default
     FROM information_schema.columns
     WHERE table_schema = 'public' AND table_name = 'users'`,
  )
  const byName = new Map(columns.rows.map((row) => [row.column_name, row]))
  const missing = REQUIRED_COLUMNS.filter((column) => !byName.has(column.name))
  if (missing.length) {
    throw new Error(`Missing users columns: ${missing.map((column) => column.name).join(', ')}`)
  }
  for (const column of REQUIRED_COLUMNS) {
    const actual = byName.get(column.name)
    if (actual?.udt_name !== column.udt) {
      throw new Error(`users.${column.name} has type ${actual?.udt_name}, expected ${column.udt}`)
    }
  }
  const role = byName.get('role')
  if (role?.is_nullable !== 'NO') {
    throw new Error('users.role must be NOT NULL')
  }
  const enumType = await client.query(
    `SELECT 1
     FROM pg_type t
     JOIN pg_namespace n ON n.oid = t.typnamespace
     WHERE t.typname = 'enum_users_role' AND n.nspname = 'public'`,
  )
  if (enumType.rowCount !== 1) {
    throw new Error('enum_users_role is missing')
  }
  const nullRoles = await client.query(`SELECT count(*)::int AS n FROM public.users WHERE role IS NULL`)
  if (nullRoles.rows[0]?.n) {
    throw new Error('Some users still have a null role')
  }
  const nonAdmin = await client.query(
    `SELECT count(*)::int AS n FROM public.users WHERE role IS DISTINCT FROM 'admin' AND role IS DISTINCT FROM 'publisher'`,
  )
  if (nonAdmin.rows[0]?.n) {
    throw new Error('Some users have an unexpected role')
  }
  console.log('verify ok: users API-key and role columns are present')
}

async function main() {
  const selected = mode()
  if (selected === 'dry-run') {
    console.log(sql)
    return
  }

  const url = connectionString()
  if (!url) {
    throw new Error('DATABASE_URL or POSTGRES_URL is required')
  }
  const host = hostnameOf(url)
  if (!isLocalHost(host) && process.env.OLM_ALLOW_REMOTE_SCHEMA !== '1') {
    throw new Error('Refusing a remote database unless OLM_ALLOW_REMOTE_SCHEMA=1')
  }

  const client = new pg.Client({ connectionString: url })
  await client.connect()
  try {
    if (selected === 'apply') {
      await client.query(sql)
      console.log('applied users API-key and role schema')
    }
    await verify(client)
  } finally {
    await client.end()
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
