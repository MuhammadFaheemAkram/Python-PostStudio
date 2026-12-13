import { definePost } from '../../lib/factories';

// 3 — Streak rules, written once, in SQL, checked by Hypothesis.
export default definePost({
  title: 'A streak that survives a rest day',
  highlightWord: 'survives a rest day',
  subtitle: 'One set of streak rules, on the server, for both apps.',
  layout: 'weekStrip',
  quote: 'Compute a number once, then show it everywhere.',
  layoutData: {
    dayLabels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    resultLabel: 'streak',
    rows: [
      {
        label: 'Meditate',
        detail: 'daily · today open',
        days: ['done', 'done', 'skipped', 'done', 'done', 'done', 'open'],
        result: '5 days',
      },
      {
        label: 'Run',
        detail: 'Mon · Wed · Fri',
        days: ['done', 'notDue', 'done', 'notDue', 'done', 'notDue', 'notDue'],
        result: '3 runs',
      },
      {
        label: 'Read',
        detail: 'daily',
        days: ['done', 'done', 'missed', 'done', 'done', 'done', 'open'],
        result: '3 days',
        broken: true,
      },
    ],
    note: 'A skip and a day off are neutral. Today isn’t missed until it’s over: Android v1 showed 0 every morning.',
  },
  linkedInCaption: `Project 05 • Post 3/9 — Momentum API (Python)

"What's my streak?" sounds like a counter. It's a set of rules.

Before the backend, the apps had their own answers. Android showed 0 every morning until today was done. Each screen had its own idea of "due".

Now the rules live in one place on the server:
→ every habit's history becomes periods: a due day, or a week for "3 times a week"
→ each period is DONE, MISSED or NEUTRAL
→ a skip is neutral. A day the habit isn't scheduled is neutral
→ today is neutral until it's over: at 09:00 you haven't missed today's run yet
→ drop the neutral periods; the run of DONE at the end is the current streak

In SQL, "runs in a row" is the classic gaps-and-islands trick. Number the rows twice, once overall and once per outcome, and subtract. Inside a run both numbers rise together, so the difference stays constant, and GROUP BY that difference gives one group per run.

It's also where I learned window functions, generate_series for a calendar of days, and CROSS JOIN LATERAL for a series per habit.

But how do you trust a query like that?

🎲 Property-based testing with Hypothesis.
→ instead of examples I thought of, it generates hundreds: random schedules, start dates, week starts, skips, undos
→ each history runs through the SQL and through a plain Python reference, and every number must match
→ when they differ, it shrinks the case to the smallest one that still fails

To test the test, I planted 5 bugs in the SQL. Five failures. Each example runs in a rolled-back transaction, so 400 of them take about 2 seconds.

Kotlin has the same idea: kotest's checkAll.

Next post: reordering a list on two offline devices without losing a move.

Have you tried property-based testing? 👇

#Python #PostgreSQL #SQL #Hypothesis #Testing #BackendDevelopment #MobileDevelopment #SoftwareEngineering #LearningInPublic`,
});
