import { definePost } from '../../lib/factories';

// 6 — Pushing offline changes: exactly once, merged field by field.
export default definePost({
  title: 'Mine, theirs, and the base',
  highlightWord: 'the base',
  subtitle: 'Offline edits, merged field by field and applied exactly once.',
  layout: 'truthTable',
  quote: 'Never let a phone’s clock decide who wins.',
  layoutData: {
    columns: ['field', 'this phone', 'server, since base', 'result'],
    rows: [
      { cells: ['title', 'Walk → Run', 'unchanged', 'Run'] },
      { cells: ['colour', 'unchanged', 'blue → green', 'green'] },
      { cells: ['check-in', 'skipped', 'done', 'done wins'] },
      { cells: ['goal count', '8 → 10', '8 → 9', '11'], highlighted: true },
      { cells: ['anything', 'edited', 'habit deleted', 'delete wins'] },
    ],
    note: 'Every mutation has its own UUID. The server claims it in the same transaction as its effect, so a retry replays the stored answer.',
  },
  linkedInCaption: `Project 05 • Post 6/9 — Momentum API (Python)

The phone records every offline edit as a mutation in a local queue, then sends the queue to POST /sync/push, oldest first. A sync is always push, then pull.

Two questions decide whether that's safe.

1️⃣ What if the answer gets lost?

Tunnels and timeouts happen, so the phone must resend. Every mutation carries a UUID, and the server claims it with INSERT … ON CONFLICT DO NOTHING RETURNING:
→ claimed: apply the change and store the answer in the same row
→ already there: return the stored answer and apply nothing

The claim, the change and the answer commit together, so "applied but not recorded" can't happen. That matters most for counters: "+2 books" applied twice counts 4.

And savepoints keep one bad change from sinking a batch of 200: a rejected mutation rolls back only itself.

2️⃣ What if two devices changed the same thing?

Each mutation sends only the fields the phone changed, with their old values: the base. Then, per field:
→ only the phone changed it → the phone's value
→ only the server's copy changed → the server's value, no conflict
→ both → a rule per type

The rules:
→ a check-in: done beats skipped. A done is a fact; a skip only means "not today"
→ a counter: add the increments. 8 → 10 here and 8 → 9 there gives 11
→ a delete wins over an edit

The phone renames, the tablet recolours, and both survive. It's the same three-way merge git does with lines.

Why base values and not a version number? Two offline edits on one phone (Walk → Run → Sprint) would carry the same base version, and the second would conflict with the first.

What decides the order is when the server receives each change, never the phone's clock. A phone set to 2030 would win everything.

To test it, a convergence harness simulates two phones with lost answers and random histories, and checks that every copy ends identical. My first version caught only 1 of 5 planted bugs: the phones rarely touched the same row. With one day instead of two and 150 examples, it caught all 5. Collisions are where sync bugs live.

Next post: two ETags, two very different jobs.

How does your app resolve conflicting edits? 👇

#Python #DataSync #OfflineFirst #Idempotency #DistributedSystems #PostgreSQL #BackendDevelopment #SystemDesign #LearningInPublic`,
});
