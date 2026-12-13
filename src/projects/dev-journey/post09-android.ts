import { definePost } from '../../lib/factories';

// 9 (Android profile) — Room v2: catalog split from "my learning", deltas, a migration that keeps notes.
export default definePost({
  audience: 'android',
  title: 'The upgrade that kept the notes',
  highlightWord: 'kept the notes',
  subtitle: 'Room v2 splits the catalog from your learning, and keeps your words.',
  layout: 'truthTable',
  quote: 'Content and personal state can share a screen. They should never share a row.',
  layoutData: {
    columns: ['Version 1 had', 'After migration 1 → 2'],
    rows: [
      { cells: ['the demo catalog', 'dropped; the real one downloads'] },
      { cells: ['progress, challenge status', 'dropped: they point at demo ids'] },
      { cells: ['goals', 'emptied; goals now sync'] },
      { cells: ['notes you wrote', 'kept, and queued for upload'], highlighted: true },
    ],
    note: 'MigrationTest runs a real version 1 database through the migration on a device.',
  },
  linkedInCaption: `Project 04 • Post 9/9 — DevJourney (Android + Python API)

The backend was ready. Time to move the Android app onto it.

Until now, DevJourney Android ran on a demo catalog seeded into Room. And it had a bug waiting to happen: a challenge's status lived on the challenge row itself. Once the catalog comes from a server, every catalog update would reset your work. Personal state can't live on rows that someone else updates.

So Room version 2 splits the database in two:

📚 the catalog: roadmaps, sections, topics, resources, challenges. The same for everyone. Only the sync writes it, and it remembers which release it holds.
🙋 my learning: progress, challenge attempts, bookmarks, notes, goals. The app writes it. Changes wait in an outbox until the server has them (the full sync story is Project 05).

🔄 Getting a new release
→ GET /catalog/changes?since=<our release>
→ usually nothing at all; otherwise rows to upsert and ids to remove, in one Room transaction
→ a 409 CATALOG_RESYNC wipes the catalog and downloads it again
→ sign-out deletes your learning but keeps the catalog, so the next sign-in doesn't download it again

📦 The upgrade from the demo version
Users of version 1 have demo progress pointing at demo ids the server doesn't know. Those go. But notes are their own words, so migration 1 → 2 keeps them, clears the demo topic, and puts each one in the outbox: the first sync uploads them. Every CREATE in the migration is copied from Room's exported schema, and a device test runs a real version 1 database through it.

I checked it live: installed the old version, wrote a note, installed the new one over it and signed in. The note went up first, then the catalog came down (39 KB, the first full download).

🐞 The bug only the live check found
The batch progress endpoint answers a plain JSON list. The app expected {"items": [...]}. The server saved the change, but the app couldn't read the answer. Why didn't a test catch it? The device test's fake server answered with the same wrong shape. Now the answer is recorded from the real API and shared by the contract test and the fake server.

The rest of the move: goals that sync, a live dashboard, server search with highlights (with local search when offline), reminders by FCM push, a data export and account deletion. 57 JVM tests and 15 device tests.

That wraps Project 04. Next: Project 05, Momentum.

Android devs: where do your tests' fake answers come from? 👇

#AndroidDev #Kotlin #Room #Retrofit #OfflineFirst #Python #FastAPI #MobileDevelopment #LearningInPublic`,
});
