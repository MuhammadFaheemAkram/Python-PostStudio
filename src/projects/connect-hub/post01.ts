import { definePost } from '../../lib/factories';

// 1 — The opener: a social backend, and what makes it harder than Movie Explorer.
export default definePost({
  title: 'ConnectHub, a social network for real',
  highlightWord: 'for real',
  subtitle: 'Feeds, likes, push, photos and live chat, on one async Python backend.',
  layout: 'projectHero',
  quote: 'One user is a database. A million users looking at each other is a system.',
  layoutData: {
    description:
      'Follows, a following feed, likes, comments, mentions, notifications, photo uploads and one-to-one chat. Every row is read by other people.',
    editionsLabel: 'one API, two apps',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Python API', stack: 'FastAPI · PostgreSQL', current: true },
    ],
    features: [
      'A feed measured on 2M posts',
      'Push with Firebase (FCM)',
      'Photos straight to storage',
      'Live chat over Socket.IO',
    ],
    stack: ['FastAPI (async)', 'PostgreSQL', 'Redis + arq', 'Socket.IO'],
  },
  linkedInCaption: `🚀 Project 02 — ConnectHub API (Python)

Movie Explorer had one kind of data: movies, and my own favorites.

ConnectHub is a social app. Almost every row is written by one person and read by many others, often at the same moment. That changes everything.

The API:
→ sign-up, profiles, follow and unfollow, block
→ a following feed, likes, comments, bookmarks, @mentions and #hashtags
→ an Activity tab and push notifications through Firebase Cloud Messaging
→ photo uploads that go straight from the phone to object storage
→ one-to-one chat over Socket.IO, with typing, ✓✓ and "Seen"
→ reports, moderation and per-account rate limits

Under the hood: async FastAPI, SQLAlchemy 2.0 with asyncpg, PostgreSQL, Redis with arq for background jobs, python-socketio, firebase-admin, Pillow and boto3. 287 tests.

And this time I measured things. The feed was tested on 50,000 users, about 5 million follows and 2 million posts, because a feed that's fast for 10 users tells you nothing.

The next posts, one idea each:
→ why this backend is async, and what can still block it
→ 100 follows that counted to 35
→ a page of posts in 4 queries, whatever its size
→ the feed's worst reader
→ a like and its push notification, never apart
→ trusting nothing a phone uploads
→ chat: sent is not delivered

Then the Android and iOS apps on the real API.

🔗 Source code: link in the first comment.

What's the hardest part of a social app, in your experience? 👇

#Python #FastAPI #BackendDevelopment #PostgreSQL #Redis #SystemDesign #MobileDevelopment #OpenSource #LearningInPublic`,
});
