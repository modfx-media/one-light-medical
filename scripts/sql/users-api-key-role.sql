-- Additive users schema for API keys and roles.
-- Column names match Payload's Postgres adapter (enableAPIKey -> enable_a_p_i_key).
-- Safe to run more than once. Does not drop, rename, or rewrite tables.

BEGIN;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_type t
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE t.typname = 'enum_users_role'
      AND n.nspname = 'public'
  ) THEN
    CREATE TYPE public.enum_users_role AS ENUM ('admin', 'publisher');
  END IF;
END
$$;

ALTER TABLE public.users ADD COLUMN IF NOT EXISTS enable_a_p_i_key boolean;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS api_key character varying;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS api_key_index character varying;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS role public.enum_users_role;

UPDATE public.users
SET role = 'admin'::public.enum_users_role
WHERE role IS NULL;

ALTER TABLE public.users
  ALTER COLUMN role SET DEFAULT 'admin'::public.enum_users_role;

ALTER TABLE public.users
  ALTER COLUMN role SET NOT NULL;

COMMIT;
