# Assignment 6 evidence: schema checks

Run on 2026-12-11 against the CampusStore Supabase project (PostgreSQL 17.12) after applying `database/schema.sql` once as the migration `campusstore_schema`. Each block of `database/schema-checks.sql` was run separately. No keys, passwords or tokens appear here.

## 1. Structure

| table | column | type | nullable | default |
|---|---|---|---|---|
| category | id | bigint | NO | identity |
| category | name | text | NO | |
| category | image | text | NO | |
| category | created_at | timestamp with time zone | NO | now() |
| products | id | bigint | NO | identity |
| products | name | text | NO | |
| products | category_id | bigint | NO | |
| products | quantity | text | NO | |
| products | price | numeric | NO | |
| products | image | text | NO | |
| products | stock | integer | NO | 0 |
| products | is_available | boolean | NO | true |
| products | created_at | timestamp with time zone | NO | now() |

## 2. Constraints

| table | constraint | definition |
|---|---|---|
| category | category_name_key | UNIQUE (name) |
| category | category_pkey | PRIMARY KEY (id) |
| products | products_category_id_fkey | FOREIGN KEY (category_id) REFERENCES category(id) ON UPDATE CASCADE ON DELETE RESTRICT |
| products | products_pkey | PRIMARY KEY (id) |
| products | products_price_check | CHECK ((price >= (0)::numeric)) |
| products | products_stock_check | CHECK ((stock >= 0)) |

## 3. Row Level Security

| table | rowsecurity |
|---|---|
| category | true |
| products | true |

## 4. Generated ID

- 4a: inserting `Schema Test Category` without an id returned `id = 1`.
- 4b: the test row was deleted again (`id = 1` returned by `DELETE ... RETURNING`).

## 5 to 8. Rejected writes

| # | Attempt | Result |
|---|---|---|
| 5 | Category with `image = NULL` | `ERROR 23502: null value in column "image" of relation "category" violates not-null constraint` |
| 6 | Product with `price = -10` | `ERROR 23514: new row for relation "products" violates check constraint "products_price_check"` (the test category in the same statement was rolled back too) |
| 7 | Product with `category_id = 999999` | `ERROR 23503: insert or update on table "products" violates foreign key constraint "products_category_id_fkey"`, `Key (category_id)=(999999) is not present in table "category"` |
| 8b | Delete a category that still has a product | `ERROR 23503: update or delete on table "category" violates foreign key constraint "products_category_id_fkey" on table "products"`, `Key (id)=(4) is still referenced from table "products"` |

8a created the test product (`id = 3`, `category_id = 4`) and 8c removed the product and then its category.

## 9. Clean state

| categories | products |
|---|---|
| 0 | 0 |

The identity values used by the tests (category ids 1 to 4, product ids 1 to 3) are not reused, so seeded rows in Assignment 7 will not start at id 1.

## Public client check

With only the publishable key, `GET /rest/v1/category` and `GET /rest/v1/products` both return `200 []`: RLS is on and no policies exist yet, so a client can see no rows. Read-only grants and SELECT policies are added in Assignment 8.

## Supabase advisors

- Security: `rls_enabled_no_policy` (INFO) on both tables. This is expected until Assignment 8 adds the SELECT policies.
- Performance: no findings (the `products.category_id` foreign key is indexed).

## Dashboard screenshots

Taken later from the Supabase dashboard of the same project, so they also show the rows seeded in A7 and the policies added in A8.

- Table Editor on `products`, showing the columns, the foreign key to `category` and the RLS policy badge:
  ![Table Editor on products](../../docs/screenshots/a6-table-editor-products.png)
- Database, Policies: both tables have RLS enabled (the toggle offers "Disable RLS"):
  ![RLS enabled on both tables](../../docs/screenshots/a6-rls-policies.png)
- SQL Editor running check 6: the negative price insert fails with `23514 ... violates check constraint "products_price_check"`, and the whole statement rolls back, so the test category is not kept either:
  ![Negative price rejected](../../docs/screenshots/a6-negative-price-rejected.png)
