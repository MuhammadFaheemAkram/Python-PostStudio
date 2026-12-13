import { definePost } from '../../lib/factories';

// 1 — The opener: a finance app's fake data replaced by a server that owns the maths.
export default definePost({
  title: 'SpendWise gets a backend that adds up',
  highlightWord: 'adds up',
  subtitle: 'Money, sign-in and reports: the server owns the maths now.',
  layout: 'projectHero',
  quote: 'If two devices can disagree about your balance, neither of them owns it.',
  layoutData: {
    description:
      'Accounts, categories, transactions, budgets and recurring rules, per user. Every total is calculated by PostgreSQL.',
    editionsLabel: 'one API, two apps',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Python API', stack: 'FastAPI · PostgreSQL', current: true },
    ],
    features: [
      'Sign-in with rotating tokens',
      'Money as Decimal, never float',
      'Balances and reports from SQL',
      'Recurring rent, created by a job',
    ],
    stack: ['FastAPI (sync)', 'SQLAlchemy 2', 'PostgreSQL', 'Argon2id + JWT'],
  },
  linkedInCaption: `🚀 Project 03 — SpendWise API (Python)

SpendWise is a personal finance app: accounts, categories, transactions, budgets, recurring payments, a dashboard and monthly reports.

On Android and iOS it did all of that on the phone. Balances were added up locally. A budget's "spent" amount was stored once and never updated again. The recurring-payment worker on Android had an empty doWork().

So this backend takes the maths away from the phone.

The API:
→ register, log in, stay logged in: Argon2id passwords, JWT access tokens, refresh tokens that rotate
→ every row belongs to one user, and another user's id answers 404
→ money as Decimal, sent as "3700.00", never as a float
→ balances, budgets and reports calculated by SQL on every read
→ months that start at midnight in the user's own time zone
→ recurring transactions created by a background job, safe to run twice
→ a CSV export that streams, and can't smuggle a formula into Excel

One deliberate choice: this one is sync on purpose. Plain def endpoints, so every new idea here is about data and security, not concurrency.

Built phase by phase, 221 tests against a real PostgreSQL, and set up for Render + Neon like Movie Explorer, with the job running inside the API.

Over the next posts: money, sign-in errors, a refresh token that can only be used once, the number I stopped storing, the day November started too late, and a job that's safe to run twice. Then the Android and iOS apps on the real API.

🔗 Source code: link in the first comment.

What's the first thing you'd move from the phone to the server in a finance app? 👇

#Python #FastAPI #PostgreSQL #BackendDevelopment #Fintech #Authentication #MobileDevelopment #OpenSource #LearningInPublic`,
});
