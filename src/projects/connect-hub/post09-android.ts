import { definePost } from '../../lib/factories';

// 9 (Android profile) — ConnectHub Android on the real API: socket in front, push behind.
export default definePost({
  audience: 'android',
  title: 'Socket in front, push behind',
  highlightWord: 'push behind',
  subtitle: 'Live chat while the app is open, FCM when it isn’t.',
  layout: 'versus',
  quote: 'A socket while you look. A push when you don’t.',
  layoutData: {
    left: {
      title: 'App open',
      tag: 'Socket.IO',
      points: ['Messages arrive live', 'The phone confirms each one', 'A banner unless that chat is open'],
    },
    right: {
      title: 'App closed',
      tag: 'FCM',
      points: ['Socket closed, no service', 'The server’s fallback push', 'Tap opens that conversation'],
    },
    verdict: 'Room is the outbox: a message shows the moment you tap Send, survives the app being killed, and is resent with the same id.',
  },
  linkedInCaption: `Project 02 • Post 9/9 — ConnectHub (Android + Python API)

The backend was ready. Time to move the Android app onto it.

ConnectHub Android used to run on a fake API: bundled data, a fake token, "paste an image URL" fields. Now every screen talks to the real one. Login, feeds, posts, profiles and search came first. Then photos, push, notifications, settings and live chat.

The decision that shaped the rest: the chat socket is open only while the app is in the foreground and you're logged in.

📱 App open
→ the official Socket.IO Java client, WebSocket only, with the access token in the handshake
→ messages arrive live; the app confirms each one it stores, so the server doesn't push
→ an in-app banner, except for the chat that's on screen

🌙 App closed
→ the socket disconnects; no foreground service draining the battery
→ the server's fallback sends a push through Firebase Cloud Messaging, on a "messages" channel, one notification per chat
→ tapping it opens that conversation

💬 Sending
→ Room is the outbox: the message is on screen at once as "Sending", survives the app being killed, and is resent with the same clientMessageId when the connection is back
→ the server answers a resend with the saved message, so there are never duplicates

📷 Photos
→ the system Photo Picker or the camera, no permissions needed
→ the photo is rotated upright and shrunk to 2048 px on the phone, then uploaded straight to storage with the form the API signed

🔔 Push tokens
→ registered under an installation id after login, on every start and on every new token; removed at logout

Then I ran both apps against each other: iOS on the simulator, Android on the emulator, same local API. iOS to Android, Android to iOS, typing, ✓✓, "Seen", and a real background push on Android that opened the right chat.

That check found two Android bugs:
→ Read receipts were never sent. Compose runs LifecycleStartEffect before LaunchedEffect, so "the chat is visible" fired while the conversation id was still empty. Now it receives the id itself.
→ Push registration failed with a 422. On Android 14+ with regional preferences, toLanguageTag() gives en-US-u-fw-mon-mu-celsius, and the server refused the -u- part. The app now sends language and region only.

That wraps Project 02. Next: Project 03, SpendWise.

🔗 The Android repo (branch feature/api-binding): link in the first comment.

Android devs: socket in the foreground only, or a foreground service? 👇

#AndroidDev #Kotlin #JetpackCompose #Firebase #SocketIO #Room #Python #FastAPI #LearningInPublic`,
});
