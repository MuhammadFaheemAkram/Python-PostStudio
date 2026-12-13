import { definePost } from '../../lib/factories';

// 4 — Per-viewer data: liked by me, bookmarked by me, for a whole page at once.
export default definePost({
  title: 'A page in 4 queries, any size',
  highlightWord: '4 queries',
  subtitle: 'Every post carries “liked by me”. How many queries is that?',
  layout: 'versus',
  quote: 'The query count must not grow with the page.',
  layoutData: {
    left: {
      title: 'Per post',
      tag: '52 for 25 posts',
      points: ['Load the page', 'Then, for each post: liked by me?', 'Bookmarked? Who is mentioned?'],
    },
    right: {
      title: 'Per page',
      tag: '4 for any page',
      points: ['Who is asking (the current user)', 'The page, joined with its authors', 'Flags, mentions: one IN (…) each'],
    },
    favor: 'right',
    verdict: 'A test counts the SQL statements for a 3-post page and a 15-post page. They must be equal.',
  },
  linkedInCaption: `Project 02 • Post 4/9 — ConnectHub API (Python)

In Movie Explorer, a movie looked the same to everyone.

In ConnectHub, a post looks different to every viewer. The same post is "liked by me" for Sara and not for Omar. Bookmarked or not. The author followed or not.

That's per-viewer data, and the easy way to build it is a trap.

The easy way: load a page of posts, then for each post ask "did this viewer like it?", "did they bookmark it?", "who's mentioned?". It works. It's also a query per post, per question. Measured: 52 statements for a page of 25 posts.

The page-shaped way, 4 statements:
1️⃣ the current user (from the token)
2️⃣ the page of posts, joined with their authors
3️⃣ the viewer's likes and bookmarks for ALL those post ids at once: WHERE id IN (...)
4️⃣ every mention for the page, in one more IN (...) query
Then Python matches the answers up with a dictionary.

Measured: 4 statements for a page of 5 posts, and 4 for a page of 25.

How do I know it stays that way? SQLAlchemy can call a function before every statement it sends. A test loads a 3-post page and a 15-post page and asserts the same number of statements. If someone adds a per-row lookup later, the test fails. I checked it by breaking the code: fetching the flags per row made a 15-row list take 17 queries instead of 5, and the test caught it.

The Android version of the same idea: one Room query with WHERE postId IN (:ids), grouped into a map, instead of calling a DAO inside posts.map { }.

Next post: the feed, and its worst reader.

Do you have a test that counts your queries? 👇

#Python #SQLAlchemy #PostgreSQL #Performance #APIDesign #BackendDevelopment #Testing #FastAPI #LearningInPublic`,
});
