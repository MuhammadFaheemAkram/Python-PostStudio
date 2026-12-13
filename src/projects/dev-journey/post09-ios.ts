import { definePost } from '../../lib/factories';

// 9 (iOS profile) — SwiftData store v2: catalog vs my learning, deltas, notes kept on upgrade.
export default definePost({
  audience: 'ios',
  title: 'Everyone’s data, and yours',
  highlightWord: 'and yours',
  subtitle: 'SwiftData store v2 keeps the catalog apart from your learning.',
  layout: 'versus',
  quote: 'Content and personal state can share a screen. They should never share a row.',
  layoutData: {
    left: {
      title: 'The catalog',
      tag: 'everyone’s',
      points: ['Only the sync writes it', 'Updated by release: only what changed', 'Kept on sign-out'],
    },
    right: {
      title: 'My learning',
      tag: 'yours',
      points: ['The app writes it, offline too', 'Sent to the server through an outbox', 'Notes survive the upgrade'],
    },
    verdict: 'Version 1 kept progress on the topic rows, so a catalog update could erase it. Now they never touch.',
  },
  linkedInCaption: `Project 04 • Post 9/9 — DevJourney (iOS + Python API)

The backend was ready. Time to move the iOS app onto it.

Until now, DevJourney iOS seeded a demo catalog from bundled JSON. And like the Android app, it kept personal state on catalog rows: whether a topic was completed lived on the topic itself. Replace the catalog, and progress goes with it.

So the SwiftData store, version 2, splits it in two:

📚 the catalog: roadmaps, sections (real rows now, not a string), topics, resources, challenges. Only the sync writes it.
🙋 my learning: progress, bookmarks, notes, challenge work, goals. The app writes it, and an outbox sends it when the network allows (the full sync story is Project 05).

🔄 Getting a new release
→ the sync engine pushes the outbox, asks GET /catalog/changes?since=<our release>, then pulls my learning
→ a CatalogWriter applies a release's changes in one save
→ a 409 CATALOG_RESYNC means downloading everything again
→ sign-out keeps the catalog and its release, so the next person doesn't download it again

📦 The upgrade
Same store file, lightweight migration: every new attribute has a default, so SwiftData migrates by itself and the user's notes survive. If a migration ever failed, the app would start on a new store file instead of crashing.

🐞 The bug I found: notes written before accounts existed are queued for upload at launch. I first did that in a .task, and it could run after the first sync's pull, which deletes local notes the server doesn't have. A race that loses user text. It now runs in app bootstrap, before any sync can start.

A few iOS-specific choices:
→ sync is single-flight: a Task stored and awaited by every later caller
→ no background sync on iOS: the app syncs when opened, after each change and on demand; the outbox keeps everything meanwhile
→ search highlights arrive as parts ({text, highlighted}), not offsets, so Swift's character counting can't point at the wrong letters
→ the daily reminder stays a local notification, because this app has no APNs setup yet

98 tests, with fixtures recorded from the real API and shared with Android.

That wraps Project 04. Next: Project 05, Momentum.

iOS devs: have you shipped a SwiftData migration yet? How did it go? 👇

#iOSDev #Swift #SwiftUI #SwiftData #OfflineFirst #Python #FastAPI #MobileDevelopment #LearningInPublic`,
});
