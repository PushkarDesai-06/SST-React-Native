# CampusStore 🎒

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and hostel room basics. It is a browsing interface only, so there is no login, cart, checkout or payment.

| | |
|---|---|
| **Name** | Pushkar Desai |
| **Roll number** | 24bcs10085 |
| **Stack** | Expo SDK 58, React Native, Expo Router, TypeScript, StyleSheet |

## Setup

1. **Database.** In your own Supabase project, open SQL Editor and run, in order:
   `database/schema.sql`, `database/seed.sql`, `database/permissions.sql`.
   Data API must be enabled with the `public` schema and both tables exposed.
2. **Environment.** Copy the template and fill in the two values from Supabase (Connect, or Settings → API Keys):

   ```bash
   cp .env.example .env
   ```

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_KEY=sb_publishable_...
   ```

   Use the **publishable** key only. Never put the secret/service_role key or the database password in `.env`; `EXPO_PUBLIC_` values are bundled into the app.
3. **Run.**

   ```bash
   npm install
   npx expo start -c
   ```

   Scan the QR code with Expo Go, or press `a` for an Android emulator, `i` for the iOS simulator, or `w` for web. Restart with `-c` after changing `.env`.

Checks used before every milestone:

```bash
npx tsc --noEmit   # TypeScript
npx expo lint      # ESLint (eslint-config-expo)
```

## Screenshots

| Home (live categories) | Search preview | Category (FlatList) |
|---|---|---|
| ![Home](docs/screenshots/home.jpg) | ![Search preview](docs/screenshots/home-search.jpg) | ![Snacks category](docs/screenshots/category-snacks.jpg) |

| Odd count (3 items) | Valid but empty category | Invalid category ID |
|---|---|---|
| ![Odd grid](docs/screenshots/category-odd.jpg) | ![Empty category](docs/screenshots/category-empty.jpg) | ![Category not found](docs/screenshots/category-not-found.jpg) |

| Request failed | Live database update | Explore tab |
|---|---|---|
| ![Request error](docs/screenshots/category-error.jpg) | ![Live update](docs/screenshots/category-live-update.jpg) | ![Explore](docs/screenshots/explore.jpg) |

## Architecture

```text
Expo app (React Native)
  Home  ──useEffect──►  supabase.from('category').select('id, name, image')
   │                                       │
   │ router.push('/category/[id]')         │   utils/supabase.ts
   ▼                                       │   createClient(EXPO_PUBLIC_SUPABASE_URL,
  Category [id] ──useEffect([id])──►       │                EXPO_PUBLIC_SUPABASE_KEY)
     Promise.all([                         ▼
       category .eq('id', id).maybeSingle(),      HTTPS Data API (PostgREST)
       products .eq('category_id', id)                     │  runs as role "anon"
     ])                                                    ▼
                                             grants: SELECT only
                                             RLS: all categories, available products
                                                           │
                                                           ▼
                                                PostgreSQL: category ◄── products
```

The publishable key only identifies the project. What `anon` may do is decided in the database by grants and RLS (see the Security model below), so nothing secret ships in the app.

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  [header hidden]
│   ├── Home     /          src/app/(tabs)/index.tsx
│   │     ├── loading → "Loading categories..."
│   │     ├── request error → message + Try again
│   │     ├── zero rows → "No categories yet"
│   │     └── tap a CategoryCard
│   │           router.push({ pathname: '/category/[id]', params: { id } })   id = "5" ... "10"
│   │                                   │
│   └── Explore  /explore   src/app/(tabs)/explore.tsx
│                                       ▼
└── category/[id]  /category/:id   src/app/category/[id].tsx  [navy Stack header, Back]
        ├── loading → spinner card
        ├── request error → "Couldn't load this category" + Try again
        ├── id not numeric, or maybeSingle() returns null → "404 / Category not found"
        │       └── Back to Home (router.back, or router.replace('/') on a deep link)
        ├── category found, zero products → ListEmptyComponent ("Shelf is empty right now")
        └── category found, products → 2-column FlatList of ProductCards
                └── ADD → Alert "Cart coming soon" naming that product
```

## Folder tree

