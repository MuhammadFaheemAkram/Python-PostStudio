import { definePost } from '../../lib/factories';

// 6 — Months in the user's time zone: date_trunc on UTC was a silent bug.
export default definePost({
  title: 'When does November start?',
  highlightWord: 'November',
  subtitle: 'At local midnight, which is a different moment for every user.',
  layout: 'pitfall',
  quote: 'Store moments in UTC. Draw the lines where the user lives.',
  layoutData: {
    trap: {
      title: "date_trunc('month', occurred_at)",
      body: 'Budgets cut months in the connection’s time zone: UTC. Fine in London, wrong in Karachi.',
    },
    consequence: {
      title: 'A December purchase in November',
      body: 'Bought at 01:00 on Dec 1 in Karachi, it was still Nov 30 in UTC, so it counted towards November’s budget.',
    },
    fix: {
      title: 'timezone(users.time_zone, occurred_at)',
      body: 'Turn the moment into local wall-clock time first, then cut the month. The zone is an IANA name stored on the user.',
    },
    note: 'November starts at 19:00Z on Oct 31 in Karachi, and at 04:00Z on Nov 1 in New York.',
  },
  linkedInCaption: `Project 03 • Post 6/8 — SpendWise API (Python)

A budget is per month. So when does a month start?

At midnight. But whose midnight?

Every transaction is stored as one exact moment in UTC. That part was right from the start. The bug was in where I drew the lines.

My first budget query grouped by date_trunc('month', occurred_at). That cuts months in the connection's time zone, which is UTC. For a user in London, close enough. For a user in Karachi, five hours off.

A purchase at 01:00 on December 1 in Karachi was still November 30 in UTC. So it counted towards November's budget.

I found it in the next phase, when the reports needed months too. Now tests prove budgets, reports and the trend in the user's zone.

The fix:
→ store the user's time zone on the user, as an IANA name like Asia/Karachi. The phone sends its zone id.
→ turn each moment into local wall-clock time first: timezone(users.time_zone, occurred_at)
→ then cut the month: November starts at 2026-10-31 19:00Z in Karachi and at 2026-11-01 04:00Z in New York

Three details that came with it:

1️⃣ Names, not offsets. "+05:00" knows nothing about daylight saving. America/New_York is UTC-4 in summer and UTC-5 in winter.

2️⃣ On the user, not on the request. The background job that creates recurring transactions has no request, and it still needs to know what "today" means for each user.

3️⃣ GROUP BY only returns months that have rows. A chart needs every month, so the report fills the gaps with zeros.

The same trick later handled budgets that start on the 25th: shift back by (start day − 1) days, then take the month.

Next post: a background job that's safe to run twice.

Where has a time zone bitten you? 👇

#Python #PostgreSQL #TimeZones #SQL #BackendDevelopment #DateTime #SoftwareEngineering #MobileDevelopment #LearningInPublic`,
});
