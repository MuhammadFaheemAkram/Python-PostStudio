import type { ProjectMeta } from '../../types/project';

// Copy this folder to src/projects/<slug>, fill this in, write postNN.ts files,
// list them in index.ts, then add the project to src/projects/index.ts.
export const templateMeta: ProjectMeta = {
  id: 'project-slug',
  name: 'Project Name',
  number: 0,
  tagline: 'One line on what the backend practises.',
  github: 'https://github.com/MuhammadFaheemAkram/ProjectName-APi',
  repoPath: '~/BitFuse/Python/project-name-api',
  clients: {
    android: '~/AndroidStudioProjects/ProjectName (feature/api-binding)',
    ios: '~/BitFuse/iOS/ProjectName (feature/api-binding)',
  },
  concepts: [],
};
