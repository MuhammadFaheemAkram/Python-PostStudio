import type { ProjectMeta } from '../../types/project';

export const connectHubMeta: ProjectMeta = {
  id: 'connect-hub',
  name: 'ConnectHub',
  number: 2,
  tagline: 'A social backend: async Python, a feed measured on 2 million posts, push, photo uploads and live chat.',
  github: 'https://github.com/MuhammadFaheemAkram/ConnectHub-APi',
  repoPath: '~/BitFuse/Python/connecthub-api',
  clients: {
    android: '~/AndroidStudioProjects/ConnectHub (feature/api-binding: 325a700, 5db96a4, 50de132)',
    ios: '~/BitFuse/iOS/ConnectHub (feature/api-binding: 459a722, dbacbe5, 25e3d31)',
  },
  difficulty: 'Advanced',
  concepts: [
    'async FastAPI',
    'lost updates and lock order',
    'per-viewer data in constant queries',
    'feed fan-out, measured',
    'outbox + arq worker',
    'FCM push',
    'presigned uploads',
    'Socket.IO chat',
  ],
};
