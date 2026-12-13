import { definePost } from '../../lib/factories';

// 2 — The mental map: the backend's layers, under the names a mobile dev knows.
export default definePost({
  title: 'Same layers, new names',
  highlightWord: 'new names',
  subtitle: 'The backend’s layers map onto the apps I already build.',
  layout: 'bridge',
  quote: 'New syntax is cheap. The architecture was already mine.',
  layoutData: {
    columns: ['Android', 'iOS', 'Python'],
    rows: [
      { concept: 'entry point', values: ['ViewModel', 'ViewModel', 'route'] },
      { concept: 'business rules', values: ['UseCase', 'UseCase', 'service'] },
      { concept: 'a table', values: ['Room @Entity', 'SwiftData @Model', 'SQLAlchemy model'] },
      { concept: 'JSON shape', values: ['DTO', 'Codable DTO', 'Pydantic schema'] },
      { concept: 'injection', values: ['Hilt @Provides', 'AppEnvironment', 'Depends()'] },
      { concept: 'migrations', values: ['Room Migration', 'migration plan', 'Alembic'] },
    ],
  },
  linkedInCaption: `Project 01 • Post 2/8 — Movie Explorer API (Python)

My first week of backend felt strangely familiar.

New language, new framework, new database. But every time I opened a file, I recognised the job it was doing.

The Movie Explorer API has the same layers as the apps:

→ a route takes the HTTP request, like a ViewModel takes the user's tap
→ a service holds the rules ("a favorite must point to a real movie"), like a UseCase
→ a repository owns the queries, like a Repository + DAO
→ a SQLAlchemy model is a table, like a Room @Entity
→ a Pydantic schema is the JSON shape, like a DTO
→ Alembic versions the schema, like Room's migrations

And dependency injection? FastAPI's Depends() builds the chain for every request: a database session, then the service that uses it, then the route. It's Hilt's @Provides, wired by the framework per request.

The rule I kept from mobile: each layer only talks to the one below it.
• Routes know status codes, not SQL.
• Services know business rules, not HTTP. (The seed script uses the same service with no HTTP at all.)
• Repositories know queries, not rules.

What actually was new: one request = one database session = one transaction. A repository never commits; the service commits once, so a movie and its genres are saved together or not at all.

The lesson: architecture transfers. The syntax is the easy part.

Next post: designing the API around the app's screens, and why my favorites endpoint isn't a toggle.

🔗 Source code: link in the first comment.

If you moved from mobile to backend (or back), what felt familiar first? 👇

#Python #FastAPI #BackendDevelopment #SoftwareArchitecture #CleanArchitecture #DependencyInjection #AndroidDev #iOSDev #LearningInPublic`,
});
