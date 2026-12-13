import { definePost } from '../../lib/factories';

// 8 (iOS profile) — The iOS app moves from fake JSON + SwiftData onto the real API.
export default definePost({
  audience: 'ios',
  title: 'One list, three screens, no database',
  highlightWord: 'no database',
  subtitle: 'The iOS app on the real API: SwiftData favorites are gone, and an actor keeps the screens in sync.',
  layout: 'broadcast',
  quote: 'When the server owns the data, the app only shares what it last heard.',
  layoutData: {
    source: { title: 'Broadcast<[Movie]>', detail: 'an actor holding the favorites the server confirmed' },
    listeners: [
      { title: 'Home', detail: 'the hearts on the grid' },
      { title: 'Details', detail: 'the heart button' },
      { title: 'Favorites', detail: 'the list itself' },
    ],
    note: 'A second Broadcast counts catalog changes, so Home, Search and Details reload after an add, edit or delete.',
  },
  linkedInCaption: `Project 01 • Post 8/8 — Movie Explorer (iOS + Python API)

The backend was ready. Time to move the iOS app onto it.

Before, the app read movies from a bundled JSON file and kept favorites in SwiftData. Both are gone now: favorites live on the server.

That raised a question SwiftData used to answer for me: when Details adds a favorite, how does the heart on Home find out?

My answer is a small actor called Broadcast. It's a Swift take on Kotlin's MutableStateFlow:
→ it holds one value: the favorites the server last confirmed
→ every screen that asks gets an AsyncStream: the current value at once, then every change
→ it's an actor, so many tasks can read and update it safely
→ Home, Details and Favorites all listen to the same one

Writes go to the server first. The broadcast changes only after the server says yes.

The rest of the move:

📡 Networking
→ APIClient, a small URLSession wrapper: builds the request, checks the status code, decodes the JSON
→ base URL http://127.0.0.1:8000/api/v1/ in the simulator, overridable with an environment variable
→ NSAllowsLocalNetworking lets App Transport Security allow plain HTTP to local addresses only
→ Home loads the movies and the favorites at the same time with async let, so the hearts are right from the first frame

🧯 Errors
Every failure becomes an AppError the UI can show: no connection; the API's own {"detail": ...} message (a 422's field errors become "rating: Input should be ..."); or JSON that didn't decode. A cancelled request is not an error: the screen just went away.

🧪 Tests: 49, up from 21, with recorded API responses as fixtures.

The app also gained a movie form (add, edit, delete) behind a "Manage movies" setting. Since the API now demands an admin key for those, sending that key from the app is the next step.

The lesson: once the server owns the data, the app needs a way to share what it heard, not another database.

That wraps Project 01. Next: Project 02, ConnectHub: users, a follow graph, real push notifications and live chat.

🔗 Source code (API and app): links in the first comment.

How do you keep several screens in sync with server data in SwiftUI? 👇

#iOSDev #Swift #SwiftUI #SwiftConcurrency #URLSession #Python #FastAPI #LearningInPublic`,
});
