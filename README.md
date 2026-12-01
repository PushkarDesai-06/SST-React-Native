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
