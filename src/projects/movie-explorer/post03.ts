import { definePost } from '../../lib/factories';

// 3 — API design from the client's side: the routes, and idempotent favorites.
export default definePost({
  title: 'Designed for the app, not the tables',
  highlightWord: 'for the app',
  subtitle: 'Every route answers a question one of the screens asks.',
  layout: 'endpoints',
  quote: 'A retried request should land where the first one did.',
  layoutData: {
    base: '/api/v1',
    authLabel: 'needs the admin key (X-API-Key)',
    endpoints: [
      { method: 'GET', path: '/movies', what: 'a page, best rated first; ?search= for title or genre' },
      { method: 'POST', path: '/movies', what: '201, or 409 for the same title and year', auth: true },
      { method: 'DELETE', path: '/movies/{movie_id}', what: '204; its favorite goes with it', auth: true },
      { method: 'PUT', path: '/favorites/{movie_id}', what: 'add: twice is still one favorite', highlighted: true },
      { method: 'DELETE', path: '/favorites/{movie_id}', what: 'remove: 204, even if it wasn’t one' },
    ],
  },
  linkedInCaption: `Project 01 • Post 3/8 — Movie Explorer API (Python)

The Movie Explorer app had a heart button. My first idea for the API: POST /favorites/{id}/toggle.

Then I thought about a phone on a train.

The user taps the heart. The request reaches the server, the server saves it, and the response gets lost in a tunnel. The app retries. A toggle sent twice undoes itself: the user tapped once and ended up with no favorite.

So favorites became two idempotent calls:
→ PUT /favorites/{id}: add it. Sent twice, it's still one favorite.
→ DELETE /favorites/{id}: remove it. Answers 204 even if it was already gone.

The app decides which one from what the user sees, and a retry can never flip it.

The other choices came from the app's side too:
→ /api/v1 in every path, so a v2 can ship without breaking app versions already installed
→ lists come back as { items, total, limit, offset }, not a bare array, so paging info travels with the data and new fields can be added later
→ search is a filter on the same list (?search=), not a second endpoint
→ the JSON is camelCase (posterUrl, releaseYear) while the Python stays snake_case: one Pydantic base class converts both ways, so the app's DTOs barely changed
→ every error has one shape, {"detail": ...}, so both apps parse it in one place
→ create, edit and delete need an admin key; reading and favorites don't

The lesson: design the API from the client's point of view. The tables are an implementation detail.

Next post: a test that failed on day one, and the line of SQLAlchemy that fixed it.

🔗 Source code: link in the first comment.

Mobile devs: what's the API design choice you wish your backend team had made? 👇

#Python #FastAPI #APIDesign #RESTAPI #BackendDevelopment #Idempotency #MobileDevelopment #LearningInPublic`,
});
