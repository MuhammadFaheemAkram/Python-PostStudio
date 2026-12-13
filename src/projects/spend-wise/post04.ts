import { definePost } from '../../lib/factories';

// 4 — Refresh tokens: rotation, reuse detection, a login "family".
export default definePost({
  title: 'A token that works only once',
  highlightWord: 'only once',
  subtitle: 'Refresh tokens rotate. A reused one logs out the whole login.',
  layout: 'sequence',
  quote: 'If a secret can be replayed, assume someone will.',
  layoutData: {
    actors: ['Phone', 'API', 'Thief'],
    steps: [
      { from: 'Phone', to: 'API', label: 'POST /auth/refresh (token A)' },
      { from: 'API', to: 'Phone', label: 'new tokens (B)', detail: 'A is revoked', tone: 'ok' },
      { from: 'Thief', to: 'API', label: 'POST /auth/refresh (stolen A)' },
      { from: 'API', to: 'API', label: 'A was already used', detail: 'a replay: revoke the whole login' },
      { from: 'API', to: 'Thief', label: '401', tone: 'fail' },
      { from: 'API', to: 'Phone', label: 'token B: 401 too', tone: 'fail' },
    ],
    note: 'Stored as a SHA-256 hash: 384 random bits can’t be guessed, so a fast hash is enough.',
  },
  linkedInCaption: `Project 03 • Post 4/8 — SpendWise API (Python)

A 60-minute access token is safe-ish. A user who has to log in every hour is not happy.

The standard answer is a second token: the refresh token. Here's how SpendWise's works, and why it's built to self-destruct.

Two tokens, two jobs:
→ access token: a JWT, 60 minutes, sent on every request, never stored on the server
→ refresh token: a random string, 30 days, sent only to /auth/refresh and /auth/logout, stored on the server as a hash

🔄 Rotation
Every refresh returns a new refresh token and revokes the old one. A refresh token works exactly once.

🚨 Reuse detection
So if a revoked token comes back, something is wrong: either it was stolen, or a client has a bug. Either way the server revokes the whole family: every token descended from that login. The thief's copy dies, and the real phone has to sign in again.

👪 Families
A family is one login on one device. Logging out on the phone doesn't log you out on the tablet.

🔒 Two refreshes at once
The token row is locked (SELECT … FOR UPDATE) during a refresh, so two simultaneous refreshes can't both succeed.

🧂 Why SHA-256, not Argon2?
A refresh token has 384 random bits. Nobody can guess it, so a fast hash is fine, and it allows an indexed lookup on every refresh. Passwords are guessable, so they need a slow hash.

The honest limit: logout can't kill an access token. A JWT is valid until it expires. That's exactly why it only lives 60 minutes.

This design has a sharp edge for mobile apps: three requests that fail at the same moment must not refresh three times, or the server calls it theft. The Android and iOS posts at the end of this project show how each app handles it.

Next post: the number I stopped storing.

Do your apps rotate refresh tokens? 👇

#Python #FastAPI #Security #OAuth2 #JWT #Authentication #BackendDevelopment #MobileDevelopment #LearningInPublic`,
});
