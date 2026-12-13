import { definePost } from '../../lib/factories';

// 5 — Full-text search: weights, stemming, typo tolerance, highlighted parts.
export default definePost({
  title: 'Search that ranks, not just finds',
  highlightWord: 'ranks',
  subtitle: 'The apps matched text. The API ranks it, notes included.',
  layout: 'versus',
  quote: 'Finding a match is easy. Putting the right one first is the feature.',
  layoutData: {
    left: {
      title: "ILIKE '%…%'",
      tag: 'the apps’ way',
      points: ['Topics only, no ranking', 'A typo finds nothing', '25.7 ms on 10,067 topics'],
    },
    right: {
      title: 'tsvector + GIN',
      tag: 'the API now',
      points: ['Title > objectives > description', '“corutines” → “coroutines”', '9.2 ms on 32,128 docs + notes'],
    },
    favor: 'right',
    verdict: 'Rank everything, take the page, then build highlights only for that page: ts_headline is the expensive step.',
  },
  linkedInCaption: `Project 04 • Post 5/9 — DevJourney API (Python)

Both apps had a Search screen. It matched text. It didn't rank anything.

The API uses PostgreSQL's full-text search instead, and I didn't need Elasticsearch for it.

How it works:
→ to_tsvector turns text into lexemes: lower-cased, stopwords dropped, stemmed. "Coroutines" and "coroutine" become the same word.
→ setweight gives the title weight A, objectives B, description C. A match in a title beats a match in a footnote.
→ a GIN index answers "which rows contain this word?" without reading them all.
→ websearch_to_tsquery reads what people really type: "quoted phrases", -exclusions, or. It never errors on odd input.
→ a typo with no results ("corutines") is corrected with trigrams and an edit distance, then searched again: "Showing results for coroutines".
→ topics, resources, challenges and your own notes come back as one grouped response. A window function (row_number() OVER (PARTITION BY kind)) ranks each group inside one query, with the group's total alongside.

I measured it on a generated catalog of 32,128 documents and 220,000 notes, after VACUUM ANALYZE:

🔎 a rare word across everything: 9.2 ms median
🔎 the most common title word, 9,755 matches: 42.8 ms
🔎 a typo, corrected and searched again: 9.1 ms
🔎 the apps' way, ILIKE on topics only, unranked: 25.7 ms

Three things I learned the hard way:

1️⃣ Highlighting is the expensive part. Rank everything, take the page, then run ts_headline only on that page.

2️⃣ Send highlights as parts, not offsets: [{text, highlighted}]. Kotlin counts UTF-16 units, Swift counts characters, Python counts code points. Offsets would point at different letters on each platform.

3️⃣ Measure after VACUUM. Right after a bulk load, the GIN index looked 19× slower than it really was: new rows were still waiting in its pending list.

And one that only showed up at scale: PostgreSQL allows 32,767 bind parameters per statement. A long IN list and a big multi-row insert hit it on the large test catalog, never in the normal tests. One array parameter (= ANY) and batched inserts fixed it, and a regression test keeps it fixed.

Next post: I partitioned a 50-million-row table, and it didn't get faster.

Do you reach for Elasticsearch, or start with your database's search? 👇

#Python #PostgreSQL #FullTextSearch #Search #BackendDevelopment #Performance #SQL #OpenSource #LearningInPublic`,
});
