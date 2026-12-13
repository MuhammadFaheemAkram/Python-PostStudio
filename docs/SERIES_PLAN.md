# Series plan: *Python Backends in Practice*

The fourth edition of the portfolio. The Android, iOS and Flutter series built the same apps on a **fake backend**; this one builds the **real backends** those apps now run on, in Python, and shows how each app was moved onto them.

## Who sees what

The series is posted on both LinkedIn profiles:

| Post | Android · Flutter profile | iOS profile |
|---|:---:|:---:|
| A project's Python posts (`audience` left out, i.e. `'both'`) | ✓ | ✓ |
| Its Android post (`audience: 'android'`) | ✓ | |
| Its iOS post (`audience: 'ios'`) | | ✓ |

Each profile numbers only what it shows, so a project with 5 Python posts reads `01–06 / 06` on both profiles: the five Python posts, then that profile's own client post. Only the byline (role, link) and the numbering change between profiles; the Python images are otherwise identical.

## The shape of a project

1. **Python posts (as many as it has new concepts, usually 4–7).** Opener first (`projectHero`: what the backend serves and why), then one backend idea per post, each checked against the repo and its `docs/PHASE_N_SUMMARY.md` / `docs/LEARNING_NOTES.md`.
2. **The Android post.** How the Android app moved from its fake to this API: what changed in the data layer (Retrofit service, DTOs, auth, errors, offline), what didn't. Source: the Android repo's `feature/api-binding` branch.
3. **The iOS post.** The same for the iOS app: URLSession client, Codable DTOs, async/await, Keychain. Source: the iOS repo's `feature/api-binding` branch.

## Order

Same order as the Android and iOS series, skipping the apps that never got a backend (the clean starter, ModularHub, NoteMind, WeatherNow, PhotoGallery, the ConnectHub TCA/MVI variant).

| # | Project | Backend | Port | GitHub | Android client | iOS client |
|---|---|---|---|---|---|---|
| 00 | The Motivation (intro: 4 shared + Android + iOS) | — | — | — | — | — |
| 01 | Movie Explorer | `~/BitFuse/Python/movie-explorer-api` | 8000 | `MovieExplorer-APi` | `~/AndroidStudioProjects/MovieExplorer` (on `feature/api-implementation`, not `feature/api-binding`) | `~/BitFuse/iOS/MovieExplorer` |
| 02 | ConnectHub | `connecthub-api` | 8006 | `ConnectHub-APi` | `ConnectHub` | `ConnectHub` |
| 03 | SpendWise | `spendwise-api` | 8001 | `SpendWise-APi` | `SpendWise` | `SpendWise` |
| 04 | DevJourney | `devjourney-api` | 8008 | `DevJourney-APi` | `DevJourney` | `DevJourney` |
| 05 | Momentum | `momentum-api` | 8004 | `Momentum-APi` | `Momentum` | `Momentum` |
| 06 | Evently | `evently-api` | 8002 | `Evently-APi` | `Evently` | `Evently` |
| 07 | RoamReady | `roamready-api` | 8010 | `RoamReady-APi` | `RoamReady` | `RoamReady` |
| 08 | TrackLite | `tracklite-api` | 8012 | `TrackLite-SDK` | `TrackLite` | `TrackLite` |
| 09 | FlagKit | `flagkit-api` | 8014 | `FlagKit-SDK` | `FlagKit` | `FlagKit` |
| 10 | CryptoTracker | `cryptotracker-api` (in progress) | 8016 | not pushed yet | `CryptoTracker` | `CryptoTracker` |

GitHub repos are under `github.com/MuhammadFaheemAkram/`. Client paths are relative to `~/AndroidStudioProjects/` and `~/BitFuse/iOS/`; the API work is on each app's `feature/api-binding` branch.

### One thing the order changes

The backends were **built** in a different order (Movie Explorer → SpendWise → Evently → Momentum → ConnectHub → DevJourney → RoamReady → TrackLite → FlagKit → CryptoTracker), so a concept is often first *built* in a later-posted project. The concept ledger follows the **posting** order: the first project posted that uses a concept explains it. For example, async FastAPI was first built in Evently (06) but is first *posted* in ConnectHub (02), so ConnectHub owns "sync → async", and SpendWise (03) mentions why it stayed sync without explaining async again.

## Where to find the facts

Every backend keeps its story in its own `docs/`:
- `ROADMAP.md`: the phases and decisions;
- `PHASE_N_SUMMARY.md`: what each phase built and taught;
- `LEARNING_NOTES.md`: every concept, phase by phase (the best source for posts).

Check every claim (numbers, names, behaviour) against the code and tests before it goes in a post.
