import { definePost } from '../../lib/factories';

// 5 — The feed at scale: fan-out on read vs write, measured; data skew; the adaptive query.
export default definePost({
  title: 'The feed’s worst reader',
  highlightWord: 'worst reader',
  subtitle: '50,000 users, 2 million posts. The average looked fine. One group didn’t.',
  layout: 'stats',
  quote: 'Measure the worst users, not the average one.',
  layoutData: {
    stats: [
      { value: '8.3 s', label: 'a quiet reader, one global query', tone: 'bad' },
      { value: '10 ms', label: 'the same reader, per author', tone: 'good' },
    ],
    points: [
      'Quiet reader: follows a few accounts that rarely post.',
      'The global newest-first query walked nearly all 2M posts to find 21 of theirs.',
      'Now: under 150 follows, one short LATERAL query per followed account.',
      'Copying every post to every follower would store ~120 GB for 2 GB of data.',
      'The hybrid was built and tested, then left off: it cost more, read no faster.',
    ],
  },
  linkedInCaption: `Project 02 • Post 5/9 — ConnectHub API (Python)

The most famous social-backend question: how do you build the "following" feed?

→ Fan-out on read: when I open the app, merge the newest posts of everyone I follow.
→ Fan-out on write: when someone posts, copy it into every follower's timeline.
→ Hybrid: copy for normal accounts, pull celebrities at read time.

Every system design article says "it depends". So I measured. I seeded 50,000 users, about 5 million follows on a power-law graph (a few accounts with tens of thousands of followers) and 2 million posts over 90 days. Then I built all three.

The surprise was in fan-out on read, the simple one.

For almost everyone, the global query was fast: walk the newest-first index of all posts and keep the ones from people I follow. 2 to 8 ms.

Then I looked at the worst readers instead of the average. Someone who follows 4 quiet accounts gets almost nothing from that walk. The query reads nearly the whole 2-million-entry index to find 21 posts. p50 749 ms. Worst: 8.3 seconds.

The average hid it completely. A "quiet readers" bucket found it.

The fix wasn't an index. It was a different query shape: for each account I follow, its newest 21 posts (a LATERAL join, one short index scan per account), then merge. Same reader: 3 ms typical, 10 ms worst.

But that shape gets slow for people who follow thousands of busy accounts. So the code picks: under 150 followed accounts, per author; above, the global query. 150 is the measured crossover.

And fan-out on write? Push-to-everyone would have stored about 120 GB of timelines for a 2 GB dataset. The hybrid is fully built and tested, behind a setting. At this scale it costs a lot and reads no faster, so it's off.

Two lessons beyond feeds:
1️⃣ The planner picks the best plan for one query. Only your code can choose a different query.
2️⃣ Benchmarks lie unless you warm up, check every design returns the same answer, and run them twice. The second run here caught a prepared-statement plan that jumped from 18 ms to 150–290 ms.

Next post: a like and its push notification, never apart.

Fan-out on read or on write: which would you have picked? 👇

#Python #PostgreSQL #SystemDesign #Performance #Scalability #BackendDevelopment #Databases #FastAPI #LearningInPublic`,
});
