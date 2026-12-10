-- CampusStore permission checks (Assignment 8)
-- Run each numbered block on its own in the SQL Editor.
-- The SQL Editor runs as a privileged role, so a SELECT here does not prove the
-- public API can read. Q3 asks Postgres what anon and authenticated may do.

-- Q1. Existing policies (run before permissions.sql to avoid duplicates, and after to verify)
SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename, policyname;

-- Q2. RLS is still enabled
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- Q3. Actual privileges of the client roles (expected: read true, every write false)
SELECT role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') AS can_read,
  has_table_privilege(role_name, table_name, 'INSERT') AS can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') AS can_update,
  has_table_privilege(role_name, table_name, 'DELETE') AS can_delete,
  has_table_privilege(role_name, table_name, 'TRUNCATE') AS can_truncate
FROM (VALUES ('anon'), ('authenticated')) AS r (role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t (table_name)
ORDER BY role_name, table_name;

-- Q4. Raw grants as stored (expected: only SELECT for anon and authenticated)
SELECT grantee, table_name, string_agg(privilege_type, ', ' ORDER BY privilege_type) AS privileges
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND table_name IN ('category', 'products')
  AND grantee IN ('anon', 'authenticated')
GROUP BY grantee, table_name
ORDER BY grantee, table_name;

-- Q5. Price of the product used in the denied-write test (run before and after the PATCH)
SELECT id, name, price, is_available
FROM public.products
WHERE name = 'Wireless Mouse';

-- Q6a. Availability test: hide one product from public reads
UPDATE public.products SET is_available = false
WHERE name = 'Assorted Chocolate Box'
RETURNING id, name, is_available;

-- Q6b. Restore it after checking the public GET
UPDATE public.products SET is_available = true
WHERE name = 'Assorted Chocolate Box'
RETURNING id, name, is_available;
