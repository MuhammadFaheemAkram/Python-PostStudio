import { definePost } from '../../lib/factories';

// 1 — The announcement: the Android and iOS series are done; the backend is next.
export default definePost({
  title: 'Mobile done. Backend next.',
  highlightWord: 'Backend next.',
  subtitle: 'The Android and iOS series are done. The next path: Python.',
  layout: 'projectHero',
  quote: 'Finishing one series is the best reason to start the next one.',
  layoutData: {
    description:
      'Every app in my mobile series talked to a fake API. Now I’m writing the real ones, in Python, and moving the apps onto them.',
    editionsLabel: 'the learning path',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Python', stack: 'FastAPI · PostgreSQL', current: true },
    ],
    features: [
      'Backends for my own apps',
      'The Android and iOS apps on them',
      'One new idea per post',
      'Code in every repo',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
  },
  linkedInCaption: `🚀 Project 00 — Python Backends in Practice

The Android and iOS series are done. Starting today: a new learning path. Python, on the backend.

Over the past months I built the same set of apps on Android and iOS and shared what I learned, one concept at a time. Thank you to everyone who read, commented and pushed back. It made every app better.

But all of those apps had one thing in common: a fake backend. Hard-coded JSON, a delay to feel like a network, data that only ever lived on the phone.

So the next question was obvious: what does the real one look like, and can I build it?

This series is my answer. I'm writing the backends for my own apps in Python, then moving the Android and iOS apps onto them.

What to expect:
→ one project at a time, in the same order as the app series
→ a few posts on the Python side, one new idea each
→ then one post on how the mobile app moved onto the real API
→ no idea explained twice
→ code in every repo, linked in the first comment

I'm a mobile developer learning the backend in public, so expect the honest version: the ideas that clicked because I already knew them from Android and iOS, and the bugs I only found because I didn't.

Before Project 01, four short posts: why a mobile developer should learn the backend, the map of the projects, the bar every backend had to clear, and what all this means for the apps.

🔗 The Android and iOS series: link in the first comment.

Mobile developers: have you ever built the backend your app talks to? 👇

#Python #FastAPI #BackendDevelopment #MobileDevelopment #AndroidDev #iOSDev #CareerGrowth #OpenSource #LearningInPublic`,
});
