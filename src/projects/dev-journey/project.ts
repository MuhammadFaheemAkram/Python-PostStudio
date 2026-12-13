import type { ProjectMeta } from '../../types/project';

export const devJourneyMeta: ProjectMeta = {
  id: 'dev-journey',
  name: 'DevJourney',
  number: 4,
  tagline:
    'Editorial content under personal progress: a CMS with numbered releases, catalog deltas, a learning graph, ranked search and production operations.',
  github: 'https://github.com/MuhammadFaheemAkram/DevJourney-APi',
  repoPath: '~/BitFuse/Python/devjourney-api',
  clients: {
    android: '~/AndroidStudioProjects/DevJourney (feature/api-binding, 8A a19f07c + 8B f551c99)',
    ios: '~/BitFuse/iOS/DevJourney (feature/api-binding, 9A 5428992 + 9B 270d3f0)',
  },
  difficulty: 'Advanced',
  concepts: [
    'CMS releases (draft → review → publish)',
    'Catalog deltas',
    'Recursive CTEs + Kahn’s algorithm',
    'Full-text search and ranking',
    'Table partitioning + BRIN',
    'Schemathesis fuzzing',
    'OpenTelemetry tracing',
    'Docker Compose',
  ],
};
