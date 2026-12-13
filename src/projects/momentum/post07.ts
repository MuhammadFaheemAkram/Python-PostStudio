import { definePost } from '../../lib/factories';

// 7 — Two kinds of ETag: 304 for reads, 412 for writes.
export default definePost({
  title: 'Two ETags, two jobs',
  highlightWord: 'two jobs',
  subtitle: 'One saves a download. The other saves an edit.',
  layout: 'versus',
  quote: 'Cache reads with a hash. Guard writes with a version.',
  layoutData: {
    left: {
      title: 'If-None-Match',
      tag: 'read caching',
      points: ['A weak tag: a hash of the body', 'Unchanged → 304, no body', 'Fits numbers that change overnight'],
    },
    right: {
      title: 'If-Match',
      tag: 'safe writes',
      points: ['A strong tag: the row’s version', 'Changed since you read it → 412', 'Closes the lost update'],
    },
    verdict: 'A weak tag can never satisfy If-Match, so a weak or malformed one fails safely.',
  },
  linkedInCaption: `Project 05 • Post 7/9 — Momentum API (Python)

Early on, one test documented a bug on purpose: the lost update.

→ the phone loads "Walk" (version 1) and renames it to "Run": version 2
→ the tablet also loaded version 1. It changes the colour and sends its whole copy, title still "Walk"
→ the rename is gone, and nobody gets an error

A row lock doesn't help. It stops two requests from writing at the same instant; it can't know that a request was based on old data.

The HTTP answer is an ETag. But Momentum uses two of them, for two different jobs.

✍️ If-Match: safe writes
→ the tag is strong: the row's version, ETag: "12"
→ the client sends If-Match with the version it edited
→ if the row moved on, the server answers 412 Precondition Failed, with the current version
→ the check runs under the row lock, so nothing changes between the check and the write

📥 If-None-Match: cheap reads
→ the tag is weak: a hash of the response body
→ unchanged → 304 Not Modified, an empty answer
→ why a hash and not a version? The read models include derived numbers. A streak can change at midnight with no write at all

By the rules (RFC 9110), If-Match uses strong comparison, so a weak tag can never satisfy it. A weak or malformed If-Match fails safely.

OkHttp's cache and URLSession send If-None-Match on their own. If-Match is something the app sends on purpose.

In both apps, every read model is stored as a local copy plus its ETag. On Android, 4 syncs queued while offline made 24 refresh requests after reconnecting: all 24 were 304s.

Next post: 90 devices, 60 seconds, and a bug the server never logged.

Do your APIs use ETags, or always send the full body? 👇

#Python #FastAPI #HTTP #RESTAPI #Caching #Concurrency #BackendDevelopment #MobileDevelopment #LearningInPublic`,
});
