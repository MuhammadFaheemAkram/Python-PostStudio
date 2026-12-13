import { definePost } from '../../lib/factories';

// 3 — Auth errors: 401 vs 403 vs 404, the same message and the same time.
export default definePost({
  title: 'Not yours looks like not there',
  highlightWord: 'not there',
  subtitle: 'Sign-in errors that help the user and tell an attacker nothing.',
  layout: 'truthTable',
  quote: 'An error message is an answer. Make sure you know who’s asking.',
  layoutData: {
    columns: ['The request', 'What it means', 'Answer'],
    rows: [
      { cells: ['No token, or it expired', 'who are you?', '401'] },
      { cells: ['Unknown email', 'same text, same time', '401'] },
      { cells: ['Wrong password', 'same text, same time', '401'] },
      { cells: ['Disabled account', 'known, not allowed', '403'] },
      { cells: ['Another user’s category', 'a 403 would confirm it', '404'], highlighted: true },
    ],
    note: 'For an unknown email the server still runs one password check, so the response time can’t reveal which emails exist.',
  },
  linkedInCaption: `Project 03 • Post 3/8 — SpendWise API (Python)

SpendWise has users now. That turned every error message into a security decision.

The rule I ended up with:

401: I don't know who you are. No token, a bad or expired one, a wrong password.
403: I know who you are, and you're not allowed. A disabled account.
404: Not found, or not yours.

That last one matters most. If I ask for another user's category and get a 403, the server just confirmed the category exists. So "not yours" answers exactly like "not there".

The same idea at the login screen:
→ an unknown email and a wrong password get the same message: "Incorrect email or password."
→ and the same time. Hashing a password takes about 50 ms on purpose, so an unknown email that answered instantly would give the game away. The server runs one password check anyway.

The rest of sign-in:

🔐 Passwords: Argon2id, slow and salted on purpose, capped at 128 characters so a huge "password" can't burn the CPU.
🎫 Access tokens: JWT, 60 minutes. The payload is readable by anyone; the signature makes it tamper-proof. Always pass algorithms=[...] when decoding, or a forged "alg: none" token could slip through.
📝 Login takes form data, because that's the OAuth2 standard Swagger's Authorize button speaks. Form data isn't encryption; HTTPS is what protects the password.
👤 Every table has a user_id, and repositories have no "get by id" without one, so forgetting the owner filter is hard.

One more leak I found later: FastAPI's default 422 echoes the submitted values. A failed register sent the password straight back. The error format now never includes input.

Next post: a refresh token that can only be used once.

Do your APIs answer 403 or 404 for "not yours"? 👇

#Python #FastAPI #Security #Authentication #JWT #BackendDevelopment #AppSec #MobileDevelopment #LearningInPublic`,
});
