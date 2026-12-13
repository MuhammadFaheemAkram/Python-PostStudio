import { definePost } from '../../lib/factories';

// 5 — Sync FastAPI's thread pool vs SQLAlchemy's connection pool: a load-test deadlock.
export default definePost({
  title: '200 requests, 24 answers',
  highlightWord: '24 answers',
  subtitle: 'A load test found a deadlock no unit test could: two pools, sized apart.',
  layout: 'stats',
  quote: 'Size the connection pool to the threads that will ask for it.',
  layoutData: {
    stats: [
      { value: '24/200', label: 'succeeded before', tone: 'bad' },
      { value: '200/200', label: 'after, in under a second', tone: 'good' },
    ],
    points: [
      'FastAPI runs each plain def endpoint on one of 40 worker threads.',
      'SQLAlchemy’s default pool holds 5 + 10 = 15 connections.',
      '25 threads waited for a connection. Handing one back needed a free thread, and none was free.',
      'The rule now: pool_size + max_overflow ≥ worker threads. 20 + 20 = 40.',
    ],
  },
  linkedInCaption: `Project 01 • Post 5/8 — Movie Explorer API (Python)

Every test passed. Every endpoint worked in Swagger.

Then I sent 200 requests at once, and only 24 came back.

The API was frozen, not slow. Nothing in the logs, until the timeouts started.

What was happening:

→ My endpoints are plain def functions (sync, not async). FastAPI runs those on a thread pool: 40 worker threads.
→ Each request needs a database connection. SQLAlchemy's default pool has 5 connections, plus 10 "overflow": 15 in total.
→ So 40 threads start, 15 get a connection, 25 wait.
→ A connection goes back to the pool when the request's session is closed. That cleanup also runs on a worker thread.
→ All 40 threads are busy, most of them waiting for a connection that only a free thread could give back.

A deadlock, until the pool's timeout gives up on the waiting requests.

The fix was one line of configuration and a rule I won't forget:
pool_size + max_overflow ≥ the number of worker threads.

The pool is now 20 + 20 = 40, both values in settings, and 200 out of 200 requests succeed in under a second. I also set pool_timeout to 10 seconds, so if the sizes ever drift apart again it fails fast instead of hanging.

On a phone, two pools that don't know about each other rarely matter. On a server, every request competes for the same few resources at the same moment.

The lesson: unit tests prove each request works. Only a load test proves they work together.

Next post: the day I deployed it, and anyone on the internet could add movies.

🔗 Source code: link in the first comment.

Have you ever found a bug that only appeared under load? 👇

#Python #FastAPI #SQLAlchemy #PostgreSQL #Performance #LoadTesting #Concurrency #BackendDevelopment #LearningInPublic`,
});
