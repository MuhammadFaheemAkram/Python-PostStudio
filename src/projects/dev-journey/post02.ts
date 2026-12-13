import { definePost } from '../../lib/factories';

// 2 — The CMS: draft → review → publish, into immutable numbered releases.
export default definePost({
  title: 'Ship content like an app',
  highlightWord: 'like an app',
  subtitle: 'Draft, review, publish: a numbered release that never changes again.',
  layout: 'timeline',
  quote: 'Learners should only ever see what someone reviewed.',
  layoutData: {
    entries: [
      { tag: 'draft', title: 'Editors change a copy', detail: 'the live catalog is untouched; every save bumps a revision' },
      { tag: 'review', title: 'Pinned to one revision', detail: 'a later edit makes it stale; the approver isn’t the author' },
      { tag: 'publish', title: 'One transaction, one number', detail: 'release N never changes; readers see all of it or none', highlighted: true },
      { tag: 'retire', title: 'Retire, don’t delete', detail: 'a removed topic keeps every learner’s history' },
      { tag: 'audit', title: 'Every change on record', detail: 'before and after as JSONB, in the same transaction' },
    ],
    note: 'Same idea as an app release: what you reviewed is exactly what ships.',
  },
  linkedInCaption: `Project 04 • Post 2/9 — DevJourney API (Python)

As mobile developers we never edit a live app. We build, someone reviews, we ship a numbered version, and that version never changes.

DevJourney's content now works the same way.

1️⃣ Draft. Editors never touch the live catalog. They edit a draft copy, one row per roadmap, section, topic, resource or challenge. Every save bumps the draft's revision. A version check on each item stops two editors from overwriting each other.

2️⃣ Review. Submitting creates something like a pull request, pinned to the revision it was submitted at. If anyone edits the draft afterwards, approve and publish refuse with 409 REVIEW_STALE. And the approver can't be the person who submitted it: four eyes, enforced with a 403.

3️⃣ Publish. One transaction upserts the draft into the real tables and records release N. PostgreSQL shows every reader the last committed version of each row, so a learner sees the whole old catalog or the whole new one. Never half.

4️⃣ Retire, don't delete. A learner's progress points at topic ids. So a removed topic gets retired_in_release = N and stays in the table. Reads skip it, and every foreign key from someone's history stays valid.

5️⃣ Audit. Every change writes an append-only audit row, before and after as JSONB, in the same session as the change: both commit, or neither.

Two details I liked:
→ every CMS write takes the same advisory lock first, so there's one lock order and no deadlocks
→ the upsert only touches rows that really changed (WHERE … IS DISTINCT FROM), which the next post depends on

The catalog's original source is YAML in git, imported with a fingerprint: run the import twice and nothing happens.

Next post: how the apps get a new release without downloading everything again.

How do you ship content changes to your app today? 👇

#Python #FastAPI #PostgreSQL #BackendDevelopment #CMS #SystemDesign #SoftwareArchitecture #OpenSource #LearningInPublic`,
});
