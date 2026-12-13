# Concept ledger

**The hard rule: a concept is explained once in the whole series.** Each project's posts cover only what is new in that project. Check this file before writing a project, and update it after.

A concept may be *mentioned* again (a name in passing, a link back), but never explained again. Ownership follows the **posting** order (see [SERIES_PLAN.md](SERIES_PLAN.md)), not the order the backends were built in.

The Android and iOS posts at the end of each project follow the same rule on their own side: e.g. "a Retrofit service replaces the fake" is explained once, in Project 01's Android post; later Android posts cover only what's new for the client (token refresh, uploads, WebSockets, sync, …).

---

## Published

| Project | Posts (Python + Android + iOS) | Concepts it owns |
|---|---:|---|
| 00 · The Motivation | 4 + 1 + 1 | The series announcement (mobile series done, Python next) · why a mobile developer learns the backend (fake API vs real one) · the map of the 10 projects · the quality bar (phases, 2,977 tests on real PostgreSQL, measured, Docker, write-ups, 18 app integrations). **Android/iOS:** only a preview of the client work (Retrofit / URLSession, push and chat, tokens, outbox sync, SSE); each idea is still explained in its own project |
| 01 · Movie Explorer | 7 + 1 + 1 | The series opener (the apps' fake APIs, replaced by real backends) · the layers as a mobile dev knows them (route ≈ ViewModel, service ≈ UseCase, model ≈ @Entity, schema ≈ DTO, `Depends()` ≈ Hilt, Alembic ≈ Room migrations) · one request = one session = one transaction, the service commits · API design from the client's side: `/api/v1`, list envelope `{items,total,limit,offset}`, search as a filter, camelCase via one Pydantic base, one error shape `{"detail"}` · idempotent PUT/DELETE instead of a toggle · ORM cascade vs `ON DELETE CASCADE` (`delete-orphan`, `passive_deletes`) · testing on a real PostgreSQL test DB, `dependency_overrides`, `TestClient` · sync FastAPI's 40-thread pool vs SQLAlchemy's connection pool (load-test deadlock, `pool_size + max_overflow ≥ threads`) · fail closed: secrets in env vars, no dev exception, refuse to start, `compare_digest` · deploying to Render + Neon · Docker image: layers/cache, `.dockerignore`, runtime secrets, non-root, PID 1, HEALTHCHECK. **Android:** Retrofit + kotlinx.serialization replacing a fake, `10.0.2.2`, debug-only cleartext, `safeApiCall` error mapping (`detail` string vs list), server as source of truth with combined StateFlows. **iOS:** `APIClient` on URLSession, `AppError` mapping, `NSAllowsLocalNetworking`, a `Broadcast` actor (≈ StateFlow) sharing server state across screens, `async let` for parallel loads |

---

## Reserved (to confirm while writing each project)

Filled in from each backend's `docs/LEARNING_NOTES.md` when the project is written.

Mentioned but **not explained** in 01, so still free: async FastAPI (01's endpoints are plain `def`; async itself is untouched), JWT and users (01's writes use an admin key; per-user auth is free), Docker Compose, multi-stage builds and image size (01 only names the 413 MB as a to-do), the admin key sent from the apps (01's client posts call it the next step).

| Project | Its own concepts | Steer around |
|---|---|---|
| 02 · ConnectHub | | |
| 03 · SpendWise | | |
| 04 · DevJourney | | |
| 05 · Momentum | | |
| 06 · Evently | | |
| 07 · RoamReady | | |
| 08 · TrackLite | | |
| 09 · FlagKit | | |
| 10 · CryptoTracker | | |
