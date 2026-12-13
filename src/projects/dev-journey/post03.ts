import { definePost } from '../../lib/factories';

// 3 — Catalog deltas: rows stamped with the release that last changed them.
export default definePost({
  title: '547 bytes, not 31,751',
  highlightWord: '547 bytes',
  subtitle: 'After a release, the apps download only what changed since theirs.',
  layout: 'stats',
  quote: 'Stamp every row with when it changed, and “what’s new?” is one WHERE clause.',
  layoutData: {
    stats: [
      { value: '31,751', label: 'bytes: the full catalog', tone: 'bad' },
      { value: '547', label: 'bytes: one topic changed (1.7 %)', tone: 'good' },
      { value: '0', label: 'body bytes when nothing changed' },
    ],
    points: [
      'Each row carries changed_in_release, the release that last changed it',
      '?since=N returns rows changed after N; retired rows are the removals',
      'A release the server doesn’t know: 409, download everything again',
      'Release number and rows are read in one REPEATABLE READ transaction',
      'The surprise: one topic put back re-numbered the 9 after it',
    ],
  },
  linkedInCaption: `Project 04 • Post 3/9 — DevJourney API (Python)

Both DevJourney apps are offline-first. They keep the whole catalog on the phone.

So when editors publish a release, what should the app download?

Not everything again. Every catalog row now carries one extra column: changed_in_release, the release that last changed it.

The endpoint is GET /catalog/changes?since=N:
→ live rows changed after N = the upserts
→ retired rows changed after N = the removals (tombstones live in the same table)
→ a since the server has never heard of = 409 CATALOG_RESYNC, and the app downloads everything
→ the release number and the rows are read in one REPEATABLE READ transaction, so they always match
→ the answer for (newest, since) can never change, so it's cached

I measured it on the dev server, with a one-topic title change published through the full editor → review → approve flow:

📦 the full catalog: 31,751 bytes (8,840 gzipped)
📦 the delta for that change: 547 bytes, 1.7 % of the full download
📦 an app start with no new release: a 304, no body at all

That last one is the common case. Releases are rare; app starts are not. A test keeps the one-topic delta under 5 % of the full catalog.

The surprise: topics had a sort_order across the whole roadmap. Putting one topic back re-numbered every topic after it, so the delta carried 10 rows instead of 1. Still correct, still small, but it's why ordered lists often use gaps (10, 20, 30) or fractional keys instead.

This is also where the previous post's conditional upsert pays off. A row that didn't really change keeps its old release number, so it never shows up in a delta.

Next post: topics have prerequisites. That makes the catalog a graph.

How does your app learn that its cached data is out of date? 👇

#Python #FastAPI #PostgreSQL #API #Caching #OfflineFirst #MobileDevelopment #BackendDevelopment #LearningInPublic`,
});
