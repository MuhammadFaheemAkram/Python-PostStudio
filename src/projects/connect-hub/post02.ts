import { definePost } from '../../lib/factories';

// 2 — Sync → async: what the event loop buys, and the three things that block it.
export default definePost({
  title: 'One blocking call stalls everyone',
  highlightWord: 'stalls everyone',
  subtitle: 'Movie Explorer: a thread per request. ConnectHub: one event loop.',
  layout: 'code',
  quote: 'Async makes waiting cheap. Not work.',
  layoutData: {
    language: 'python',
    code: `answer = await asyncio.to_thread(
    client.head_object, Bucket=bucket, Key=key
)

async with _hashing_slots:  # asyncio.Semaphore
    return await asyncio.to_thread(hasher.hash, password)

settings: Mapped["UserSettings"] = relationship(
    back_populates="user", lazy="raise"
)`,
    highlightLines: [1, 5, 9],
    notes: [
      'boto3 and Pillow block: they run on a worker thread',
      'Argon2 is pure CPU: a thread, and a limit on how many at once',
      'No hidden SELECT on attribute access: async can’t run one',
    ],
  },
  linkedInCaption: `Project 02 • Post 2/9 — ConnectHub API (Python)

Movie Explorer was sync: plain def endpoints, each request on one of 40 worker threads.

ConnectHub is async: async def everywhere, SQLAlchemy's AsyncSession on asyncpg, and one event loop per process serving every request.

Why switch? Because a social backend spends most of its time waiting: on PostgreSQL, on Redis, on Firebase, on object storage, on thousands of open chat sockets. With async, waiting is nearly free. A request that awaits gives the loop to the next one, the same way a suspended coroutine frees its thread on Android.

The catch: there's only one loop. Anything that holds it without awaiting stalls every request in the process.

Three rules I follow, all in the code above:

1️⃣ Blocking libraries go to a thread.
boto3 (object storage) and Pillow (images) don't know about asyncio. Every call goes through asyncio.to_thread, so the loop keeps serving others.

2️⃣ CPU work needs a thread AND a limit.
Password hashing with Argon2 is pure CPU. Off the loop isn't enough: 100 logins at once would mean 100 hashes fighting over a handful of cores, and every other request waiting behind them. A Semaphore lets only a few hashes run at a time. The rest wait cheaply, as suspended coroutines.

3️⃣ No hidden queries.
In sync code, reading user.settings can quietly run a SELECT. Async code can't: there's no await in an attribute access, so SQLAlchemy raises MissingGreenlet. So relationships are lazy="raise", sessions use expire_on_commit=False, and the code loads what it needs, on purpose.

The Kotlin parallels: Dispatchers.IO for blocking calls, Semaphore.withPermit for limits, and "never block the main thread".

Next post: 100 follows that counted to 35.

Have you ever blocked an event loop (or a main thread) by accident? 👇

#Python #AsyncIO #FastAPI #SQLAlchemy #Concurrency #BackendDevelopment #Kotlin #Coroutines #LearningInPublic`,
});
