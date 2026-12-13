import { definePost } from '../../lib/factories';

// 5 — Stored vs derived: balances and budget "spent" calculated by SQL.
export default definePost({
  title: 'The number I stopped storing',
  highlightWord: 'stopped storing',
  subtitle: 'A balance is a question. Ask the database every time.',
  layout: 'versus',
  quote: 'Store the decisions. Derive the rest.',
  layoutData: {
    left: {
      title: 'Stored',
      tag: 'a column on the budget',
      points: ['Written once, read forever', 'Every edit path must update it', 'Nothing did: wrong from day one'],
    },
    right: {
      title: 'Derived',
      tag: 'SUM on every read',
      points: ['Opening + income − expenses', 'SUM + LEFT JOIN + GROUP BY', 'One query for every account'],
    },
    favor: 'right',
    verdict: 'Store a derived value only when a measurement says the query is too slow, and keep it correct in one place.',
  },
  linkedInCaption: `Project 03 • Post 5/8 — SpendWise API (Python)

The Android app stored how much of each budget was spent. One number, saved on the budget row.

The problem: that number depends on every transaction in that category and month. Add one, edit one, delete one, move one to another category, and the stored number has to change. Miss one path and it's wrong forever.

In the original app, nothing updated it.

So in the API I split every value into two kinds:

✍️ Stored: what the user decides. An account's opening balance. A budget's limit.
🧮 Derived: everything that can be calculated from other data. An account's balance. A budget's spent amount.

Derived values are never saved. They're calculated by SQL on every read:

→ SUM(amount) FILTER (WHERE type = 'INCOME'), and the same for expenses, in one pass
→ LEFT JOIN, not JOIN, so a brand-new account with no transactions still shows up
→ COALESCE(…, 0.00), because SUM over zero rows is NULL, not zero
→ GROUP BY account id: one row per account, one query for all of them

The same thinking applied to the dashboard and reports. Spending per category, income and expenses for six months: each is one GROUP BY, not one query per category or per month. Each query is a round trip, so 1 beats N even when every N is fast.

"Isn't that slow?" PostgreSQL sums thousands of rows in milliseconds with the right index. Store a derived value only when a measurement says the query is too slow, and then keep it correct in one place.

This changed the apps too: they no longer add anything up. They show what the server calculated.

Next post: the day November started too late.

What's a number your app stores that it should calculate? 👇

#Python #PostgreSQL #SQL #DataModeling #BackendDevelopment #SQLAlchemy #SoftwareArchitecture #MobileDevelopment #LearningInPublic`,
});
