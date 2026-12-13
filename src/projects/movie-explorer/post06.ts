import { definePost } from '../../lib/factories';

// 6 — Fail closed: the deploy where a missing setting left writes open.
export default definePost({
  title: 'The setting I forgot to set',
  highlightWord: 'forgot',
  subtitle: 'My first deploy: the key was set, and writes were still open.',
  layout: 'truthTable',
  quote: 'If a setting is missing, the safe answer is “no”, not “yes”.',
  layoutData: {
    columns: ['ADMIN_API_KEY', 'ENVIRONMENT', 'version 1', 'today'],
    rows: [
      { cells: ['set', 'production', 'protected', 'protected'] },
      { cells: ['set', 'not set', 'open to anyone', 'protected'], highlighted: true },
      { cells: ['missing', 'not set', 'open to anyone', 'won’t start'] },
    ],
    note: 'Version 1 checked the key only in “production”. Render ran without ENVIRONMENT, so the server thought it was my laptop.',
  },
  linkedInCaption: `Project 01 • Post 6/8 — Movie Explorer API (Python)

I deployed my first API. Render for the app, Neon for PostgreSQL, the admin key set on Render.

Then I found out the key wasn't being checked at all. A POST without it still created a movie.

Anyone on the internet could add, edit or delete movies.

How it happened:
→ Creating, editing and deleting movies need an X-API-Key header.
→ To make local work easy, version 1 only demanded the key when ENVIRONMENT=production was set. On my Mac, writes were open.
→ On Render I set DEBUG=false and the key, but never ENVIRONMENT.
→ So the server decided it was a development machine, and skipped the check.

The key was there the whole time. The code just never asked for it.

The fix was to remove the exception, not to add the missing variable:
→ no "development mode" for security at all; ENVIRONMENT is gone
→ no key, or one shorter than 32 characters: the app refuses to start, on the server and on my Mac
→ a crash at deploy time is loud and safe (Render keeps the old version running); an open API is quiet
→ a test locks it in: DEBUG=false alone must not skip the check

Two smaller things the same work taught me:
→ secrets live in environment variables, never in the repo (Render's dashboard in production, a git-ignored .env locally)
→ the key is compared with secrets.compare_digest, not ==, so the time a wrong guess takes doesn't reveal how much of it was right

The lesson: a safety check that depends on remembering an extra setting will eventually be skipped. Fail closed.

Next post: shipping the API as a Docker image, and what "the image is the machine" means.

🔗 Source code: link in the first comment.

What's a config mistake that taught you something? 👇

#Python #FastAPI #Security #AppSec #Deployment #DevOps #BackendDevelopment #LessonsLearned #LearningInPublic`,
});
