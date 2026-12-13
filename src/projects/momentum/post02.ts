import { definePost } from '../../lib/factories';

// 2 — An instant is not a day: the time lab that found both apps' day bugs.
export default definePost({
  title: 'An instant is not a day',
  highlightWord: 'not a day',
  subtitle: 'Both apps saved some check-ins on the wrong day.',
  layout: 'truthTable',
  quote: 'Store the day the user lived, not the instant.',
  layoutData: {
    columns: ['check-in', 'Android v1', 'iOS v1', 'the API'],
    rows: [
      { cells: ['03:00, 1 Dec, Karachi', '30 Nov ✗', '1 Dec', '1 Dec'] },
      { cells: ['20:00, 30 Nov, New York', '1 Dec ✗', '30 Nov', '30 Nov'] },
      { cells: ['10:00, 1 Dec, Karachi → Dubai', '1 Dec', '30 Nov ✗', '1 Dec'], highlighted: true },
      { cells: ['10:00, 1 Dec, Karachi → Tokyo', '1 Dec', 'not done ✗', '1 Dec'] },
    ],
    note: 'Android counted UTC days: in Karachi, 5 hours of every day landed on yesterday. iOS stored “midnight here” as an instant, which moves when you travel.',
  },
  linkedInCaption: `Project 05 • Post 2/9 — Momentum API (Python)

Before writing a single sync endpoint, I built a "time lab": a small module that reproduces how each app stored a check-in, with a test for every case.

Both apps got the day wrong.

🤖 Android stored currentTimeMillis() / 86_400_000: the number of UTC days since 1970.
→ in Karachi (UTC+5), a check-in between 00:00 and 04:59 landed on yesterday. A test checks all 24 hours: exactly 5 are wrong
→ in New York, anything after 19:00 landed on tomorrow

🍎 iOS stored startOfDay(for: date): "midnight in the phone's zone", as an instant.
→ fine while the phone stays home
→ fly to Dubai, only one hour west, and that midnight is 23:00 the day before: the check-in moves back a day
→ fly to Tokyo and the day looks right, but "did I do it today?" compares with Tokyo's midnight and answers no

The fix is a different type, not a smarter calculation:
→ an instant (TIMESTAMPTZ) is when something happened
→ a local date (DATE, "2026-12-01") is which day of my life it was
→ a habit day is a local date. The phone sends "YYYY-MM-DD", never a timestamp
→ when the server needs "today", it takes now in UTC plus the user's zone name

Two more traps the lab pinned:
→ counting days in seconds: the night the clocks jump forward lasts 23 hours, so it counts as zero days
→ a reminder saved as "07:30 at +01:00" fires at 08:30 all summer. Store the wall-clock time and the zone name

And one clock for the whole server. Every "now" goes through one function, so a test can freeze it at 01:00 in Karachi.

Next post: what a streak means, written once.

Which time-zone bug has bitten you? 👇

#Python #TimeZones #MobileDevelopment #AndroidDev #iOSDev #BackendDevelopment #Testing #SoftwareEngineering #LearningInPublic`,
});
