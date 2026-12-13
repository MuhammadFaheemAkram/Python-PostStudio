import { definePost } from '../../lib/factories';

// 8 — Socket.IO chat: order by sequence, exactly once, and a push when delivery isn't confirmed.
export default definePost({
  title: 'Sent is not delivered',
  highlightWord: 'not delivered',
  subtitle: 'A dead socket can still look online. Only the phone can confirm.',
  layout: 'fork',
  quote: 'Exactly once: retry until acked, make repeats harmless.',
  layoutData: {
    trigger: { title: 'Sara sends “Hi”', detail: 'with a clientMessageId the phone keeps through retries' },
    immediate: { title: 'Saved once as seq 57', detail: 'conversation row locked, then last_seq + 1; sent to Omar’s room' },
    question: 'does Omar’s phone confirm within 5 s?',
    outcomes: [
      { title: 'message:delivered', detail: 'Sara sees ✓✓, the push job finds nothing to do', tone: 'ok' },
      { title: 'No confirmation', detail: 'one FCM push, one notification per chat', tone: 'fail' },
    ],
    note: 'Offline already? The push job runs at once. 2,000 idle sockets: about 30 MB.',
  },
  linkedInCaption: `Project 02 • Post 8/9 — ConnectHub API (Python)

The last big piece: one-to-one chat, over Socket.IO.

Socket.IO sits on a WebSocket and adds what a chat needs: rooms (send to a person, not a connection), acks (an event with a reply), heartbeats, and reconnection with backoff. python-socketio runs inside the same process as FastAPI, and Redis connects the processes, so a message sent on one server reaches a phone connected to another.

Three rules made it work.

1️⃣ Order by a sequence, not a timestamp.
Phone clocks differ, and two messages can share a millisecond. Each conversation keeps last_seq. Sending locks the conversation row and takes last_seq + 1. Twenty messages sent at the same moment get 1 to 20, no gaps, no repeats. And then "what did I miss?" is just "everything after 57".

2️⃣ Exactly once = at least once + a key.
The phone creates a clientMessageId before sending and resends until it gets an ack. A unique constraint on (sender, clientMessageId) turns every resend into "here's the one I already saved". No duplicates, even if the server died between saving and replying.

3️⃣ Sent is not delivered.
A frame written to a socket can vanish: a tunnel, a lift, an app the OS froze. The socket can still look online for a while. So the phone confirms every message it stores (message:delivered), and every message also schedules a push job:
→ right away, if Omar isn't connected
→ after 5 seconds, if he is
The job does nothing if the confirmation arrived. Otherwise Omar gets one FCM push, collapsed to one notification per chat.

Read receipts are positions, not flags: one last_read_seq per person, which only moves forward. Unread is last_seq minus last_read_seq. A late receipt can never undo a newer one.

And the cost? Measured: 2,000 open sockets cost about 30 MB and nothing while idle. Sending is the cost: one message to 2,000 sockets kept one Python process busy for about 170 ms. Real chat sends to 2 to 4 devices, so you scale by adding processes behind Redis.

That's the Python side of ConnectHub. Next: the Android and iOS apps on the real API.

What's the trickiest real-time bug you've chased? 👇

#Python #WebSockets #SocketIO #RealTime #Redis #SystemDesign #BackendDevelopment #MobileDevelopment #LearningInPublic`,
});
