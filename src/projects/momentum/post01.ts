import { definePost } from '../../lib/factories';

// 1 — The opener: a habit tracker that has to work offline, on two devices.
export default definePost({
  title: 'Habits that sync, even offline',
  highlightWord: 'even offline',
  subtitle: 'Days without a network, two devices, one answer.',
  layout: 'projectHero',
  quote: 'Offline is just concurrency with a very slow network.',
  layoutData: {
    description:
      'Check-ins, streaks, routines and goals. Two phones edit offline, the server merges them, and every copy ends up the same.',
    editionsLabel: 'one API, two apps',
    editions: [
      { platform: 'Android', stack: 'Room · WorkManager' },
      { platform: 'iOS', stack: 'SwiftData · async/await' },
      { platform: 'Python API', stack: 'FastAPI · PostgreSQL', current: true },
    ],
    features: [
      'Days stored as local dates',
      'Streaks with rest days',
      'Two-way sync, merged per field',
      '90 devices load-tested',
    ],
    stack: ['FastAPI (async)', 'PostgreSQL', 'Redis', 'Hypothesis'],
  },
  linkedInCaption: `🚀 Project 05 — Momentum API (Python)

Momentum is a habit tracker. It sounds like the simplest app in the series.

It's the hardest backend so far.

The app has to work for days without a network. I tick "Meditate" on the train, rename a habit on my tablet, skip a run on my phone, and when everything comes back online, every device has to agree on what happened.

That's offline-first, two-way sync, and it touches everything:
→ the phone makes the ids, because the server isn't there to ask
→ a day is a local date, not a timestamp
→ deletes have to travel too
→ two devices can edit the same habit, and both edits should survive
→ retries must never apply a change twice

The API:
→ habits, check-ins, routines, goals, achievements
→ GET /sync/changes: everything since my last sync, deletions included
→ POST /sync/push: a queue of offline changes, merged field by field
→ dashboards and streaks computed once, on the server, for both apps

Under the hood: async FastAPI, PostgreSQL, Redis, and 345 tests, some of which generate hundreds of cases with Hypothesis instead of the few I would think of.

The real question for every post in this project: what happens when two devices disagree?

Next post: the bug both of my apps had before the backend existed. They saved check-ins on the wrong day.

🔗 Source code: link in the first comment.

Have you ever built offline sync? What broke first? 👇

#Python #FastAPI #OfflineFirst #DataSync #PostgreSQL #BackendDevelopment #MobileDevelopment #SystemDesign #LearningInPublic`,
});
