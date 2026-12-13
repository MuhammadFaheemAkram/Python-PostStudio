import { definePost } from '../../lib/factories';

// 4 — The learning graph: prerequisites as a DAG, cycles refused, a recursive CTE.
export default definePost({
  title: 'Coroutines before Flow',
  highlightWord: 'before Flow',
  subtitle: 'Prerequisites make the catalog a graph, and a graph can loop.',
  layout: 'code',
  quote: 'Check the same rule in more than one place, with more than one implementation.',
  layoutData: {
    language: 'sql',
    filename: 'app/services/catalog_import.py',
    code: `WITH RECURSIVE walk(start_id, topic_id) AS (
    SELECT topic_id, prerequisite_id
    FROM topic_prerequisites
  UNION ALL
    SELECT walk.start_id, edge.prerequisite_id
    FROM walk
    JOIN topic_prerequisites AS edge
      ON edge.topic_id = walk.topic_id
) CYCLE topic_id SET is_cycle USING path
SELECT start_id, path::text
FROM walk WHERE is_cycle LIMIT 1`,
    highlightLines: [1, 9],
    notes: [
      'Start from every edge, then follow each prerequisite’s own edges.',
      'PostgreSQL 14+ stops a walk at a repeat and returns the loop.',
    ],
  },
  linkedInCaption: `Project 04 • Post 4/9 — DevJourney API (Python)

Some topics need others first. Coroutines before Flow. SQL before indexes.

That turns the catalog into a graph, and a graph can have a cycle: A needs B, B needs C, C needs A. One bad edit, and three topics are locked forever for every learner.

So the rule "no cycles" is checked in three places:

1️⃣ The content check (in CI, and when the YAML is imported): Kahn's algorithm in Python. Take every topic with no waiting prerequisites, remove it, repeat. If something is left at the end, there's a cycle, and the error shows the loop.

2️⃣ The CMS, on every save: the same check, so an editor gets an instant 422 with the loop instead of finding out at publish time.

3️⃣ The publish itself: the recursive CTE in the image asks the database the same question about the edges it actually holds. A second opinion from an independent implementation.

Android developers already know this algorithm: Gradle orders modules exactly like this, and a dependency cycle is a build error.

What the graph gives each learner:
→ every topic is DONE, READY or LOCKED, with "locked by" naming the direct prerequisites still missing
→ that state is computed per request and never stored, so there's nothing to update when a release or a completion changes it
→ locks are advice, not refusals: an offline write must never bounce, and people learn things elsewhere too
→ GET /me/next ranks what to learn next, with a list of reasons the app can show
→ finished topics come back for review after 1, 3, 7 and 21 days

The graph rules are tested with Hypothesis: it generates random valid graphs, and for 6 topics the result is checked against all 720 possible orders.

Next post: search, and why ILIKE wasn't enough.

Where else have you met a dependency graph outside of a build tool? 👇

#Python #PostgreSQL #SQL #Algorithms #BackendDevelopment #GraphTheory #Testing #OpenSource #LearningInPublic`,
});
