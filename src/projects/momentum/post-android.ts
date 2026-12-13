import { definePost } from '../../lib/factories';

// 9 (Android profile) — The Android app: offline first, with a Room outbox and a sync engine.
export default definePost({
  audience: 'android',
  title: 'Write locally, sync later',
  highlightWord: 'sync later',
  subtitle: 'On the real API, every edit is a row plus a mutation, saved together.',
  layout: 'pipeline',
  quote: 'The network is a background job, not a loading spinner.',
  layoutData: {
    steps: [
      { label: 'tap ✓', detail: 'the screen updates at once', layer: 'ui' },
      { label: 'LocalWriter', detail: 'the row and its mutation, one Room transaction', layer: 'data' },
      { label: 'pending_mutations', detail: 'only changed fields, with their old values', layer: 'outbox' },
      { label: 'SyncWorker', detail: 'WorkManager: 2 s debounce, network constraint, backoff', layer: 'work' },
      { label: 'SyncEngine', detail: 'push 200 at a time, then pull; one sync at a time', layer: 'sync' },
    ],
    returnLabel: 'server rows',
  },
  linkedInCaption: `Project 05 • Post 9/9 — Momentum (Android + Python API)

The Momentum backend was built for offline phones. Time to make the Android app one.

Before, the app had a fake sync service and Room as the only copy. Now Room is still the first copy, and the server keeps every device in agreement.

✍️ The write path
→ every repository writes the row and its mutation in ONE Room transaction. Either both reach the disk or neither does
→ the mutation is made by diffing the row before and after the edit: only the changed fields travel, with their old values as the base
→ two queued edits of the same row chain their bases, so the phone never conflicts with itself
→ then a sync is requested. The UI never waits for the network

🔄 The sync engine
→ push the outbox, oldest first, 200 per request, then pull
→ a pushed result replaces the local copy, unless a newer edit of that row is still waiting
→ pull pages are saved together with the cursor, in one transaction, so a crash can't skip a page
→ a 409 SYNC_RESET_REQUIRED wipes the synced tables, never the outbox, and downloads again
→ a Mutex allows one sync at a time; WorkManager runs it 2 s after an edit, on start, and every 15 minutes

🐛 Two v1 bugs fixed on the way
→ check-ins were saved on the UTC day. Now "today" is the local date
→ @Insert(REPLACE) is a DELETE plus an INSERT, and the delete cascaded into child rows. Now it's @Upsert

📥 Step two: the server's numbers
→ dashboards, streaks and badges now come from the API, cached in Room as JSON plus an ETag
→ after 4 syncs queued offline, 24 refresh requests came back as 304s
→ the server's streak was 8 where the old local rules said 5: a skipped day is neutral now

🧪 Checked live on the emulator
→ "the other device" (a script on the same account) skipped a habit the phone had done offline: done won, and the other device's note survived
→ a routine tick and a move made exactly 2 mutations
→ the first real Room migration: an 8A build with an unsent edit, updated to 8B while offline. The edit was still in the outbox and reached the server
→ 62 JVM tests and 9 instrumented tests, including the API's own rank test vector and recorded API responses

All on the feature/api-binding branch; main keeps the fake-API app.

That wraps Project 05. Next: Project 06, Evently.

Android devs: Room as the source of truth, or the server? 👇

#AndroidDev #Kotlin #Room #WorkManager #OfflineFirst #DataSync #Python #FastAPI #LearningInPublic`,
});
