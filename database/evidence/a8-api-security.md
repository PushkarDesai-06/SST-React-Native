# Assignment 8 evidence: read-only Data API

Run on 2026-12-11 against the CampusStore Supabase project. Requests used only the **publishable key** in the `apikey` header (redacted here as `<publishable key>`). No secret key, service_role key, database password or user token was used for any client request.

## Before: Supabase's default grants

Before `permissions.sql`, Supabase's default grants gave `anon` and `authenticated` every table privilege on both tables: `DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE`. RLS with no policies was the only thing hiding rows, and there were no policies (`pg_policies` returned nothing, so none were duplicated).

## After `permissions.sql` (applied once as migration `campusstore_read_only_api`)

### Policies (`permissions-checks.sql` Q1)

| table | policy | roles | command | USING |
|---|---|---|---|---|
| category | Anyone can read categories | anon, authenticated | SELECT | `true` |
| products | Anyone can read available products | anon, authenticated | SELECT | `(is_available = true)` |

### RLS (Q2)

| table | rowsecurity |
|---|---|
| category | true |
| products | true |

### Effective privileges (Q3)

| role | table | read | insert | update | delete | truncate |
|---|---|---|---|---|---|---|
| anon | public.category | true | false | false | false | false |
| anon | public.products | true | false | false | false | false |
| authenticated | public.category | true | false | false | false | false |
| authenticated | public.products | true | false | false | false | false |

### Stored grants (Q4)

`anon` and `authenticated` hold only `SELECT` on `category` and `products`.

## Public reads (same requests as `postman/CampusStore.postman_collection.json`)

Base URL `https://<project-ref>.supabase.co/rest/v1`, header `apikey: <publishable key>`.

| # | Request | HTTP | Result |
|---|---|---|---|
| 1 | `GET /category?select=*&order=id.asc` | 200 | 6 categories: Stationery (5), Snacks (6), Study Gear (7), Bottles & Mugs (8), Room Essentials (9), Sports & Fitness (10) |
| 2 | `GET /products?select=*` | 200 | 16 products |
| 3 | `GET /products?select=*&category_id=eq.6` | 200 | Choco Chip Cookies 50, Instant Masala Noodles 30, Salted Potato Chips 20, Assorted Chocolate Box 199 (all `category_id` 6) |
| 4 | `GET /products?select=name,price&price=lt.100&order=price.asc` | 200 | Salted Potato Chips 20, Black Gel Pen 25, Instant Masala Noodles 30, Sticky Notes Pad 35, Ruled Study Notepad 45, Choco Chip Cookies 50, A5 Spiral Notebook 60 |

## Denied writes with the guest key

| Request | HTTP | Response |
|---|---|---|
| `PATCH /products?id=eq.13` body `{"price":549}` (no-op: same price) | 401 | `{"code":"42501","message":"permission denied for table products"}` |
| `POST /products` with a new product | 401 | `{"code":"42501","message":"permission denied for table products"}` |
| `DELETE /category?id=eq.10` | 401 | `{"code":"42501","message":"permission denied for table category"}` |

Afterwards, in the SQL Editor (Q5): Wireless Mouse (id 13) still has price `549.00`, no "Hacked Pen" row exists, and Sports & Fitness (id 10) still exists. Nothing changed.

## Postman collection run

The collection was imported into Postman (desktop 12.40.2) together with a `CampusStore` environment that holds the project URL and the publishable key as a masked secret, then run with the Collection Runner.

| # | Request | HTTP | Tests |
|---|---|---|---|
| 1 | GET all categories | 200 | 3/3 passed |
| 2 | GET all products | 200 | 3/3 passed |
| 3 | GET products of one category (`category_id=eq.6`) | 200 | 3/3 passed |
| 4 | GET products under 100, cheapest first | 200 | 3/3 passed |
| 5 | GET search by name (`ilike.*note*`) | 200 | 2/2 passed |
| 6 | PATCH no-op price with guest key | 401 | 2/2 passed (denied, code `42501`) |
| 7 | GET product after PATCH | 200 | 3/3 passed (price still 549) |

19 of 19 tests passed.

![Postman run, read requests](../../docs/screenshots/a8-postman-run-reads.png)
![Postman run, PATCH denied and price unchanged](../../docs/screenshots/a8-postman-run-write-denied.png)

## Availability policy test (Q6)

| Step | Result |
|---|---|
| Q6a: set `is_available = false` on Assorted Chocolate Box (SQL Editor, privileged) | 1 row updated |
| Public `GET /products?category_id=eq.6` | 200, only 3 products: Choco Chip Cookies, Instant Masala Noodles, Salted Potato Chips |
| Q6b: restore `is_available = true` | 1 row updated |
| Public `GET` again | 4 Snacks products visible |

## Supabase security advisor

Before A8: `rls_enabled_no_policy` (INFO) on both tables. After A8: no findings.

## Three separate layers

1. **Table exposure (Data API settings).** Decides whether `/rest/v1/category` and `/rest/v1/products` exist at all. Without it the API answers 404 (`PGRST205`) whatever the grants are.
2. **Operation privileges (GRANT).** Decide which commands a role may run on an exposed table. `anon` and `authenticated` may only `SELECT`, which is why the PATCH, POST and DELETE above fail with `42501 permission denied` before any row is looked at.
3. **Row policies (RLS).** Decide which rows a permitted command can see. `SELECT` on products only returns rows with `is_available = true`, which is why the hidden product disappeared while the request itself still succeeded with 200.

The publishable key only identifies the project and makes the request run as `anon`. It is safe in the app bundle because layers 2 and 3 limit `anon` to reading the public catalogue. The secret/service_role key and the database password bypass these limits, so they never go in the client, Postman or this repository.
