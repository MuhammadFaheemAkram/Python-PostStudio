import { definePost } from '../../lib/factories';

// 5 — The change feed and the commit-order gap.
export default definePost({
  title: 'The change my phone never saw',
  highlightWord: 'never saw',
  subtitle: 'Numbers are handed out in one order. Rows become visible in another.',
  layout: 'sequence',
  quote: 'A cursor is only safe if nothing can appear behind it.',
  layoutData: {
    actors: ['Write A', 'Write B', 'Phone'],
    steps: [
      { from: 'Write A', to: 'Write A', label: 'takes version 41', detail: 'slow, not committed yet' },
      { from: 'Write B', to: 'Write B', label: 'takes 42, commits' },
      { from: 'Write B', to: 'Phone', label: 'pull: 42 arrives', detail: 'the phone remembers 42', tone: 'ok' },
      { from: 'Write A', to: 'Write A', label: 'commits 41' },
      { from: 'Write A', to: 'Phone', label: 'pull since 42: nothing', detail: '41 never arrives', tone: 'fail' },
    ],
    note: 'The fix: one counter row per user, locked until commit. The next write waits, so versions appear in commit order.',
  },
  linkedInCaption: `Project 05 • Post 5/9 — Momentum API (Python)

Sync starts with a simple promise: "give me everything that changed since my last sync".

Every synced row carries a version, one growing number per user across all tables. A phone remembers one value:
→ GET /sync/changes?since=0: everything, for a new device
→ GET /sync/changes?since=549: only what changed after 549

Deletes have to travel too. If a deleted row simply disappears, a phone that was offline can't tell "deleted" from "unchanged" and shows it forever. So a delete sets deleted_at, a tombstone, and bumps the version like any other change.

Then I found the bug that hides in most hand-made sync, and in every "updated_at > last_sync" API: the commit-order gap.

A sequence hands out numbers when a transaction asks for one. Rows become visible when it commits.
→ write A takes 41 and is slow
→ write B takes 42 and commits
→ the phone pulls, sees 42, remembers 42
→ write A commits 41
→ the phone asks for "since 42". Version 41 never arrives

I reproduced it with two real transactions before fixing anything.

🔧 The fix: one counter row per user, updated with INSERT … ON CONFLICT DO UPDATE … RETURNING. The update locks that row until the transaction ends, so the next writer of the same user waits and gets its number only after the first one committed. Versions now appear in commit order. The test shows the second writer still waiting 0.3 s later.

The cost: one user's writes take turns, for milliseconds. Different users never wait.

Two more details:
→ the feed reads 9 queries (the counter plus 8 tables) in one REPEATABLE READ snapshot, so they can't disagree
→ a SQLAlchemy before_flush hook stamps the version on every really changed row, so no service can forget it

Next post: when two devices change the same habit offline.

Does your API have an "updated since" endpoint? Is it safe from this? 👇

#Python #PostgreSQL #DataSync #OfflineFirst #Concurrency #SQLAlchemy #BackendDevelopment #SystemDesign #LearningInPublic`,
});
