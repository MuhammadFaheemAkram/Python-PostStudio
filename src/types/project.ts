export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

/**
 * Metadata for one portfolio project, defined once in
 * `projects/<slug>/project.ts` and merged into every post of that project.
 */
export interface ProjectMeta {
  /** Stable slug, e.g. "movie-explorer". Used in deep links (?project=). */
  id: string;
  /** Display name, e.g. "Movie Explorer". */
  name: string;
  /** Position in the series (Project 01, 02, …). */
  number: number;

  /** Overrides BRAND.series for this project. */
  series?: string;
  /** One-line hook for the studio's project picker. */
  tagline?: string;

  /** The backend's repository. */
  github?: string;
  /** Where the backend lives on disk, for checking claims while writing. */
  repoPath?: string;
  /** The client apps' repositories (their `feature/api-binding` branches). */
  clients?: { android?: string; ios?: string };

  difficulty?: Difficulty;
  concepts?: string[];
}
