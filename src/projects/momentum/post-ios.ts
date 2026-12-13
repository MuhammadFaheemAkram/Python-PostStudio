import { definePost } from '../../lib/factories';

// 9 (iOS profile) — The iOS app: SwiftData as the outbox, a main-actor sync engine.
export default definePost({
  audience: 'ios',
  title: 'SwiftData as an outbox',
  highlightWord: 'an outbox',
  subtitle: 'On the real API, an edit is saved with its mutation, then synced.',
  layout: 'fork',
  quote: 'Show it at once. Send it later. Never lose it.',
  layoutData: {
    trigger: { title: 'tap ✓', detail: 'CompleteHabitUseCase' },
    immediate: { title: 'row + PendingMutation', detail: 'one ModelContext.save()' },
    question: 'is the API reachable?',
    outcomes: [
      { title: 'yes', detail: 'pushed about 2.6 s later, then pulled', tone: 'ok' },
      { title: 'no', detail: 'it waits in the outbox, already on screen', tone: 'fail' },
    ],
    note: 'Two devices offline: a goal at 8, +1 on one, +2 on the other. After sync: 11 on both.',
  },
  linkedInCaption: `Project 05 • Post 9/9 — Momentum (iOS + Python API)

The Momentum backend was built for offline phones. Time to make the iOS app one.

Before, the app had a fake sync service, a bundled seed.json and SwiftData as the only copy. Now SwiftData is still the first copy, and the server keeps every device in agreement.

✍️ The write path
→ the outbox is a SwiftData model, PendingMutationEntity, saved in the same save() as the row. Either both reach the disk or neither does; on an error, rollback()
→ a mutation carries only the changed fields, with their old values as the base
→ the screen updates at once. The network comes later

🔄 The sync engine
→ a @MainActor engine around a main-actor ModelContext
→ push the outbox, then pull the changes
→ single-flight: a sync requested during a sync runs once more after it, never in parallel
→ 409 SYNC_RESET_REQUIRED: wipe the synced rows (never the outbox) and download again
→ it syncs at login, on launch, when the app returns to the foreground, 2 s after an edit, from "Sync now", and in a BGAppRefreshTask

🧪 Checked live, not just in tests
A small script copies the app's SQLite store off the simulator and compares it with a fresh download from the API.
→ after login: 70 rows downloaded, CONVERGED
→ an online check-in reached the server about 2.6 s after the tap (2 s of it is the debounce)
→ with the API stopped, the edit stayed in the outbox, and went out when it came back
→ two devices offline: a goal at 8, +1 on one, +2 on the other. 11 on both

📥 Step two: the server's numbers
→ dashboards, streaks and badges come from the API, stored as JSON plus an ETag, refreshed with 304s
→ why not URLCache? It doesn't work offline in a way you control, and it can hide the 304
→ a real update: an 8A build holding an unsent edit, updated to 8B. SwiftData's lightweight migration kept it, and it was pushed

🐛 The lesson I won't forget: a @Model property named entity crashed every save. SwiftData is Core Data underneath, and NSManagedObject already has an entity. The crash showed up as every test failing at once.

134 tests in 31 suites, all on the feature/api-binding branch; main keeps the offline-only app.

That wraps Project 05. Next: Project 06, Evently.

iOS devs: have you used SwiftData for anything beyond a local cache? 👇

#iOSDev #Swift #SwiftUI #SwiftData #SwiftConcurrency #OfflineFirst #DataSync #Python #LearningInPublic`,
});
