import type { ProjectMeta } from '../../types/project';

export const momentumMeta: ProjectMeta = {
  id: 'momentum',
  name: 'Momentum',
  number: 5,
  tagline: 'A habit tracker that works for days offline on two devices: local dates, streaks, and a two-way sync that always converges.',
  github: 'https://github.com/MuhammadFaheemAkram/Momentum-APi',
  repoPath: '~/BitFuse/Python/momentum-api',
  clients: {
    android: '~/AndroidStudioProjects/Momentum (feature/api-binding, 6932802 + 970bae8)',
    ios: '~/BitFuse/iOS/Momentum (feature/api-binding, 3274261 + 55ab456)',
  },
  difficulty: 'Advanced',
  concepts: [
    'Local dates vs instants',
    'Schedule-aware streaks',
    'Property-based tests (Hypothesis)',
    'Fractional indexing',
    'Change feed + the commit-order gap',
    'Three-way merge, exactly-once mutations',
    'ETag: 304 and 412',
    'Load testing + Prometheus',
  ],
};
