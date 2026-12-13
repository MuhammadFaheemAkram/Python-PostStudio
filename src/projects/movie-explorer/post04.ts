import { definePost } from '../../lib/factories';

// 4 — The ORM cascade the database already had, and the test that caught it.
export default definePost({
  title: 'Two cascades, one forgotten',
  highlightWord: 'one forgotten',
  subtitle: 'PostgreSQL knew to delete the favorite. SQLAlchemy didn’t.',
  layout: 'pitfall',
  quote: 'Your ORM has its own idea of a delete. Tell it what you told the database.',
  layoutData: {
    trap: {
      title: 'ON DELETE CASCADE, and nothing else',
      body: 'The foreign key from favorites to movies cascaded. The relationship in Python said nothing about deletes.',
    },
    consequence: {
      title: 'Deleting a favorited movie failed',
      body: 'Before deleting the movie, SQLAlchemy set favorites.movie_id to NULL, and the NOT NULL column refused.',
    },
    fix: {
      title: 'cascade="all, delete-orphan"',
      body: 'The favorite belongs to its movie, so it goes with it. passive_deletes=True leaves the work to PostgreSQL.',
    },
    note: 'Caught on the first run by test_deleting_movie_also_removes_its_favorite.',
  },
  linkedInCaption: `Project 01 • Post 4/8 — Movie Explorer API (Python)

I wrote the test because it felt obvious: delete a movie that is someone's favorite, and the favorite should go too.

It failed on the first run.

🔴 The trap
In PostgreSQL, the favorites table pointed at movies with ON DELETE CASCADE. Delete the movie, the database deletes the favorite. Done, I thought.

But the delete didn't go straight to the database. It went through SQLAlchemy, and the Movie → Favorite relationship in my Python model said nothing about deletes.

🟠 The consequence
So SQLAlchemy did its default: before deleting the movie, it "unlinked" the favorite by setting favorites.movie_id = NULL. The column is NOT NULL, so PostgreSQL refused, and the whole delete failed.

🟢 The fix
→ cascade="all, delete-orphan": a favorite belongs to its movie, so deleting the movie deletes it
→ passive_deletes=True: if the favorite isn't loaded, don't load it just to delete it; ON DELETE CASCADE already does that
→ the test stays, so this can't come back quietly

How the tests run (familiar if you write Android tests):
→ a separate test database, never the real one, emptied after every test
→ FastAPI's dependency_overrides swaps the real session for the test one, like replacing a Hilt module in a test
→ TestClient calls the app in memory: no server, no network

35 tests now, and the ones that touch data run against a real PostgreSQL test database. I don't mock the database: a mock would have passed this test.

The lesson: an ORM is a second set of rules on top of the database. When they disagree, the database refuses, but only if a test asks.

Next post: 200 requests at once, and why only 24 of them made it.

🔗 Source code: link in the first comment.

Do your tests hit a real database, or a mock? 👇

#Python #SQLAlchemy #PostgreSQL #FastAPI #Testing #pytest #BackendDevelopment #LessonsLearned #LearningInPublic`,
});
