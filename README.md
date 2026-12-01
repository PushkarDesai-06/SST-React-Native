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
