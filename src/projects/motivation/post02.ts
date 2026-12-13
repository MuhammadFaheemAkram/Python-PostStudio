import { definePost } from '../../lib/factories';

// 2 — Why a mobile developer learns the backend: the fake API vs the real one.
export default definePost({
  title: 'The other half of every app',
  highlightWord: 'other half',
  subtitle: 'A fake API always agrees with the app. A real one has opinions.',
  layout: 'versus',
  quote: 'If you only build the client, you only see half the bugs.',
  layoutData: {
    left: {
      title: 'The fake API',
      tag: 'what my apps had',
      points: ['JSON files and a fake delay', 'One user, always signed in', 'Nothing changes unless I do'],
    },
    right: {
      title: 'The real one',
      tag: 'what I build now',
      points: ['Rules enforced in one place', 'Many users, at the same moment', 'Retries, races, expired sessions'],
    },
    favor: 'right',
    verdict: 'The right side is where the hard bugs live: the ones the app only sees as a spinner or a 500.',
  },
  linkedInCaption: `Project 00 • Post 2/5 — Python Backends in Practice

Why would a mobile developer spend months on the backend?

Because for years I only saw one side of every bug.

When a feed showed the same post twice, when a booking said "confirmed" and then disappeared, when a session expired in the middle of a request, the app saw a spinner or a 500. The real story was on the server, and I couldn't read it.

My fake APIs made it worse. A fake API always agrees with the app:
→ it returns the JSON I wrote
→ it has one user, who is always signed in
→ nothing changes unless I change it

A real backend has opinions:
→ the rules live in one place, and every app has to respect them
→ many users act at the same moment, on the same rows
→ requests get retried, arrive late, or arrive twice
→ secrets, deploys and databases are part of the design

Three reasons this matters to me:

1️⃣ Better mobile work. Once you've written the endpoint, you design the screen around what it can promise: pagination, idempotent retries, error shapes.

2️⃣ Better conversations. "The API should do X" means more when you know what X costs on the server.

3️⃣ The next step. Python is also the road to the AI engineering work I want to do after this. The backend comes first.

Next post: the projects, and the one idea each one owns.

What did learning the "other side" teach you? 👇

#Python #BackendDevelopment #MobileDevelopment #SoftwareEngineering #FullStack #AndroidDev #iOSDev #CareerGrowth #LearningInPublic`,
});
