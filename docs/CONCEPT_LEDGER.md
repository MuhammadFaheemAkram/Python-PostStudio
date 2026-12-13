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
| 02 · ConnectHub | 8 + 1 + 1 | **Sync → async**: what blocks the loop (`to_thread` for boto3/Pillow, a Semaphore for Argon2), `lazy="raise"` + `expire_on_commit=False` · lost updates, lock order, `FOR NO KEY UPDATE` · per-viewer data in a fixed number of queries (52 → 4, statement-count tests) · feed fan-out measured (read / write / hybrid, data skew, the 150-follower crossover, `LATERAL`) · **the outbox pattern + arq worker on Redis**, grouped notifications, FCM rules, a sweeper · presigned **POST** uploads to RustFS (S3 API), validating the real bytes, stripping EXIF · **Socket.IO chat**: per-conversation `seq`, `clientMessageId`, delivered + push fallback. **Android:** socket in foreground vs FCM behind, chat-message outbox in Room. **iOS:** a hand-written Socket.IO v4 client on `URLSessionWebSocketTask`, ImageIO photo prep, push not enabled (said plainly). Rate limits and moderation: only mentioned in post 1 |
| 03 · SpendWise | 7 + 1 + 1 | **Money**: `NUMERIC(12,2)` → `Decimal` → JSON string, never add currencies · **auth**: 401 / 403 / 404, same answer and timing for an unknown email, Argon2id, JWT, OAuth2 form login, a 422 that echoed the password · **refresh-token rotation**, reuse detection, families, why SHA-256 for tokens · stored vs derived values, `SUM + LEFT JOIN + GROUP BY`, one query instead of N · months in the user's IANA zone (`date_trunc` on UTC was wrong) · **jobs**: `FOR UPDATE SKIP LOCKED` + `ON CONFLICT DO NOTHING`, dates from the anchor, an injected clock, catch-up on a sleeping host. **Android:** a synchronized OkHttp Authenticator (3 parallel 401s → 1 refresh), Keystore tokens, Room cache, offline snapshots. **iOS:** one shared refresh `Task`, Keychain, SwiftData cache, the double-request `.task(id:)` bug |
| 04 · DevJourney | 8 + 1 + 1 | **Content releases**: draft → review (pinned revision, approver ≠ author) → publish into numbered immutable releases, retire don't delete, audit · **catalog deltas** (`changed_in_release`, `?since=N`, 409 resync; 547 bytes vs 31,751) · **the prerequisite graph**: recursive CTE with `CYCLE`, Kahn's algorithm, derived lock state (first Hypothesis use, one line) · **full-text search and ranking** (`tsvector`, GIN, weights, typo correction, highlight parts) · **partitioning** (VACUUM 15× faster, BRIN, not faster per learner) · **Schemathesis** fuzzing and baselines · **Docker Compose** + nginx cache + OpenTelemetry tracing across processes. **Android / iOS:** catalog vs "my learning" store split, delta sync, a migration that keeps notes; the outbox only mentioned |
| 05 · Momentum | 8 + 1 + 1 | **Time**: an instant is not a day, `local_date`, the time lab · **streaks** that survive a rest day, gaps-and-islands SQL, Hypothesis property tests · **fractional indexing** (base-62, integer maths across 3 languages, "C" collation) · **sync**: change feed, tombstones, the commit-order gap and the per-user counter row · exactly-once pushes per `mutationId`, three-way field merges, convergence harness · **weak vs strong ETags** (304 on reads, 412 on writes, the lost update over HTTP) · sync load test (90 devices, 3,216 merged conflicts), the keep-alive race, Prometheus. **Android:** Room outbox + one-transaction LocalWriter, SyncEngine, read models with ETags, the first real Room migration. **iOS:** SwiftData outbox, single-flight `@MainActor` engine, `compare_ios` convergence check |

---

## Reserved (to confirm while writing each project)

Filled in from each backend's `docs/LEARNING_NOTES.md` when the project is written.

Still free after 05: multi-stage builds and image size (01 names the 413 MB as a to-do), the admin key sent from the apps (01's client posts call it the next step), rate limiting in depth (02 only mentions it), idempotency keys on POST, SSE and LISTEN/NOTIFY, overselling under concurrency (06), PostGIS (07). Evently (06) steers around async, the outbox, `SKIP LOCKED`, full-text search and Compose: all published.

| Project | Its own concepts | Steer around |
|---|---|---|
| 06 · Evently | | |
| 07 · RoamReady | | |
| 08 · TrackLite | | |
| 09 · FlagKit | | |
| 10 · CryptoTracker | | |
