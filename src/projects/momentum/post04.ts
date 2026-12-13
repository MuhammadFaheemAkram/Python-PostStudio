import { definePost } from '../../lib/factories';

// 4 — Fractional indexing: a move changes one row, so offline reorders merge.
export default definePost({
  title: 'Move one item, change one row',
  highlightWord: 'one row',
  subtitle: 'Fractional indexing, so two offline devices can reorder the same list.',
  layout: 'versus',
  quote: 'If a move touches one row, two moves can’t collide.',
  layoutData: {
    left: {
      title: 'Positions',
      tag: 'sortOrder 0, 1, 2, 3',
      points: ['A move rewrites every item in between', 'Two offline moves touch the same rows', 'One of the moves is partly lost'],
    },
    right: {
      title: 'Ranks',
      tag: 'fractional indexing',
      points: ['A new rank between two neighbours', 'One move, one changed row', 'Same result in Python, Kotlin, Swift'],
    },
    favor: 'right',
    verdict: 'Three languages compute ranks offline, so one shared test vector keeps them identical, character for character.',
  },
  linkedInCaption: `Project 05 • Post 4/9 — Momentum API (Python)

A routine is an ordered list: "Bed, Water, Stretch". Easy, until two offline devices reorder it.

With integer positions (sortOrder 0, 1, 2, 3), moving one item rewrites every item in between. Two devices moving different items rewrite overlapping rows, and one move is partly lost.

The fix is fractional indexing.

Every item gets a rank: a string that sorts between its neighbours, like 1.5 between 1 and 2.

Bed = "V", Water = "l", Stretch = "t"
Move Stretch to the top: a rank before "V" → "G"
One row changed. Nothing else moves.

The details that made it work:
→ digits are base 62 (0-9, A-Z, a-z), already in ASCII order
→ when two neighbours leave no room ("V" and "W"), go one level deeper: "VV"
→ ties can happen (two offline phones picked the same rank), so order by (rank, id) and every device agrees

Two bugs worth sharing:

1️⃣ Python's round() rounds halves to even: round(2.5) is 2. Kotlin and Swift round up. The phones compute ranks offline, so all three must match exactly. The answer was an integer formula, (low + high + 1) // 2, and a shared test vector that the Android and iOS tests run too.

2️⃣ PostgreSQL compared the ranks with dictionary rules ("a" before "Z", case ignored at first). Ranks need byte order, so the column uses the "C" collation. When I removed it, six tests failed.

And because each move is one row, two devices moving different items just merge. That matters two posts from now.

Next post: the sync bug that hides in every "updated since" API.

How do you store order in a list your users can drag around? 👇

#Python #PostgreSQL #Algorithms #OfflineFirst #DataSync #Kotlin #Swift #BackendDevelopment #LearningInPublic`,
});
