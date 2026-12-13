import { definePost } from '../../lib/factories';

// 6 — Partitioning measured at 50M rows: maintenance wins, per-user speed doesn't.
export default definePost({
  title: 'Partitioned, and not faster',
  highlightWord: 'not faster',
  subtitle: 'I split a 50-million-row table by month. What it bought wasn’t speed.',
  layout: 'stats',
  quote: 'Partitions are a maintenance tool first. Measure before you call them a speed-up.',
  layoutData: {
    stats: [
      { value: '±0', label: 'a learner’s streak: ~6 ms either way' },
      { value: '15×', label: 'faster VACUUM, one month at a time', tone: 'good' },
      { value: '500×', label: 'smaller: BRIN 624 kB, B-tree 331 MB' },
    ],
    points: [
      'One table per month behind one name; queries skip the months they can’t touch',
      'Per-learner queries ride the (user_id, local_date) index either way',
      'A range over everyone reads only its months: 7 days 304 → 188 ms with BRIN',
      'The trap: one learner’s delete batch went from 6 to 175 ms (2M rows)',
      'The fix, repeating user_id outside the subquery: 49.5 ms at 50M rows',
    ],
  },
  linkedInCaption: `Project 04 • Post 6/9 — DevJourney API (Python)

The learning log is append-only. Every completion, review and challenge becomes a row, forever. So I asked the obvious question: what happens at 50 million rows?

I generated 730 days of activity for 200,000 learners (about 68,500 events a day) and loaded it twice: once into a plain table, once into a table partitioned by month.

Partitioning in PostgreSQL: one real table per month, behind one table name. Reads and writes use the parent; PostgreSQL routes each row and skips the months a query can't touch.

What I expected: faster queries. What I measured:

📉 one learner's whole-history streak: about 6 ms on both. The (user_id, local_date) index does the work either way.
📈 a range over everyone, last 7 days: 304 → 188 ms with a BRIN index on the date. A plain B-tree on the date was still fastest (142 ms), but BRIN is 624 kB instead of 331 MB.
📈 VACUUM after 10,000 deletes: 375 ms → 24 ms, one month instead of the whole table.

So partitions bought maintenance, not per-user speed: VACUUM and index work per month, old months that stop changing, and a month that can be detached in one statement instead of a 50-million-row DELETE.

And they cost something:
→ the primary key must include the partition key, so it became (id, local_date), +432 MB
→ the first VACUUM ANALYZE took 37 s instead of 11 s
→ a query without the date visits every month's index
→ someone has to create next month's table: a nightly job, three months ahead, plus a default partition that should stay empty

The trap: deleting one learner's events (account deletion, in batches) got about 29× slower at 2 million rows, 6 → 175 ms per batch. The plan had become a hash join over every month. Repeating user_id = :user_id on the outer query brought it to 49.5 ms at 50 million rows, faster than the plain table.

The lesson I'll keep: after partitioning, re-measure the write paths, not just the reads.

Next post: I let a fuzzer attack the API.

Have you partitioned a table in production? What did it really buy you? 👇

#PostgreSQL #Python #Database #Performance #DataEngineering #BackendDevelopment #SQL #OpenSource #LearningInPublic`,
});
