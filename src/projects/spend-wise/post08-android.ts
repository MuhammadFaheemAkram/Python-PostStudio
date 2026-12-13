import { definePost } from '../../lib/factories';

// 8 (Android profile) — The Android app on the real API: the refresh race, Keystore tokens, server maths.
export default definePost({
  audience: 'android',
  title: 'Three 401s, one refresh',
  highlightWord: 'one refresh',
  subtitle: 'The Android app on the real API, and the race rotating tokens create.',
  layout: 'sequence',
  quote: 'A once-only token needs a once-only refresh.',
  layoutData: {
    actors: ['Dashboard', 'OkHttp', 'API'],
    steps: [
      { from: 'Dashboard', to: 'OkHttp', label: '3 requests at once' },
      { from: 'OkHttp', to: 'API', label: '3 × GET', detail: 'with an expired access token' },
      { from: 'API', to: 'OkHttp', label: '3 × 401', tone: 'fail' },
      { from: 'OkHttp', to: 'OkHttp', label: 'synchronized', detail: 'one refreshes, two wait' },
      { from: 'OkHttp', to: 'API', label: '1 × POST /auth/refresh' },
      { from: 'OkHttp', to: 'Dashboard', label: '3 × 200', detail: 'the ViewModel never noticed', tone: 'ok' },
    ],
    note: 'Without the lock, a rotated token is sent again. The server calls it theft.',
  },
  linkedInCaption: `Project 03 • Post 8/8 — SpendWise (Android + Python API)

The SpendWise API was ready. Time to move the Android app onto it.

This one had a lot more to move than Movie Explorer: a login, money, and every total the app used to calculate itself.

🔐 Sign-in
→ a login screen and a session gate; log out in Settings
→ tokens in DataStore, encrypted with an AES key that lives in the Android Keystore. The key can't be read out, so a copied file is useless. (EncryptedSharedPreferences was deprecated in 2025; Google now suggests the Keystore directly.)
→ an OkHttp Authenticator: on any 401 it refreshes the tokens and retries the request once. Every API call gets that for free.

⚠️ The race
The dashboard fires three requests at once. The access token has expired, so all three get 401. If each one refreshed, the second and third would send a refresh token the first had already rotated, and the server would treat it as theft and log the user out.

So refreshing is synchronized: one thread refreshes, the others wait, see the token has changed, and simply retry. Checked on the emulator: three parallel 401s, one refresh.

🧮 The server does the maths
→ dashboard, monthly report, budget progress and balances come from the API
→ the app's own aggregation code and its balance use case are deleted
→ the last answer per month is saved as JSON in Room, so the dashboard still works offline
→ a data version counter refreshes every screen after a successful write

🗄️ Room's new job
Room is a cache of the server now: no foreign keys, replaced on refresh, wiped at login and logout so one user's data never shows to the next.

Also fixed on the way: editing a recurring rule used to recalculate its next date, silently moving the rent. Edits no longer send dates.

41 unit tests (MockWebServer for the authenticator, contract tests on recorded API responses) and 9 instrumented tests.

That wraps Project 03. Next: Project 04, DevJourney.

🔗 The Android repo (branch feature/api-binding): link in the first comment.

How do you handle parallel 401s in your app? 👇

#AndroidDev #Kotlin #OkHttp #Retrofit #Security #Python #FastAPI #MobileDevelopment #LearningInPublic`,
});
