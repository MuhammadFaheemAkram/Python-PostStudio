import { definePost } from '../../lib/factories';

// 1 — The opener: content written by editors, progress owned by each learner.
export default definePost({
  title: 'Content with a release cycle',
  highlightWord: 'release cycle',
  subtitle: 'Editors change the roadmaps. Progress must survive every edit.',
  layout: 'projectHero',
  quote: 'When content changes under your users, ship it like an app release.',
  layoutData: {
    description:
      'Roadmaps, topics and challenges written in a CMS and read by every learner, with progress, goals and notes attached to them.',
    editionsLabel: 'one API, two apps',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Python API', stack: 'FastAPI · PostgreSQL', current: true },
    ],
    features: [
      'Draft → review → numbered releases',
      'Apps download only what changed',
      'A prerequisite graph per learner',
      'Ranked, typo-tolerant search',
    ],
    stack: ['FastAPI (async)', 'PostgreSQL', 'Redis + arq', 'OpenTelemetry'],
  },
  linkedInCaption: `🚀 Project 04 — DevJourney API (Python)

DevJourney is a learning app: roadmaps, topics, resources and challenges, with your progress, bookmarks, notes and goals on top.

On Android and iOS it ran on a demo catalog bundled in the app. Now it has a real backend, and that backend has a problem none of the earlier projects had.

So far, every row belonged to one user (an expense, a favorite) or was written by other users (a post). DevJourney has a third kind: editorial content. A small team of editors writes it, every learner reads it, and everyone's progress points at it.

Editors fix typos, add topics, split sections, retire old ones. A learner must never see a half-edited roadmap, and their progress must survive every edit.

What the API does:
→ a CMS: draft → review → publish, into numbered, immutable releases
→ apps download the catalog once, then only what changed
→ a prerequisite graph: Coroutines before Flow, SQL before indexes
→ ranked, typo-tolerant search across topics, resources, challenges and your notes
→ goals, streaks and analytics from an append-only learning log
→ reminders, a "download my data" ZIP, and account deletion

Under the hood: async FastAPI, SQLAlchemy 2, PostgreSQL, Redis and arq, OpenTelemetry, Docker Compose, and 325 tests.

Over the next posts: how a release works, a 547-byte update, a graph in SQL, search, a partitioning result I didn't expect, a fuzzer, and one trace through the whole stack. Then the Android and iOS apps on the real API.

🔗 Source code: link in the first comment.

Have you ever had to ship content separately from your app? 👇

#Python #FastAPI #PostgreSQL #BackendDevelopment #SystemDesign #CMS #MobileDevelopment #OpenSource #LearningInPublic`,
});
