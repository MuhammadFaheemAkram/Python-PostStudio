import { definePost } from '../../lib/factories';

// 6 — The outbox: the action and its activity in one transaction; a worker does the rest.
export default definePost({
  title: 'A like and its push, never apart',
  highlightWord: 'never apart',
  subtitle: 'The request saves the like and a note. A worker sends the push.',
  layout: 'pipeline',
  quote: 'Save the intent with the change. Deliver it later.',
  layoutData: {
    steps: [
      { label: 'PUT /posts/{id}/like', layer: 'route', detail: 'the request Omar’s app sends' },
      { label: 'like + activity row', layer: 'one tx', detail: 'saved together, or not at all' },
      { label: 'process_activity', layer: 'worker', detail: 'joins Sara’s open group: “Omar and 12 others”' },
      { label: 'push_notifications', layer: 'worker', detail: 'one push per minute per group, dropped after 10 min' },
      { label: 'FCM → Sara’s phones', layer: 'push', detail: 'a dead token is deleted, a busy one retried' },
    ],
    note: 'A queue message makes it fast. A sweeper finds rows left behind, so a lost message only delays it.',
  },
  linkedInCaption: `Project 02 • Post 6/9 — ConnectHub API (Python)

Omar likes Sara's post. Sara should get a push. What could go wrong?

The tempting version: save the like, then call Firebase, inside the request.
→ Firebase is slow: Omar's like waits for it.
→ Firebase is down: the like is saved, the push is lost.
→ The push is sent, then the database write fails: Sara is told about a like that doesn't exist.

The fix is the outbox pattern.

1️⃣ The request saves the like AND an "activity" row in the same transaction. Both or neither. It doesn't talk to Firebase at all.

2️⃣ After the commit, it puts a small job on a queue: Redis with arq, a background worker library built for asyncio.

3️⃣ The worker turns the activity into a notification. Not a new row every time: Sara has one open group per post, so ten likes become "Omar and 9 others liked your post", with each person counted once.

4️⃣ A second job sends the push through Firebase Cloud Messaging, with rules for fewer, better pushes:
→ at most one push per group per minute; the delayed one carries the final count
→ a push older than 10 minutes is dropped: a late "liked your post" is noise
→ a dead token (the app was uninstalled) is deleted; a busy FCM is retried after 5, 10, 20 seconds

And what if the queue message is lost, or the worker restarts mid-job? A sweeper runs every few seconds and finds activities and pushes still pending. A lost message only delays the push. Each job also checks the row's state first, so a duplicate message does nothing.

The same shape works for anything a request must cause but shouldn't wait for: emails, webhooks, search indexing.

Next post: trusting nothing a phone uploads.

How do you send notifications from your backend today? 👇

#Python #SystemDesign #Redis #Firebase #PushNotifications #BackendDevelopment #Microservices #FastAPI #LearningInPublic`,
});