```text
campusstore-mobile/
├── .env.example                 Blank EXPO_PUBLIC_SUPABASE_URL / _KEY (real .env is gitignored)
├── app.json
├── package.json
├── database/
│   ├── schema.sql               Tables, constraints, FK index, RLS on (A6)
│   ├── schema-checks.sql        Constraint tests (A6)
│   ├── seed.sql                 6 categories, 16 products (A7)
│   ├── queries.sql              SQL exercises (A7)
│   ├── permissions.sql          Read-only grants and SELECT policies (A8)
│   ├── permissions-checks.sql   Privilege and policy verification (A8)
│   └── evidence/                Results of the database milestones
├── postman/                     Data API collection + empty environment (A8)
├── utils/
│   └── supabase.ts              Supabase client, config error, network error text
├── docs/
│   ├── evidence/                App test results (A9, A10)
│   └── screenshots/
└── src/
    ├── app/
    │   ├── _layout.tsx          Root Stack
    │   ├── (tabs)/
    │   │   ├── _layout.tsx      Native tabs (AppTabs)
    │   │   ├── index.tsx        Home: header, controlled search, live category grid
    │   │   └── explore.tsx      Explore: how it works, pickup counters
    │   └── category/
    │       └── [id].tsx         Live category screen with FlatList
    ├── components/
    │   ├── CategoryCard.tsx     Reusable category tile (Pressable + image + name)
    │   ├── ProductCard.tsx      Reusable product tile (image, name, pack size, ₹ price, ADD)
    │   ├── StatusCard.tsx       Loading / error / empty message card
    │   ├── FallbackImage.tsx    Image with an accessible placeholder if the URL fails
    │   ├── app-tabs.tsx         Native tab navigator (iOS/Android)
    │   ├── app-tabs.web.tsx     Tab bar used on web
    │   └── animated-icon.tsx    Starter splash overlay
    ├── constants/
    │   └── theme.ts             CampusColors palette, spacing, tab inset
    └── types/
        ├── category.ts          Category, CategoryRow, toCategory
        └── product.ts           Product, ProductRow, toProduct
```

## TypeScript models

```ts
// What the screens use
export type Category = {
  id: string;      // database bigint as a string, used in the URL: /category/6
  name: string;
  image: string;   // HTTPS image URL stored in the database
};

export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // equals a Category.id; this is the relationship
  quantity: string;    // pack size such as "200 pages" or "750 ml", not a cart count
  price: number;       // numeric(10,2) from Postgres, converted with Number()
};

// What Supabase returns: numeric ids (and price may arrive as a string)
export type CategoryRow = { id: number; name: string; image: string };
export type ProductRow = { id: number; name: string; image: string; category_id: number; quantity: string; price: number | string };

type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps  = { product: Product;  onAdd:  (product: Product) => void };
```

| Category id | Name | Products |
|---|---|---|
| `5` | Stationery | 4 |
| `6` | Snacks | 4 |
| `7` | Study Gear | 3 (odd count, uses the spacer cell) |
| `8` | Bottles & Mugs | 2 (3 after the manual Table Editor product) |
| `9` | Room Essentials | 3 (odd count) |
| `10` | Sports & Fitness | 0 (kept empty on purpose to show `ListEmptyComponent`) |

IDs are generated by Postgres. They start at 5 in this project because the A6 constraint tests used 1 to 4, which is why the app never hardcodes them.

## Test scenarios

