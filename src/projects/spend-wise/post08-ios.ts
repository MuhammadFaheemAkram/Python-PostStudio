import { definePost } from '../../lib/factories';

// 8 (iOS profile) — The iOS app on the real API: one shared refresh Task, Keychain, server maths.
export default definePost({
  audience: 'ios',
  title: 'One refresh, awaited by all',
  highlightWord: 'awaited by all',
  subtitle: 'The iOS app on the real API, and the race rotating tokens create.',
  layout: 'code',
  quote: 'A once-only token needs a once-only refresh.',
  layoutData: {
    language: 'swift',
    filename: 'Core/Networking/APIClient.swift · simplified',
    code: [
      'private var refreshTask: Task<AuthTokens, Error>?',
      'func refreshedTokens(replacing failed: String)',
      '    async throws -> AuthTokens {',
      '    if let tokens = session.tokens, tokens.accessToken != failed {',
      '        return tokens  // someone already refreshed',
      '    }',
      '    if let refreshTask { return try await refreshTask.value }',
      '    let task = Task { try await callRefresh(refreshToken) }',
      '    refreshTask = task',
      '    defer { refreshTask = nil }',
      '    return try await task.value',
      '}',
    ].join('\n'),
    highlightLines: [7, 8],
    notes: [
      'A second 401 doesn’t refresh again: it awaits the Task already running.',
      'The first 401 starts the only refresh. On the main actor, so no two can start it.',
    ],
  },
  linkedInCaption: `Project 03 • Post 8/8 — SpendWise (iOS + Python API)

The SpendWise API was ready. Time to move the iOS app onto it.

This one had a lot more to move than Movie Explorer: a login, money, and every total the app used to calculate itself.

🔐 Sign-in
→ a login screen and a session gate; log out in Settings
→ tokens in the Keychain, readable after the first unlock (so background work can refresh) and never copied to another device in a backup
→ the APIClient adds the bearer token, and on a 401 refreshes once and repeats the request once

⚠️ The race
The dashboard sends three requests at once. The access token has expired, so all three get 401. If each refreshed, the second and third would send a refresh token the first had already rotated, and the server would treat it as theft and log the user out.

Swift concurrency makes the fix small: the first 401 starts one refresh Task and keeps it in a property. Every other 401 awaits that same Task. The client runs on the main actor, so checking and setting that property can't interleave. Android solves the same problem with a synchronized block.

🧮 The server does the maths
→ dashboard, monthly report, 6-month trend, budget progress and balances come from the API
→ the last answer per month is saved as JSON in SwiftData, so the dashboard still works offline
→ a DataVersion is bumped after every successful write, and screens reload with .task(id:)

One bug that taught me something about .task(id:): the dashboard sent two GET /dashboard per launch, because its task id changed when the view model was created. A task id must be stable until the data really changes.

🗄️ SwiftData's new job
It's a cache of the server now: wiped at login and logout, so one user's data never shows to the next. The fake FinanceService and the seed data are gone.

Tests went from 66 to 97, with a stub server and recorded API responses.

That wraps Project 03. Next: Project 04, DevJourney.

🔗 The iOS repo (branch feature/api-binding): link in the first comment.

How do you stop parallel 401s from refreshing twice? 👇

#iOSDev #Swift #SwiftConcurrency #URLSession #Security #Python #FastAPI #MobileDevelopment #LearningInPublic`,
});
