# Assignment 10 evidence: live product catalogue

Tested on 2026-12-11 on the Expo web build in headless Chrome (390 x 844 phone viewport) against the CampusStore Supabase project, plus `npx tsc --noEmit` and `npx expo lint` (both clean). `src/data/` no longer exists and nothing imports it.

## Browser checks (23/23 passed)

| # | Check | Result |
|---|---|---|
| 1 | Home → Snacks navigates to `/category/6` | PASS |
| 2 | Snacks shows exactly its 4 products from Supabase | PASS |
| 3 | Products request is `products?select=id,name,image,category_id,quantity,price&category_id=eq.6` (server-side filter) | PASS |
| 4 | Category request is `category?select=id,name,image&id=eq.6` with `maybeSingle()` | PASS |
| 5 | Prices render as ₹ plus the numeric value (₹30, ₹199) | PASS |
| 6 | Header shows the category name and "4 items available" | PASS |
| 7 | Back returns to Home | PASS |
| 8 | Opening Study Gear next shows only its 3 products (no stale Snacks) | PASS |
| 9 | Odd count: header says 3 items, the spacer cell is not counted | PASS |
| 10 | Odd count: card widths 185, 185, 185 px; the third card sits alone on row 2 at the same width | PASS |
| 11 | `/category/5` Stationery shows 4 products | PASS |
| 12 | `/category/9` Room Essentials shows 3 products | PASS |
| 13 | `/category/8` Bottles & Mugs shows 2 products (3 once the manual Table Editor row is added) | PASS |
| 14 | `/category/10` Sports & Fitness shows "0 items available" and "Shelf is empty right now" | PASS |
| 15 | `/category/99999` shows "Category not found" for that id | PASS |
| 16 | Back to Home from that deep link lands on `/` | PASS |
| 17 | `/category/abc` shows "Category not found" without sending a bad query | PASS |
| 18 | With `*.supabase.co` blocked, "Couldn't load this category" appears, distinct from empty and not found | PASS |
| 19 | Try again recovers once the network is back | PASS |
| 20 | Every ADD button is labelled with its own product name | PASS |
| 21 | Home search preview still works | PASS |
| 22 | Explore tab still works | PASS |
| 23 | With image hosts blocked, the hero and both product images show the labelled fallback | PASS |

## Live database changes (3/3 passed)

Made in Supabase with SQL while the app was running, then the category was reopened:

| Change | App result |
|---|---|
| Inserted "Test Thermos Flask" (500 ml, ₹399) into Bottles & Mugs | Appeared after reopening `/category/8` |
| Updated Insulated Steel Bottle price from 499 to 549 | Showed ₹549 |
| Count | Header changed to "3 items available" |

Afterwards the test product was deleted and the price restored to 499. Final counts: Stationery 4, Snacks 4, Study Gear 3, Bottles & Mugs 2, Room Essentials 3, Sports & Fitness 0.

## Phone check in Expo Go (3/3 passed)

`Alert.alert` is a no-op in React Native Web, so these were checked on an Android phone in Expo Go.

| Check | Result |
|---|---|
| Home loads the 6 live categories | PASS |
| ADD on Choco Chip Cookies shows "Cart coming soon" naming that product | PASS |
| Bottles & Mugs with the manual Table Editor product: "3 items available", Glass Sipper Bottle at ₹249 and 600 ml, odd third card at normal width | PASS |

![Home on a phone](../screenshots/device-home.jpg)
![ADD alert on a phone](../screenshots/device-add-alert.jpg)
![Bottles & Mugs with three products on a phone](../screenshots/device-bottles-odd.jpg)

Screenshots: `docs/screenshots/category-snacks.jpg`, `category-odd.jpg`, `category-empty.jpg`, `category-not-found.jpg`, `category-error.jpg`, `category-live-update.jpg`, `device-home.jpg`, `device-add-alert.jpg`, `device-bottles-odd.jpg`.
