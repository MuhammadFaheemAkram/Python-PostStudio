import { definePost } from '../../lib/factories';

// 5 (Android profile) — What the series means for the Android apps.
export default definePost({
  audience: 'android',
  title: 'Nine Android apps, off the fake',
  highlightWord: 'off the fake',
  subtitle: 'Each backend ends with its Android app moved onto it.',
  layout: 'timeline',
  quote: 'A fake API tests your screens. A real one tests your data layer.',
  layoutData: {
    entries: [
      { tag: '01', title: 'Retrofit replaces the fake', detail: 'kotlinx.serialization, one safeApiCall for every failure', highlighted: true },
      { tag: '02', title: 'Push and live chat', detail: 'FCM, and the Socket.IO client for chat' },
      { tag: '03', title: 'A sign-in that survives', detail: 'tokens encrypted with the Keystore, silent refresh' },
      { tag: '05', title: 'Offline, for real', detail: 'a Room outbox and two-way sync' },
      { tag: '06', title: 'Live seats', detail: 'OkHttp SSE wrapped in a callbackFlow' },
    ],
    note: 'Every integration lives on its own branch, so main still shows the app on its fake API.',
  },
  linkedInCaption: `Project 00 • Post 5/5 — Python Backends in Practice (Android)

A backend is only half done until an app uses it.

So every project in this series ends with one post just for Android developers: how the Android app moved off its fake API and onto the real one.

Nine apps, nine real APIs. A preview of what that took:

📡 Movie Explorer
→ Retrofit and kotlinx.serialization replace the fake service
→ one safeApiCall turns every failure (no network, a 4xx, bad JSON) into a message the screen can show

💬 ConnectHub
→ Firebase Cloud Messaging for push
→ the official Socket.IO client for live chat

🔐 SpendWise
→ a real sign-in, with tokens encrypted by the Android Keystore
→ a silent refresh, so an expired session never surprises the user

🔄 Momentum
→ offline first, for real: every change goes into a Room outbox, and a sync engine pushes and pulls when the network is back

🎟️ Evently
→ live seat counts over Server-Sent Events, OkHttp's EventSource wrapped in a callbackFlow, open only while the screen is visible

Each integration lives on its own branch. Main still shows the app on its fake API, so you can compare the two side by side.

The architecture held up well. Most of the change stayed in the data layer, which is what clean architecture promised all along.

Project 01, Movie Explorer, starts next.

🔗 The Android repos: link in the first comment.

Android devs: what was the hardest part of moving your app from a mock to a real API? 👇

#AndroidDev #Kotlin #JetpackCompose #Retrofit #Python #FastAPI #CleanArchitecture #MobileDevelopment #LearningInPublic`,
});
