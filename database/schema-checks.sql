-- CampusStore schema checks (Assignment 6)
-- Run each numbered block on its own in the SQL Editor and screenshot the result.
-- Tests that fail on purpose change nothing. Tests 4 and 8 clean up after themselves.
-- Identity values used by tests are not reused, so seeded IDs will not start at 1.

-- 1. Structure: columns, types, nullability and defaults
SELECT table_name, column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name IN ('category', 'products')
ORDER BY table_name, ordinal_position;

-- 2. Constraints: primary keys, unique name, foreign key, price and stock checks
SELECT conrelid::regclass AS table_name, conname, pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE conrelid IN ('public.category'::regclass, 'public.products'::regclass)
  AND contype <> 'n'
ORDER BY table_name, conname;

-- 3. RLS is enabled on both tables
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- 4a. A new record receives a generated ID (expected: one row with a generated id)
INSERT INTO public.category (name, image)
VALUES ('Schema Test Category', 'https://placehold.co/300x300/png?text=Test')
RETURNING id, name, created_at;

-- 4b. Remove the test row again (expected: the same row, now deleted)
DELETE FROM public.category WHERE name = 'Schema Test Category' RETURNING id, name;

-- 5. Required field cannot be null (expected: null value in column "image" violates not-null constraint)
INSERT INTO public.category (name, image) VALUES ('Missing Image', NULL);

-- 6. Negative price is rejected (expected: violates check constraint "products_price_check")
WITH test_category AS (
  INSERT INTO public.category (name, image)
  VALUES ('Price Test Category', 'https://placehold.co/300x300/png?text=Test')
  RETURNING id
)
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT 'Negative Price Pen', id, '1 pc', -10, 'https://placehold.co/300x300/png?text=Pen'
FROM test_category;

-- 7. Invalid category reference is rejected (expected: violates foreign key constraint "products_category_id_fkey")
INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('Orphan Notebook', 999999, '1 pc', 50, 'https://placehold.co/300x300/png?text=Notebook');

-- 8a. Set up a category with one product (expected: one inserted product row)
WITH test_category AS (
  INSERT INTO public.category (name, image)
  VALUES ('Delete Test Category', 'https://placehold.co/300x300/png?text=Test')
  RETURNING id
)
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT 'Delete Test Product', id, '1 pc', 10, 'https://placehold.co/300x300/png?text=Test'
FROM test_category
RETURNING id, name, category_id;

-- 8b. Deleting that category is blocked (expected: violates foreign key constraint "products_category_id_fkey", key is still referenced)
DELETE FROM public.category WHERE name = 'Delete Test Category';

-- 8c. Clean up: remove the product first, then the category (expected: DELETE 1 each)
DELETE FROM public.products WHERE name = 'Delete Test Product';
DELETE FROM public.category WHERE name = 'Delete Test Category';

-- 9. Nothing is left behind (expected: 0 categories, 0 products)
SELECT (SELECT count(*) FROM public.category) AS categories,
       (SELECT count(*) FROM public.products) AS products;
