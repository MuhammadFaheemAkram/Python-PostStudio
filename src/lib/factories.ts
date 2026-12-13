import { BRAND } from '../brand';
import type { AnyLayoutData, Audience, PostDraft, PostLayout, ProfileId, Project, RenderablePost } from '../types/post';
import type { ProjectMeta } from '../types/project';

/**
 * Identity helper for authoring a post: full type-checking on the
 * discriminated union, with tidy post files.
 */
export function definePost(draft: PostDraft): PostDraft {
  return draft;
}

export function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

/** Bundles a project's metadata with its posts, in order. */
export function defineProject(meta: ProjectMeta, drafts: PostDraft[]): Project {
  return { meta, drafts };
}

export function audienceOf(draft: { audience?: Audience }): Audience {
  return draft.audience ?? 'both';
}

/** True when a post goes on this profile. */
export function isForProfile(draft: { audience?: Audience }, profile: ProfileId): boolean {
  const audience = audienceOf(draft);
  return audience === 'both' || audience === profile;
}

/**
 * The posts one profile sees, numbered for that profile. A project with five
 * Python posts, an Android post and an iOS post reads "1–6 / 6" on both
 * profiles: the Python posts first, then that profile's own post.
 */
export function postsFor(project: Project, profile: ProfileId): RenderablePost[] {
  const { meta } = project;
  const visible: { draft: PostDraft; draftIndex: number }[] = [];
  project.drafts.forEach((draft, draftIndex) => {
    if (isForProfile(draft, profile)) {
      visible.push({ draft, draftIndex });
    }
  });
  const total = visible.length;
  return visible.map(({ draft, draftIndex }, index) => ({
    ...draft,
    id: draft.id ?? `${meta.id}-${padNumber(draftIndex + 1)}`,
    postNumber: { current: index + 1, total },
    seriesName: meta.series ?? BRAND.series,
    projectName: meta.name,
    projectNumber: meta.number,
    project: meta,
  })) as RenderablePost[];
}

