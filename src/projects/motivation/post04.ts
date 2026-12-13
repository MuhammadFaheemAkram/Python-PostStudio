import { definePost } from '../../lib/factories';

// 4 — The quality bar: what "done" meant for every backend.
export default definePost({
  title: 'The bar every backend cleared',
  highlightWord: 'every backend',
  subtitle: 'Not just “it returns 200”: phased, tested, measured, written up.',
  layout: 'stats',
  quote: 'Done means a stranger can clone it, run it, and trust it.',
  layoutData: {
    stats: [
      { value: '9', label: 'backends built' },
      { value: '2,977', label: 'tests' },
      { value: '18', label: 'apps on real APIs' },
    ],
    points: [
      'Built phase by phase, each reviewed before the next',
      'Tested against a real PostgreSQL, never SQLite',
      'Measured, not guessed: load tests and large seeds',
      'Packaged as Docker images',
      'A write-up per phase: what was built, why, what broke',
    ],
  },
  linkedInCaption: `Project 00 • Post 4/5 — Python Backends in Practice

"It returns 200" was never the bar.

Nine backends are already built. The tenth, CryptoTracker, is being planned. Every one of them was built the same way:

1️⃣ In phases. A phase is one slice: auth, a feed, a sync protocol, a worker. Each one was reviewed before the next began.

2️⃣ Tested. 2,977 tests across the nine, all against a real PostgreSQL database. No SQLite stand-in: constraints, locks and time zones behave like production, or the test means nothing.

3️⃣ Measured, not guessed. When a question was about speed or concurrency, I ran it: load tests, races fired on purpose, a feed measured on 50,000 users and 2 million posts.

4️⃣ Packaged. Every backend builds into a Docker image. Two of them are deployed on Render with PostgreSQL on Neon.

5️⃣ Connected. Each backend has both a real Android app and a real iOS app on it: 18 app integrations in total, every one moved off its fake API.

6️⃣ Written up. Every phase has a summary: what was built, why, what broke on the way, and what I'd do differently.

That's what the series draws from: real decisions, real bugs, and the tests that pinned them.

Next post: what this means for the mobile apps. Then Project 01.

🔗 All repos: link in the first comment.

What's your definition of "done" for a backend? 👇

#Python #FastAPI #PostgreSQL #Testing #SoftwareQuality #Docker #BackendDevelopment #OpenSource #LearningInPublic`,
});
