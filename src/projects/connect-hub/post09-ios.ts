import { definePost } from '../../lib/factories';

// 9 (iOS profile) — ConnectHub iOS on the real API: a hand-written Socket.IO client.
export default definePost({
  audience: 'ios',
  title: 'A Socket.IO client in one enum',
  highlightWord: 'one enum',
  subtitle: 'The Swift library was unmaintained, so I wrote the part I needed.',
  layout: 'code',
  quote: 'Read the protocol before you add the library.',
  layoutData: {
    language: 'swift',
    filename: 'SocketIOPacket.swift',
    code: `// "42["message:new",{…}]"     an event
// "4217["message:send",{…}]"  an event that wants answer 17
// "4317[{"ok":true}]"         answer 17
enum SocketIOPacket: Equatable, Sendable {
    case open(pingInterval: Int, pingTimeout: Int)
    case ping
    case pong
    case event(name: String, payload: Data?, ackId: Int?)
    case ack(id: Int, payload: Data?)
    case connectError(Data?)
}`,
    highlightLines: [6, 8, 9],
    notes: [
      'The server pings; no ping in time = a dead socket: reconnect',
      'Events both ways, on one URLSessionWebSocketTask',
      'Acks with a timeout; no answer = send over REST instead',
    ],
  },
  linkedInCaption: `Project 02 • Post 9/9 — ConnectHub (iOS + Python API)

The backend was ready. Time to move the iOS app onto it.

ConnectHub iOS used to run on bundled JSON, a fake token and "paste an image URL" fields. Now every screen talks to the real API: login with the token in the Keychain, feeds, posts, profiles, search, photos, notifications, settings and live chat.

The chat raised a question: which Socket.IO client?

The Swift Socket.IO library hasn't been maintained for years, and it brings an old WebSocket library with it. Android uses the maintained Java client. On iOS, I read the protocol instead.

The part a chat needs is small. Every frame is text on one WebSocket, with a leading digit or two:
→ "42[...]" is an event
→ "4217[...]" is an event asking for answer number 17
→ "4317[...]" is that answer
→ "2" is the server's ping, "3" my pong

So the client is one enum for the frames, plus a small class on Apple's own URLSessionWebSocketTask:
→ connect with the access token
→ events both ways, and acks with a timeout (no answer = fall back to a REST send)
→ a heartbeat watchdog: no ping for too long means the connection is dead, even if iOS hasn't noticed
→ reconnect after 1, 2, 4 seconds, up to 10, with some randomness so a server restart isn't hit by every phone at once

Every frame type is unit-tested (178 tests in the app).

The rest of the move:
💬 SwiftData holds conversations and messages, with the message status as the outbox: "Sending…" survives the app closing and is resent with the same clientMessageId
📷 photos are prepared with ImageIO before upload: rotated upright, at most 2048 px, JPEG, GPS removed. A 4000×3000 camera photo with a rotation tag became 1536×2048, upright, without GPS
🔔 an in-app banner for a message from another chat, as a local notification

To be honest about push: remote push on iOS isn't on yet. It needs a paid Apple developer account for the APNs key, and the Firebase package (a 1 GB+ clone) is still to be added. The code compiles its Firebase parts only when the package is there. Push was tested end to end on Android.

Then I ran both apps against each other, iOS on the simulator and Android on the emulator: messages both ways, "typing…", ✓✓ and "Seen" all live.

The live check also found a bug that broke both apps: the push registration failed with a 422. My simulator's locale was en-US-u-rg-pkzzzz (US English, region Pakistan), and the server refused the -u- part. The app now sends language and region only: en-PK.

That wraps Project 02. Next: Project 03, SpendWise.

🔗 The iOS repo (branch feature/api-binding): link in the first comment.

iOS devs: would you write a protocol client yourself, or always take the library? 👇

#iOSDev #Swift #SwiftUI #SwiftData #WebSockets #SocketIO #Python #FastAPI #LearningInPublic`,
});