/** Starter content for each layout, used when the editor switches layouts. */
export function createDefaultLayoutData(layout: PostLayout): AnyLayoutData {
  switch (layout) {
    case 'projectHero':
      return {
        description: 'What the backend does, which apps it serves, and what it was built to practise.',
        editionsLabel: 'one API, two apps',
        editions: [
          { platform: 'Android', stack: 'Kotlin · Compose' },
          { platform: 'iOS', stack: 'Swift · SwiftUI' },
          { platform: 'Python API', stack: 'FastAPI · PostgreSQL', current: true },
        ],
        features: ['Feature one', 'Feature two', 'Feature three'],
        stack: ['FastAPI', 'SQLAlchemy 2', 'Alembic'],
      };
    case 'deps':
      return {
        file: 'pyproject.toml',
        groups: [
          {
            title: 'web',
            packages: [{ name: 'fastapi', why: 'routes, validation and docs from type hints' }],
          },
          { title: 'database', packages: [{ name: 'sqlalchemy', why: 'the ORM, 2.0 style' }] },
        ],
      };
    case 'endpoints':
      return {
        base: '/v1',
        endpoints: [
          { method: 'GET', path: '/movies', what: 'a page of movies, best rated first' },
          { method: 'GET', path: '/movies/{movie_id}', what: 'one movie' },
          { method: 'POST', path: '/favorites', what: 'save a favorite', auth: true, highlighted: true },
          { method: 'DELETE', path: '/favorites/{movie_id}', what: 'remove it', auth: true },
        ],
      };
    case 'bridge':
      return {
        columns: ['Android', 'iOS', 'Python'],
        rows: [
          { concept: 'dependency injection', values: ['Hilt', 'init injection', 'Depends()'] },
          { concept: 'local database', values: ['Room', 'SwiftData', 'SQLAlchemy'] },
        ],
      };
    case 'tree':
      return {
        roots: [
          {
            label: 'app/',
            children: [
              { label: 'api/', kind: 'routers', highlighted: true },
              { label: 'services/', kind: 'logic', note: 'no FastAPI imports' },
              { label: 'models/', kind: 'tables' },
            ],
          },
        ],
      };
    case 'pipeline':
      return {
        steps: [
          { label: 'router', layer: 'route', detail: 'parses and validates the request' },
          { label: 'service', layer: 'logic', detail: 'the rules' },
          { label: 'repository', layer: 'data', detail: 'the SQL' },
          { label: 'PostgreSQL', layer: 'db', detail: 'the truth' },
        ],
        returnLabel: 'response',
      };
    case 'versus':
      return {
        left: { title: 'def', tag: 'sync', points: ['One request per thread', 'Simple to reason about'] },
        right: { title: 'async def', tag: 'when it pays', points: ['Waits without a thread', 'Every call must be async'] },
        favor: 'right',
        verdict: 'Async pays when the work is waiting, not computing.',
      };
    case 'code':
      return {
        language: 'python',
        filename: 'app/api/movies.py',
        code: [
          '@router.get("/movies/{movie_id}")',
          'def get_movie(movie_id: int, db: Session = Depends(get_db)) -> MovieOut:',
          '    movie = db.get(Movie, movie_id)',
          '    if movie is None:',
          '        raise HTTPException(status_code=404)',
          '    return movie',
        ].join('\n'),
        highlightLines: [2],
        notes: ['Type hints are the contract: validation, docs and injection in one line.'],
      };
    case 'broadcast':
      return {
        source: { title: 'the API', detail: 'one source of truth' },
        listeners: [
          { title: 'Android', detail: 'Retrofit' },
          { title: 'iOS', detail: 'URLSession' },
        ],
      };
    case 'pitfall':
      return {
        trap: { title: 'The trap', body: 'What looked fine.' },
        consequence: { title: 'What broke', body: 'And where it showed.' },
        fix: { title: 'The fix', body: 'And the test that keeps it fixed.' },
      };
    case 'stats':
      return { stats: [{ value: '200', label: 'tests' }], points: ['What the number means'] };
    case 'checklist':
      return { heading: 'Before I call it done:', items: ['One', 'Two', 'Three'] };
    case 'reflection':
      return { statement: 'The takeaway, in one sentence.', points: ['One', 'Two', 'Three'] };
    case 'truthTable':
      return {
        columns: ['token', 'route', 'result'],
        rows: [
          { cells: ['missing', 'protected', '401'] },
          { cells: ['valid', 'protected', '200'], highlighted: true },
        ],
      };
    case 'sequence':
      return {
        actors: ['App', 'Server'],
        steps: [
          { from: 'App', to: 'Server', label: 'request' },
          { from: 'Server', to: 'App', label: 'response', tone: 'ok' },
        ],
      };
    case 'fork':
      return {
        trigger: { title: 'POST /bookings', detail: 'a request arrives' },
        immediate: { title: 'the row is locked', detail: 'SELECT … FOR UPDATE' },
        question: 'seats left?',
        outcomes: [
          { tone: 'ok', title: 'OK', detail: 'keep it' },
          { tone: 'fail', title: 'refused', detail: 'undo it, and say so' },
        ],
      };
    case 'timeline':
      return {
        entries: [
          { tag: '0001', title: 'The first schema' },
          { tag: '0002', title: 'One more table', highlighted: true },
        ],
      };
    case 'weekStrip':
      return {
        dayLabels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
        resultLabel: 'streak',
        rows: [
          {
            label: 'Run',
            detail: 'Mon · Wed · Fri',
            days: ['done', 'notDue', 'done', 'notDue', 'done', 'notDue', 'notDue'],
            result: '3',
          },
        ],
      };
    case 'seriesGrid':
      return {
        items: [
          { number: '01', name: 'First app', concept: 'What it teaches' },
          { number: '02', name: 'Second app', concept: 'What it teaches', highlighted: true },
        ],
      };
    default:
      return layout satisfies never;
  }
}
