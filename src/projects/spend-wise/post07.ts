import { definePost } from '../../lib/factories';

// 7 — The recurring job: SKIP LOCKED to share work, ON CONFLICT DO NOTHING to be idempotent.
export default definePost({
  title: 'A job that’s safe to run twice',
  highlightWord: 'safe to run twice',
  subtitle: 'Recurring rent, created by the server, once, even with two workers.',
  layout: 'code',
  quote: 'A job will run twice. Make the second run do nothing.',
  layoutData: {
    language: 'python',
    filename: 'app/repositories/recurring_repository.py · simplified',
    code: [
      '# 1. Claim one due rule. Other workers skip it.',
      'select(RecurringTransaction)',
      '    .where(RecurringTransaction.next_run_date <= local_today)',
      '    .limit(1)',
      '    .with_for_update(skip_locked=True)',
      '',
      '# 2. One transaction per rule per date, ever.',
      'pg_insert(Transaction)',
      '    .values(..., occurrence_date=occurrence_date)',
      '    .on_conflict_do_nothing(constraint=GENERATED_UNIQUE)',
      '    .returning(Transaction.id)',
    ].join('\n'),
    highlightLines: [5, 10],
    notes: [
      'FOR UPDATE locks the rule. SKIP LOCKED lets a second worker take the next one instead of waiting.',
      'UNIQUE (rule, date): a second run inserts nothing, and RETURNING says so.',
    ],
  },
  linkedInCaption: `Project 03 • Post 7/8 — SpendWise API (Python)

"Rent, every month on the 1st."

On Android, a WorkManager job was supposed to create those transactions. Its doWork() was empty. And even a working one can't run while the phone is off.

So the server does it now. And the first thing I learned about background jobs: they will run twice. A retry after a crash, two servers, a manual "run now". The second run must be harmless.

Three pieces make it so:

1️⃣ FOR UPDATE SKIP LOCKED
The job claims one due rule at a time and locks it. Another worker doesn't wait for that lock; it skips the row and takes the next rule. Several workers share the work without ever doing the same rule. This is how many PostgreSQL job queues work.

2️⃣ A unique constraint + ON CONFLICT DO NOTHING
UNIQUE (rule, occurrence date): one rule can create one transaction per date, ever. If it already exists, the insert quietly does nothing, and RETURNING tells the job which happened.

3️⃣ One commit for both
The new transaction and the rule's next run date are saved together. A crash can't keep one without the other.

Date maths had its own traps:
→ compute each date from the start date, never from the previous one. Jan 31 → Feb 28 → Mar 28 drifts forever.
→ "due" means due in the user's local today, computed in SQL
→ the job asks a Clock instead of calling datetime.now(), so tests can move time

And then the deployment plan shaped the design. Render's free plan sleeps after 15 minutes without requests, and a sleeping server runs no threads. So the job runs inside the API at startup and every hour, and catches up when it wakes. The unique constraint makes catching up safe.

Next: the Android and iOS apps on the real API.

How do you make your background jobs idempotent? 👇

#Python #PostgreSQL #BackgroundJobs #Idempotency #SQLAlchemy #BackendDevelopment #DistributedSystems #MobileDevelopment #LearningInPublic`,
});
