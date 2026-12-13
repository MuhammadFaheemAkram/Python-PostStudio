import type { ProjectMeta } from '../../types/project';

export const spendWiseMeta: ProjectMeta = {
  id: 'spend-wise',
  name: 'SpendWise',
  number: 3,
  tagline: 'Personal finance on a real server: sign-in, exact money, totals from SQL, reports in the user’s time zone, and a job that runs on its own.',
  github: 'https://github.com/MuhammadFaheemAkram/SpendWise-APi',
  repoPath: '~/BitFuse/Python/spendwise-api',
  clients: {
    android: '~/AndroidStudioProjects/SpendWise (feature/api-binding, 8A b2628c3 + 8B 16dda28)',
    ios: '~/BitFuse/iOS/SpendWise (feature/api-binding, 8A aa1eee4 + 8B c7e6467)',
  },
  difficulty: 'Intermediate',
  concepts: [
    'Argon2id + JWT',
    'Refresh-token rotation',
    '401 vs 403 vs 404',
    'Decimal money',
    'SUM + LEFT JOIN + GROUP BY',
    'User time zones',
    'FOR UPDATE SKIP LOCKED',
    'Idempotent jobs',
  ],
};
