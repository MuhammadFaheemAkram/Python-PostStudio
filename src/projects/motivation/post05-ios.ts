import { definePost } from '../../lib/factories';

// 5 (iOS profile) — What the series means for the iOS apps.
export default definePost({
  audience: 'ios',
  title: 'Nine iOS apps, off the fake',
  highlightWord: 'off the fake',
  subtitle: 'Each backend ends with its iOS app moved onto it.',
  layout: 'timeline',
  quote: 'A fake API tests your screens. A real one tests your data layer.',
  layoutData: {
    entries: [
      { tag: '01', title: 'URLSession, no library', detail: 'a small APIClient, every error mapped to AppError', highlighted: true },
      { tag: '02', title: 'Live chat, by hand', detail: 'a small Socket.IO client on URLSessionWebSocketTask' },
      { tag: '03', title: 'A sign-in that survives', detail: 'tokens in the Keychain, one refresh at a time' },
      { tag: '05', title: 'Offline, for real', detail: 'a SwiftData outbox and a sync engine' },
      { tag: '06', title: 'Live seats', detail: 'my own SSE parser over URLSession.bytes' },
    ],
    note: 'Every integration lives on its own branch, so main still shows the app on its fake API.',
  },
  linkedInCaption: `Project 00 • Post 5/5 — Python Backends in Practice (iOS)

A backend is only half done until an app uses it.

So every project in this series ends with one post just for iOS developers: how the iOS app moved off its fake API and onto the real one.

Nine apps, nine real APIs. A preview of what that took:

📡 Movie Explorer
→ no networking library: a small APIClient on URLSession and Codable
→ every failure (no network, a 4xx, bad JSON) mapped to one AppError the screen can show

💬 ConnectHub
→ live chat over Socket.IO, with a small client I wrote on URLSessionWebSocketTask, because the Swift library hasn't been maintained for years

🔐 SpendWise
→ a real sign-in, with tokens in the Keychain
→ a single-flight refresh: every request that hits an expired token waits for the same one refresh

🔄 Momentum
→ offline first, for real: every change goes into a SwiftData outbox, and a sync engine pushes and pulls when the network is back

🎟️ Evently
→ live seat counts over Server-Sent Events, with my own small parser on URLSession.bytes

Each integration lives on its own branch. Main still shows the app on its fake API, so you can compare the two side by side.

Swift concurrency carried a lot of it: actors for shared state, async let for parallel loads, AsyncStream to tell every screen what changed.

Project 01, Movie Explorer, starts next.

🔗 The iOS repos: link in the first comment.

iOS devs: URLSession by hand, or a networking library? 👇

#iOSDev #Swift #SwiftUI #SwiftConcurrency #Python #FastAPI #CleanArchitecture #MobileDevelopment #LearningInPublic`,
});
