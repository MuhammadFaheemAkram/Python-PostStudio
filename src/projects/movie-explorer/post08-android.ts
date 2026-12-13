import { definePost } from '../../lib/factories';

// 8 (Android profile) — The Android app moves from the fake API + Room onto the real API.
export default definePost({
  audience: 'android',
  title: 'Room out, Retrofit in',
  highlightWord: 'Retrofit in',
  subtitle: 'The Android app on the real API: the fake service and the Room favorites table are gone.',
  layout: 'pipeline',
  quote: 'Swap the data layer. Leave the screens alone.',
  layoutData: {
    steps: [
      { label: 'HomeScreen', layer: 'UI', detail: 'shows the movies, or an error inline' },
      { label: 'HomeViewModel', layer: 'UI', detail: 'the same use cases as before' },
      { label: 'DefaultMovieRepository', layer: 'data', detail: 'two StateFlows; the server is the truth' },
      { label: 'safeApiCall', layer: 'data', detail: 'every failure becomes one readable message' },
      { label: 'MovieApiService', layer: 'network', detail: 'Retrofit + kotlinx.serialization' },
    ],
    returnLabel: 'state',
  },
  linkedInCaption: `Project 01 • Post 8/8 — Movie Explorer (Android + Python API)

The backend was ready. Time to move the Android app onto it.

Before, the app had a FakeMovieApiService with hard-coded movies and a Room table for favorites. Both are deleted now. The screens barely noticed.

What changed, layer by layer:

📡 Network
→ Retrofit + OkHttp + kotlinx.serialization, with the base URL in BuildConfig
→ 10.0.2.2:8000 on the emulator: that's the emulator's name for my Mac's localhost
→ Android blocks plain http:// by default, so a debug-only network_security_config allows it. Release builds keep the strict one.
→ the DTOs follow the API: releaseYear became an Int, isFavorite arrived, lists come wrapped in { items, total, limit, offset }

🧯 Errors
safeApiCall wraps every call and turns three kinds of failure into one message the UI can show:
→ IOException: the server can't be reached
→ HttpException: the API's own {"detail": ...}, either a sentence ("Movie with id 5 was not found.") or a list of field errors, shown as "rating: Input should be ..."
→ SerializationException: the JSON didn't match
It never catches coroutine cancellation: leaving a screen isn't an error.

❤️ Favorites
The server is the single source of truth now. The repository keeps two StateFlows, the movies and the favorites, and combines them, so tapping a heart on Details updates the heart on Home without another request. The tap sends PUT or DELETE based on what the user sees, and both are safe to retry.

The app also gained a movie form (add, edit, delete) behind a "Manage movies" setting. Since the API now demands an admin key for those, sending that key from the app is the next step.

The lesson: a clean repository interface is what made this a data-layer change, not a rewrite.

That wraps Project 01. Next: Project 02, ConnectHub: users, a follow graph, real push notifications and live chat.

🔗 Source code (API and app): links in the first comment.

When you moved an app from mock data to a real API, what broke first? 👇

#AndroidDev #Kotlin #Retrofit #JetpackCompose #CleanArchitecture #Python #FastAPI #LearningInPublic`,
});
