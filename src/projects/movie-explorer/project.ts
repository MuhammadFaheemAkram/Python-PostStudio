import type { ProjectMeta } from '../../types/project';

export const movieExplorerMeta: ProjectMeta = {
  id: 'movie-explorer',
  name: 'Movie Explorer',
  number: 1,
  tagline: 'The first real backend: the fake API my apps shipped with, replaced by FastAPI + PostgreSQL.',
  github: 'https://github.com/MuhammadFaheemAkram/MovieExplorer-APi',
  repoPath: '~/BitFuse/Python/movie-explorer-api',
  clients: {
    android: '~/AndroidStudioProjects/MovieExplorer (feature/api-implementation, e910a60)',
    ios: '~/BitFuse/iOS/MovieExplorer (feature/api-binding, 1ec971d)',
  },
  difficulty: 'Beginner',
  concepts: [
    'FastAPI (sync)',
    'SQLAlchemy 2.0',
    'PostgreSQL',
    'Alembic',
    'Pydantic v2',
    'pytest',
    'Render + Neon',
    'Docker',
  ],
};