| # | Scenario | Expected result |
|---|---|---|
| 1 | Open the app | Home shows the header, location row, search box, notice card and "Shop by Category", then the six categories from Supabase |
| 2 | Search box is empty | No ✕ button and no "Searching for" line |
| 3 | Type only spaces | ✕ appears, but no preview because `trim()` is empty |
| 4 | Type `gel pens` | "Searching for: gel pens" appears under the search box |
| 5 | Tap ✕ | Input clears and the preview disappears |
| 6 | Rename a category in Supabase, reopen the app | Home shows the new name with no code change |
| 7 | Tap **Snacks** | Opens `/category/6` titled "Snacks" with its 4 products only, loaded with `eq('category_id', '6')` |
| 8 | Open each category | Stationery 4, Study Gear 3, Bottles & Mugs 2, Room Essentials 3. No item appears in the wrong category |
| 9 | Product layout | Two equal cards per row, each with image, 2-line name, pack size, ₹ price and ADD |
| 10 | Open **Study Gear** (3 items) | The third card stays half width. The header still says 3 items (the spacer is not counted) |
| 11 | Tap ADD on any product | Alert "Cart coming soon" naming that exact product. Nothing is written anywhere |
| 12 | Open **Sports & Fitness** | "0 items available" header plus the "Shelf is empty right now" card |
| 13 | Open `/category/99999` or `/category/abc` | A different full-screen "404 / Category not found" view and no crash |
| 14 | Turn off the network and open a category | "Couldn't load this category" with Try again, different from empty and not found. Try again works once back online |
| 15 | Insert a product or change a price in Supabase, reopen the category | The new product and the new price appear, and the count updates |
| 16 | Remove `.env` and restart | "Supabase is not configured" message instead of a crash |
| 17 | Press Back (header, gesture or Android back) | Returns to Home with the tabs visible |
| 18 | Switch to Explore and back | Tabs still work. Category detail opens above the tabs in the root Stack |
| 19 | Image URL fails | Card shows a 🖼️ placeholder with the item name and an accessibility label |

All scenarios except 11 were run automatically in headless Chrome against the web build and the live Supabase project (see `docs/evidence/`). On web, `Alert.alert` does nothing, so scenario 11 was checked on an Android phone in Expo Go (passed, see `docs/screenshots/device-add-alert.jpg`).

**Known limitations:** product and category photos are hotlinked from Unsplash, so they need a network connection and depend on that host. Owned image storage is a later topic; until then `FallbackImage` shows a labelled placeholder when a URL fails. Data refreshes when a screen remounts (or with pull-to-refresh on Home), not in real time.

## Key concepts in this code

- **Controlled input:** `value={searchQuery}` and `onChangeText={setSearchQuery}` mean React state is the single source of truth for what the TextInput shows.
- **Typed callback:** `onAdd: (product: Product) => void` lets ProductCard tell the screen which product was tapped without owning any business logic. `onPress={() => onAdd(product)}` passes a function instead of calling it during render.
- **Dynamic route:** `category/[id].tsx` matches `/category/<anything>`. `useLocalSearchParams<{ id: string }>()` reads the segment, and the effect depends on `[id]` so a new id fetches again.
- **`eq` and `maybeSingle` vs `filter` and `find`:** the filtering now happens in Postgres. `eq('category_id', id)` returns only matching rows, and `maybeSingle()` returns one category or `null` without an error, which is what drives the not-found screen.
- **`Promise.all`:** the category and its products are independent requests, so they run at the same time instead of one after the other.
- **Effect cleanup:** each effect sets `isActive = false` in its cleanup, so a slow response for an old id can never overwrite the screen for a new one.
- **ID normalization:** Postgres ids are numbers, route params are strings. `toCategory` and `toProduct` convert once at the boundary, and `price` goes through `Number()`.
- **FlatList:** `renderItem` receives `{ item }`, `keyExtractor` returns a stable key, `numColumns={2}` builds the grid, and `columnWrapperStyle` spaces each row. An odd list gets one empty layout cell so the last card keeps its width; that cell is never a product.

## Database (Supabase / PostgreSQL)

The catalogue lives in a Supabase project; there are no local data arrays left in the app.

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCTS : contains
    CATEGORY {
        bigint id PK "generated identity"
        text name "NOT NULL, UNIQUE"
        text image "NOT NULL"
        timestamptz created_at "default now()"
    }
    PRODUCTS {
        bigint id PK "generated identity"
        bigint category_id FK "NOT NULL, references category.id"
        text name "NOT NULL"
        text quantity "pack size, NOT NULL"
        numeric price "numeric(10,2), CHECK >= 0"
        text image "NOT NULL"
        integer stock "default 0, CHECK >= 0"
        boolean is_available "default true"
        timestamptz created_at "default now()"
    }
