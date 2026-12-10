-- CampusStore read-only Data API (Assignment 8)
-- Run once, after schema.sql and seed.sql. Inspect pg_policies first (Q1 in
-- permissions-checks.sql) so policies are not created twice.
--
-- Three separate layers:
--   1. Table exposure: Data API settings decide whether /rest/v1/category and
--      /rest/v1/products exist at all (public schema, both tables exposed).
--   2. Operation privileges (GRANT): which SQL commands a role may run on a table.
--   3. Row policies (RLS): which rows a permitted command can see.

-- Layer 2: Supabase's default grants gave anon and authenticated every privilege,
-- including INSERT, UPDATE, DELETE and TRUNCATE. Remove them all, then allow reads only.
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
FROM PUBLIC, anon, authenticated;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

-- Layer 3: RLS stays enabled. Without a policy a client sees zero rows.
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Every category is intentionally public catalogue data.
CREATE POLICY "Anyone can read categories"
ON public.category
FOR SELECT
TO anon, authenticated
USING (true);

-- Only products the store marks as available are visible.
CREATE POLICY "Anyone can read available products"
ON public.products
FOR SELECT
TO anon, authenticated
USING (is_available = true);

-- No INSERT, UPDATE or DELETE policies exist for client roles, on purpose.
