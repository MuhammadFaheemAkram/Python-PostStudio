import { definePost } from '../../lib/factories';

// 1 — The opener: the series, and the app's fake API replaced by a real one.
export default definePost({
  title: 'Movie Explorer gets a real backend',
  highlightWord: 'real backend',
  subtitle: 'The app ran on a fake API. Now it runs on one I wrote.',
  layout: 'projectHero',
  quote: 'A fake API is a spec. The backend is where you find out if it was a good one.',
  layoutData: {
    description:
      'Browse, search, details and favorites, served by FastAPI from PostgreSQL. No more hard-coded movies.',
    editionsLabel: 'one API, two apps',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Python API', stack: 'FastAPI · PostgreSQL', current: true },
    ],
    features: [
      'Paged list and search',
      'Favorites on the server',
      'Writes behind an admin key',
      'Deployed: Render + Neon, Docker',
    ],
    stack: ['FastAPI', 'SQLAlchemy 2', 'PostgreSQL', 'Alembic'],
  },
  linkedInCaption: `🚀 Project 01 — Movie Explorer API (Python)

The introduction is done. Time for the first backend.

It starts where the app series started: Movie Explorer. The app had a fake API: hard-coded JSON, a delay to feel like a network, favorites in a local database. Now it has a real one.

The API:
→ a paged movie list, best rated first
→ search by title or genre
→ favorites stored on the server, not on the phone
→ create, edit and delete, behind an admin key
→ deployed on Render, with PostgreSQL on Neon, shipped as a Docker image

Under the hood: FastAPI, SQLAlchemy 2.0, PostgreSQL, Alembic migrations, Pydantic v2 and 35 tests against a real PostgreSQL database.

Over the next posts: the layers I already knew under new names, an API designed for the screens, a delete bug, a deadlock, a security hole I shipped, and the Docker image. Then the Android and iOS apps on the real API.

Next post: the backend ideas I already knew, under different names.

🔗 Source code: link in the first comment.

Mobile developers: have you ever built the backend your app talks to? 👇

#Python #FastAPI #BackendDevelopment #PostgreSQL #MobileDevelopment #AndroidDev #iOSDev #OpenSource #LearningInPublic`,
});