```

**One-to-many relationship:** one category has many products, and every product belongs to exactly one category. `products.category_id` is a foreign key to `category.id`, so:

- a product cannot point at a category that does not exist (no orphaned products),
- `ON DELETE RESTRICT` blocks deleting a category that still has products,
- `ON UPDATE CASCADE` keeps product references correct if a category id ever changes,
- `products_category_id_idx` indexes the foreign key, because the app always asks for "products where category_id = X".

`quantity` is the pack size ("200 pages", "750 ml"), while `stock` is how many packs the store holds. `price` is numeric so it can be sorted and compared; the `₹` is added in the UI.

| File | Purpose |
|---|---|
| `database/schema.sql` | Creates both tables, constraints, the FK index and enables RLS. Run once on a fresh project. |
| `database/schema-checks.sql` | Controlled tests: structure, constraints, RLS flag, generated ID, and rejected null, negative price, invalid category and blocked category delete. |
| `database/evidence/a6-schema-checks.md` | Results of every schema check, run on the Supabase project. |
| `database/seed.sql` | Seeds the 6 campus categories and 16 products. Category IDs are resolved by name, and a rerun inserts nothing. |
| `database/queries.sql` | Query exercises: list, filter by category, `ILIKE` search, price filter and sort, `JOIN`, count per category with `LEFT JOIN`, and one targeted `UPDATE`. |
| `database/evidence/a7-seed-and-queries.md` | Seed result and the output of every query. |
| `database/permissions.sql` | Read-only API: revokes every client privilege, grants `SELECT` only, and adds the two `SELECT` policies. |
| `database/permissions-checks.sql` | Verifies policies, RLS and the real privileges of `anon` and `authenticated`, plus the availability test. |
| `database/evidence/a8-api-security.md` | Grants before and after, public GET results, denied writes and the availability test, and the Postman Collection Runner result (19/19 tests passed) with screenshots. |
| `postman/CampusStore.postman_collection.json` | The API tests (4 reads, a search, the denied no-op PATCH and an unchanged-price check), each with Postman test assertions. |
| `postman/CampusStore.postman_environment.example.json` | Postman environment with empty `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. |

### Security model

| Layer | Setting | Effect |
|---|---|---|
| Table exposure | Data API on, `public` schema, both tables exposed | `/rest/v1/category` and `/rest/v1/products` exist |
| Operation privileges | `anon` and `authenticated`: `SELECT` only | Any insert, update or delete from a client fails with `42501 permission denied` |
| Row policies (RLS) | Categories: all rows. Products: `is_available = true` | Hidden products disappear from the API without any app change |

The app and Postman use only the **publishable key**, which makes requests run as `anon`. It is safe to ship because the grants and policies above limit `anon` to reading the public catalogue. The secret/service_role key and the database password are never used in the client, Postman or this repository; `.env` is gitignored.

## Milestone log

### Assignment 1: Static home shell (tag `assignment-1`)

- Replaced the Expo starter screen with the CampusStore Home screen in `src/app/index.tsx`.
- Navy header with app name, tagline ("Ready for your next class") and an "Open till 11 PM" badge, laid out in a row with `flexDirection: 'row'`.
- Pickup location row (📍 Central Library Block, North Campus).
- Search `TextInput` with a placeholder (uncontrolled for now).
- `ScrollView` with a notice card, the "Shop by Category" title, intro text and store timings.
- All styles live in `StyleSheet.create`, every string sits inside `<Text>`, and `SafeAreaView` from `react-native-safe-area-context` protects the notch area.
- Explore tab rewritten as a campus info screen (how it works and pickup counters).
- Removed unused starter components and added a `CampusColors` palette in `src/constants/theme.ts`.

### Assignment 2: Interactive home and data-driven categories (tag `assignment-2`)

- Search is now a controlled `TextInput` (`searchQuery` with `useState`, `value` and `onChangeText`).
- A ✕ clear button appears only while the input is non-empty.
- When `searchQuery.trim()` is non-empty, the header shows "Searching for: ...". Data is not filtered yet.
- `src/data/categories.ts` exports the `Category` type `{ id, name, image }` and six campus categories.
- `src/components/CategoryCard.tsx` is a reusable, accessible `Pressable` card that takes `category` and an `onPress(category)` callback.
- Home renders `categories.map(...)` with `key={category.id}` into a 3-column grid built with `flexWrap`.
- Tapping a card shows an `Alert` with that category's name.

### Assignment 3: Category navigation (tag `assignment-3`)

