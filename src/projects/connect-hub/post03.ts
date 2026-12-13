import { definePost } from '../../lib/factories';

// 3 — Lost updates and lock order: counters that two requests change at once.
export default definePost({
  title: '100 follows, 35 counted',
  highlightWord: '35 counted',
  subtitle: 'Two requests read 41, both write 42. Measured, on purpose.',
  layout: 'stats',
  quote: 'Let the database do the arithmetic, and take locks in one order.',
  layoutData: {
    stats: [
      { value: '35', label: 'read in Python, +1, write back', tone: 'bad' },
      { value: '100', label: 'SET count = count + 1, rows locked', tone: 'good' },
    ],
    points: [
      'Read-modify-write in Python loses updates when two follows overlap.',
      'The fix: the database adds 1 under the row lock, from the latest value.',
      'Sara follows Omar while Omar follows Sara: each locks one, waits for the other.',
      'So both people are locked first, in one order (by id). No deadlock.',
      'FOR NO KEY UPDATE, not FOR UPDATE: strong enough, and no extra waiting.',
    ],
  },
  linkedInCaption: `Project 02 • Post 3/9 — ConnectHub API (Python)

100 people follow the same account at the same moment. The follower count ends at 35.

That's a lost update, and it's the first bug every social backend meets.

Following someone changes two counters: my following_count and your followers_count. The naive version reads the number into Python, adds 1, and writes it back:

Request A reads 41. Request B reads 41.
Request A writes 42. Request B writes 42.
Two follows, one counted.

I measured it on purpose: with that code and no lock, 100 parallel follows ended at followers_count = 35.

Two fixes, and each one alone is enough:
→ let PostgreSQL do the arithmetic: SET followers_count = followers_count + 1. It adds to the latest committed value, under the row lock.
→ lock the row before reading it, so the read and the write can't interleave.

Then the second bug, hiding behind the first. Sara follows Omar while Omar follows Sara:
→ Sara's request locks Sara, then waits for Omar
→ Omar's request locks Omar, then waits for Sara
Each waits for the other. PostgreSQL notices after a second, kills one transaction, and that user gets a 500.

The rule: every transaction that locks several rows locks them in the same global order. Here, both people are locked by id before anything changes. One request simply waits for the other.

And the lock is FOR NO KEY UPDATE, not FOR UPDATE. Inserting a follow checks the foreign keys, which takes a light lock on both users. FOR UPDATE would conflict with it, so every follow of a popular person would also wait on unrelated follows.

One habit I took from this: after writing a race test, break the code it protects and watch the test fail. My first parallel sign-up test passed with the protection removed, because the requests never actually overlapped.

Kotlin parallel: count = count + 1 from two coroutines, vs AtomicInteger, or two Mutexes always taken in the same order.

Next post: a page of posts in 4 queries, whatever its size.

Have you ever seen a counter that was "almost right"? 👇

#Python #PostgreSQL #Concurrency #Databases #BackendDevelopment #SystemDesign #FastAPI #Testing #LearningInPublic`,
});
