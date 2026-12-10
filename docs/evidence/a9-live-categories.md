# Assignment 9 evidence: live Home categories

Tested on 2026-12-11 on the Expo web build in headless Chrome (390 x 844 phone viewport) against the CampusStore Supabase project, plus `npx tsc --noEmit` and `npx expo lint` (both clean). No keys appear here; the app reads them from the gitignored `.env`.

| # | Check | Result |
|---|---|---|
| 1 | Home shows all six categories, loaded from Supabase | PASS |
| 2 | The request is `GET /rest/v1/category?select=id,name,image&order=id.asc` (explicit columns) | PASS |
| 3 | Search preview "Searching for: gel pens" still appears | PASS |
| 4 | ✕ still clears the search and hides the preview | PASS |
| 5 | Tapping Snacks navigates to `/category/6`, the real database id (normalized to a string) | PASS |
| 6 | The category screen, still on temporary local data aligned to the DB ids, shows 4 Snacks | PASS |
| 7 | Back returns to Home | PASS |
| 8 | `/category/999` still shows Category not found | PASS |
| 9 | Explore tab still renders | PASS |
| 10 | Blocking `*.supabase.co` shows "Couldn't load categories" with a readable network message and Try again | PASS |
| 11 | Unblocking and pressing Try again loads the categories | PASS |
| 12 | A controlled empty response (`[]`, injected in the browser) shows "No categories yet" | PASS |
| 13 | A server started without `.env` (`EXPO_NO_DOTENV=1`) shows "Supabase is not configured" instead of crashing, with no pointless retry button | PASS |
| 14 | Renaming Stationery to "Stationery & Pens" in Supabase, then remounting Home, shows the new name with no source edit. The name was restored afterwards | PASS |

Screenshots: `docs/screenshots/a9-home-live.jpg`, `a9-home-error.jpg`, `a9-home-empty.jpg`, `a9-home-missing-config.jpg`.