- Root `src/app/_layout.tsx` is now a `Stack` with a navy header. The `(tabs)` group hides its header so Home keeps its custom one.
- `src/app/(tabs)/_layout.tsx` renders the existing native tab navigator (`AppTabs`) with Home and Explore.
- Home and Explore moved into `src/app/(tabs)/`.
- New dynamic route `src/app/category/[id].tsx` handles every category, so there is no file per category.
- Tapping a category calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })`, replacing the A2 alert.
- The category screen reads the id with `useLocalSearchParams<{ id: string }>()` and looks it up with `categories.find(item => item.id === id)`.
- The header title uses `category?.name ?? 'Category'`, and the body shows the category name, its ID and a "Products coming next" placeholder.
- An unknown id such as `/category/999` shows "Category not found" with a Back to Home button instead of crashing.

### Assignment 4: Product data and reusable cards (tag `assignment-4`)

- `src/data/products.ts` exports the `Product` type `{ id, categoryId, name, price: number, quantity, image }` and 16 campus products.
- Products are spread across five categories (2 to 4 each), and every `categoryId` points to a real `Category.id`. Sports & Fitness has no products yet.
- `src/components/ProductCard.tsx` takes `product: Product` and `onAdd: (product: Product) => void`. It shows the image, the name (max 2 lines), the pack size, the price as `₹` plus the numeric price, and an ADD button.
- The category screen uses `products.filter(product => product.categoryId === id)` and renders the matches with `ScrollView` and `map`, keyed by `product.id`, in a two-column `flexWrap` grid.
- ADD shows an alert that names the product and says the cart is coming soon. There is no cart state, counter or storage.
- Unknown category IDs still show "Category not found".

### Assignment 5: Complete browsing experience (tag `assignment-5`)

- The category screen now renders `categoryProducts` with a `FlatList` (`data`, `renderItem={({ item }) => ...}`, `keyExtractor={(item) => item.id}`, `numColumns={2}`).
- `columnWrapperStyle` gives every row two equal-width cards, and `ListHeaderComponent` holds the banner, category name and item count.
- `ListEmptyComponent` explains that a real category (Sports & Fitness) has no stock yet.
- Unknown IDs return early with a different full-screen "Category not found" view (navy 404 badge and Back to Home).
- ADD still only shows the product-specific "Cart coming soon" alert.
- Polish: the new `FallbackImage` component shows a labelled 🖼️ placeholder when an image URL fails. CategoryCard, ProductCard and the category banner all use it.
- Added ESLint through `npx expo lint`. TypeScript and lint both pass.
- README now documents the navigation flow, folder tree, TypeScript models, test scenarios and screenshots.

### Assignment 6: CampusStore database (tag `assignment-6`)

- Created a dedicated Supabase project for CampusStore with the Data API enabled, automatic table exposure off and automatic RLS on.
- `database/schema.sql` creates `public.category` and `public.products` with generated `bigint` identity keys, a unique non-null category name, a numeric non-negative price, optional `stock` (non-negative, default 0) and `is_available` (default true), and a required `category_id` foreign key with `ON DELETE RESTRICT`.
- Indexed `products.category_id` and enabled RLS on both tables. No write policies exist.
- `database/schema-checks.sql` proves the constraints: a generated ID is assigned, and a null image, a negative price, an unknown category and deleting a category that has products are all rejected.
- Results are recorded in `database/evidence/a6-schema-checks.md`.
- README documents the one-to-many relationship. The mobile app is unchanged and still uses the local arrays from A5.

### Assignment 7: Seed and query the campus catalogue (tag `assignment-7`)

- `database/seed.sql` migrates the original catalogue into Supabase: 6 categories and 16 products, with 2 to 4 products per populated category, odd counts in Study Gear and Room Essentials (3 each), and Sports & Fitness kept empty on purpose.
- Products find their category through a `JOIN` on the category name, so no generated ID is assumed (the seeded IDs start at 5 because A6's tests used 1 to 4).
- The seed is safe to rerun: `ON CONFLICT (name) DO NOTHING` for categories and `WHERE NOT EXISTS` for products. A second run left the counts at 6 and 16.
- Prices are numeric, quantities are pack sizes, and all images are HTTPS. Exam Clipboard started with a labelled `placehold.co` PNG placeholder.
- `database/queries.sql` answers every question in the brief, and the targeted `UPDATE ... WHERE ... RETURNING` replaced only Exam Clipboard's placeholder with a real photo.
- One extra product (Glass Sipper Bottle, Bottles & Mugs) is inserted by hand in Table Editor and is not in the seed, so the two methods never duplicate rows.
- Results are recorded in `database/evidence/a7-seed-and-queries.md`. The app still runs on the local arrays.

### Assignment 8: Secure and test the Data API (tag `assignment-8`)

- Found that Supabase's default grants gave `anon` and `authenticated` every privilege (including `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`) on both tables, with RLS as the only barrier.
- `database/permissions.sql` revokes all of it, grants `SELECT` only, keeps RLS on and adds two `SELECT` policies: every category, and only products with `is_available = true`. No write policies exist.
- `database/permissions-checks.sql` confirms with `has_table_privilege` that both client roles can read and cannot insert, update, delete or truncate.
- `postman/` holds the collection (publishable key in the `apikey` header, no Bearer token) and an empty environment template.
- Public GETs return all categories, all products, one category's products and products under ₹100 sorted by price. A no-op `PATCH` of a price, a `POST` and a `DELETE` with the guest key all return `401` with `42501 permission denied`, and the data is unchanged.
- Hiding Assorted Chocolate Box with `is_available = false` removed it from the public GET; restoring it brought it back.
- README explains table exposure vs operation privileges vs row policies. Evidence is in `database/evidence/a8-api-security.md`. No mobile SDK yet.

### Assignment 9: Expo SDK and live Home categories (tag `assignment-9`)

- Installed `@supabase/supabase-js` with `npx expo install`. `utils/supabase.ts` creates the client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only), with session storage turned off because the app has no login.
- If either variable is missing the client is `null` and `supabaseConfigError` explains how to fix `.env`, so Home shows a readable message instead of crashing. `.env.example` has blank placeholders and `.env` is gitignored.
- `Category` moved to `src/types/category.ts`. `toCategory` turns the numeric database id into a string so it can be used as the `[id]` route param.
- Home fetches categories once per mount in `useEffect` with explicit columns (`id, name, image`). An `isActive` flag set to `false` in the cleanup stops a late response from updating an unmounted screen.
- Home shows distinct loading, request error (with Try again) and empty catalogue states through the new reusable `StatusCard`, and pull-to-refresh reloads the list. There is no silent fallback to local data.
- Search preview, the ✕ button, tabs, the `CategoryCard` grid and navigation are unchanged.
- **Known limitation (temporary):** the category screen still uses the A5 local arrays, with their ids changed to the seeded database ids (5 to 10) so navigation from live categories keeps working. A10 replaces them with Supabase queries.
- Evidence: `docs/evidence/a9-live-categories.md` and the `docs/screenshots/a9-*.jpg` screenshots.

### Assignment 10: Live product catalogue (tag `assignment-10`)

- `Product` moved to `src/types/product.ts` with `category_id` (replacing `categoryId`) and a numeric `price`. `toProduct` converts the ids to strings and the price with `Number()`.
- `src/app/category/[id].tsx` reads the route id and runs two independent Supabase requests with `Promise.all`: the category by `eq('id', id).maybeSingle()` and its products by `eq('category_id', id)`, with explicit columns.
- The effect depends on `[id]`, resets the old category and products before every fetch, and ignores late responses through an `isActive` cleanup flag. A non-numeric id skips the request and goes straight to not found.
- Loading, request failure (with Try again), category not found and a valid empty category are four separate screens.
- The two-column `FlatList` keeps stable keys, the header shows the real product count, and `ListEmptyComponent` handles Sports & Fitness. Odd counts get one layout-only spacer cell so the last card keeps its width; the spacer is never a product and is not counted.
- Deleted `src/data/categories.ts` and `src/data/products.ts`. Every category and product now comes from Supabase.
- ADD is still only the product-specific "Cart coming soon" alert. No cart, counters, auth or persistence.
- Tested live: inserting a product and changing a price in Supabase showed up after reopening the category. README now covers setup, environment placeholders, architecture, schema, security model, test scenarios and screenshots. Evidence: `docs/evidence/a10-live-catalogue.md`.
