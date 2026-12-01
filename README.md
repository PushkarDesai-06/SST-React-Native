# CampusStore 🎒

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and hostel room basics. It is a browsing interface only, so there is no login, cart, checkout or payment.

| | |
|---|---|
| **Name** | Pushkar Desai |
| **Roll number** | 24bcs10085 |
| **Stack** | Expo SDK 58, React Native, Expo Router, TypeScript, StyleSheet |

## Run the app

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator, `i` for the iOS simulator, or `w` for web.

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
