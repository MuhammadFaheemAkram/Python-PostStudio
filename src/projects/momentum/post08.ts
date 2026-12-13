import { definePost } from '../../lib/factories';

// 8 — The sync load test: correctness under load, and the keep-alive race.
export default definePost({
  title: '90 devices, 90 converged',
  highlightWord: '90 converged',
  subtitle: 'A load test that checks the answer, not just the speed.',
  layout: 'stats',
  quote: 'Fast and wrong is still wrong.',
  layoutData: {
    stats: [
      { value: '90/90', label: 'devices converged', tone: 'good' },
      { value: '3,216', label: 'conflicts merged' },
      { value: '8', label: 'drops in 200, before the fix', tone: 'bad' },
    ],
    points: [
      '30 accounts × 3 devices, editing the same 3 habits for 60 s',
      'At the end, every copy must equal a fresh download',
      'Uvicorn closes idle connections after 5 s; a reused one got no answer',
      'With --timeout-keep-alive 75: 0 of 200, and no drops since',
    ],
  },
  linkedInCaption: `Project 05 • Post 8/9 — Momentum API (Python)

Most load tests ask "how fast?". For a sync API, the first question is "is it still right?".

The setup, on the full stack in Docker:
→ 30 accounts × 3 simulated devices, 90 in total
→ all 3 devices of an account edit the same 3 habits, so conflicts actually happen
→ 60 seconds of pushes and pulls
→ at the end, every device's copy must equal a fresh download

The final run:
→ 20,847 requests, 24,861 mutations
→ 3,216 conflicts resolved by the merge rules
→ 345 requests a second, push p95 476 ms
→ 90 of 90 devices converged

That last line is the commit-order fix and the field merge from the previous posts, under real concurrency, across 2 processes.

🐛 And the bug it found: 1 or 2 pushes per run lost their connection, and the server logged nothing.

Uvicorn closes idle keep-alive connections after 5 seconds by default. A client that reuses one at that exact moment gets no answer at all. I reproduced it with a small script: 8 of 200 requests failed at about 5 seconds idle. With --timeout-keep-alive 75: 0 of 200, and the next load test had no drops.

Phones are exactly this kind of client: OkHttp keeps idle connections for 5 minutes. The rule: the server's idle timeout must be longer than every client's and every load balancer's.

📊 Prometheus showed where the time went.
→ on the first run, the server measured push p95 at 469 ms while the client saw 1,803 ms. Two thirds of the latency was outside the API: Docker's port forwarding on my Mac, and the client
→ histograms, not averages, so p95 can be added up across processes
→ labels by route template, never the real path or a user id
→ with 2 processes, a scrape reaches one at random: 87 of 100 requests visible, until the multiprocess mode showed all 100

Next post: the Android app, offline first.

What's the strangest bug a load test found for you? 👇

#Python #LoadTesting #Prometheus #Observability #FastAPI #Uvicorn #DataSync #BackendDevelopment #LearningInPublic`,
});
