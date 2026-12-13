# Python Post Studio: *Python Backends in Practice*

A type-safe React studio for designing and exporting the LinkedIn graphics of the **Python** series: the fourth edition of the portfolio, after *Modern Android*, *Modern iOS* and *Modern Flutter in Practice*. Those series built the apps on a fake backend; this one builds the real backends in Python (FastAPI, PostgreSQL), then shows each app moving onto them.

- **Canvas:** 1080 px wide, at least 1350 tall (LinkedIn's 4:5), growing with the content. A meter under the canvas warns when a post runs taller than 4:5.
- **Look:** warm ivory paper with faint registration crosses, deep ink-blue type, **Python blue** for structure and **Python yellow** as a highlighter, a `>>>` prompt mark, IBM Plex Sans + Plex Mono. Content is drawn as rails, rules and trees, never boxed cards. The takeaway sits at the bottom as a `"""docstring"""`.
- **Two profiles:** every Python post goes on both LinkedIn profiles; each project's Android post only on the Android · Flutter profile, its iOS post only on the iOS profile. The studio switches byline and numbering per profile.
- **Export:** one post, a whole project for one profile, or a whole project for both profiles, as 2× PNGs (2160 px wide).

See [docs/SERIES_PLAN.md](docs/SERIES_PLAN.md) for the project order and sources, and [docs/CONCEPT_LEDGER.md](docs/CONCEPT_LEDGER.md) before writing any project.

---

## Quick start

```bash
npm install
npm run dev
```

Left: the profile switch and the editor. Right: the live canvas, its height meter, and the LinkedIn text with a **Copy** button.

```bash
npm run typecheck
npm run build
```

---

## How it's organised

```
src/
  brand.ts                 # the byline, the series, and the two PROFILES (role + link each)
  tailwind.config.ts       # (root) the colour and type tokens (py.*)
  types/post.ts            # the layout union, every layout's data shape, Audience / ProfileId
  lib/factories.ts         # defineProject(), definePost(), postsFor(project, profile), default data per layout
  lib/layoutRegistry.ts    # names / descriptions / categories for the editor
  components/              # Header, Footer, Title, QuoteComment, PromptMark, CodeBlock, …
  layouts/                 # one file per layout
  renderer/PostRenderer    # header → title → layout → """ takeaway → footer
  editor/EditorPanel       # profile switch, pickers, fields, layout data as JSON, export
  projects/
    index.ts               # the projects the studio shows, in series order
    _template/             # copy to start a project (Python post, Android post, iOS post)
    motivation/            # Project 00: the introduction before Project 01
    movie-explorer/        # Project 01
docs/
  SERIES_PLAN.md           # order, repos, ports, who sees what
  CONCEPT_LEDGER.md        # which project owns which concept
```

- **Project metadata is written once** (`project.ts`) and merged into every post.
- **Post numbers come from array order, per profile:** Python posts first, then the Android post, then the iOS post. Each profile counts only what it shows.
- **Everything is a discriminated union:** `layout: 'code'` requires a `CodeLayoutData`.

---

## The layouts

| Category | Layout | What it draws |
| --- | --- | --- |
| Project | `projectHero` | What the backend is, the apps it serves on a rail (Android, iOS → **Python API**), features, optional stack |
| Project | `seriesGrid` | A whole series as numbered tiles on hairlines |
| Project | `deps` | The stack as an annotated `pyproject.toml` / `requirements.txt`: each package and why |
| Architecture | `endpoints` | The API surface: coloured method, path with `{params}` tinted, what it does, a key for auth |
| Architecture | `bridge` | One idea per row, named on each platform (Android ≈ iOS ≈ Python), the focus column highlighted |
| Architecture | `tree` | Nested nodes joined by connectors: folders, packages, layers, routers |
| Architecture | `pipeline` | A path down through the layers (router → service → repository → DB), what comes back on a dashed rail |
| Architecture | `broadcast` | One source feeding every listener (an API and its apps, a pub/sub channel) |
| Architecture | `truthTable` | A rule as a table: inputs on the left, the result on the right |
| Architecture | `sequence` | Actors on dashed lifelines and the messages between them; red for failures, green for success |
| Engineering | `versus` | Two approaches split by a rule; one favoured; a verdict |
| Engineering | `pitfall` | The trap, what broke, the fix (red → amber → green) |
| Engineering | `fork` | A request, what happens at once, then the two ways it can end |
| Engineering | `timeline` | Migrations, versions or phases down a rail |
| Engineering | `weekStrip` | Rows against the days of a week |
| Engineering | `stats` | Big numbers, then what they mean |
| Engineering | `checklist` | A heading and checks on hairline rows |
| Code | `code` | A light editor panel with numbered pins on key lines (Python, SQL, TOML, YAML, JSON, Bash, Dockerfile, HTTP, Kotlin, Swift) |
| Reflection | `reflection` | A statement, then numbered points |

**When a project needs a shape that doesn't exist, add a layout** rather than forcing the content into one: a type in `types/post.ts`, a default in `factories.ts`, an entry in `layoutRegistry.ts`, a file in `layouts/`, a case in `PostRenderer`, styles in `styles.css`.

---

## Add a post

```ts
// src/projects/<slug>/post04.ts
import { definePost } from '../../lib/factories';

export default definePost({
  title: 'One request, one session',     // \n = line break
  highlightWord: 'one session',          // blue on the yellow highlighter
  subtitle: 'The post’s one-line description.',
  layout: 'pipeline',
  quote: 'The takeaway, as a docstring.',
  layoutData: { steps: [/* … */], returnLabel: 'json' },
  linkedInCaption: `…`,                  // the LinkedIn text, see the playbook
});
```

A client post adds `audience: 'android'` or `audience: 'ios'` and goes after the Python posts in the project's `index.ts`.

## Add a project

1. Copy `src/projects/_template` to `src/projects/<slug>`.
2. Fill in `project.ts`, write the posts, list them in its `index.ts` (Python posts, then Android, then iOS).
3. Add it to `src/projects/index.ts`, in series order. Deep link: `?profile=ios&project=<slug>&post=3`.

---

## Content playbook

- **Hard rule: a concept is explained once in the whole series.** [docs/CONCEPT_LEDGER.md](docs/CONCEPT_LEDGER.md) records who owns what. Check it before writing, update it after.
- **Speak as a mobile developer learning the backend.** The readers know apps; tie each backend idea to what they already know (Room ↔ SQLAlchemy, Hilt ↔ `Depends`, Retrofit ↔ the router) when it helps, never as filler.
- **As many Python posts as the project has new concepts.** No filler. Then one Android post and one iOS post.
- **Every claim is checked against the repo** (code, tests, `docs/LEARNING_NOTES.md`, phase summaries). Simplified code says so.
- **Every post ships with its LinkedIn text** (`linkedInCaption`), the Python posts and the Android / iOS posts alike. The studio flags a post without one.
- **The image carries one idea at a glance; the text carries the story.**
- **Aim for 4:5** (1350 px). Trim before shrinking type. Nothing on the canvas smaller than ~18 px.

**The LinkedIn text** (plain text: LinkedIn ignores markdown):

```
Project NN • Post N/M — App Name API (Python)       ← opener uses 🚀; client posts say (Android) / (iOS)

A hook in one or two lines: a bug, a question, a surprise.

The context in two or three short lines.

→ or emoji-led points, a few words each
→ concrete names: the function, the package, the number

The lesson, in one line.

Next post: a one-line teaser.                       ← not on the last post of a project

🔗 Source code: link in the first comment.

A question people can answer from experience? 👇

#Python #FastAPI #BackendDevelopment + 4–6 topic tags + #LearningInPublic
```

- 1,200–2,000 characters; the panel counts characters and hashtags, and warns past LinkedIn's 3,000.
- Python posts: `#Python #FastAPI #BackendDevelopment`, then the topic (`#PostgreSQL`, `#SQLAlchemy`, `#APIDesign`, `#Redis`, `#Docker`, …), `#LearningInPublic` last.
- Android post: `#AndroidDev #Kotlin` + topic (`#Retrofit`, `#JetpackCompose`, …) + `#FastAPI #LearningInPublic`. iOS post: `#iOSDev #Swift` + topic (`#SwiftUI`, `#URLSession`, …) + `#FastAPI #LearningInPublic`.
- Links go in the first comment, not the post.

---

## Export

- **Export this post (PNG)** → `python-<project>-post-NN-<profile>.png`
- **Export all N in <project> (profile)** → that profile's posts, rendered off-screen at full size.
- **Export <project> for both profiles** → both sets in one go.
- Screenshot mode, for automation: `?screenshot=true&profile=ios&project=movie-explorer&post=3`

## Re-skinning

- Byline, series, credentials, profiles: `src/brand.ts`.
- Colours and type: `tailwind.config.ts` (`py.*` tokens). The canvas, connectors, markers and code theme all follow them.

---

React 19 · TypeScript · Vite · Tailwind CSS · Prism · html-to-image. Fonts: IBM Plex Sans, IBM Plex Mono (Latin subsets, for fast export). No backend: everything runs locally.
