import type { Project } from '../types/post';
import { motivation } from './motivation';
import { movieExplorer } from './movie-explorer';

/**
 * Every project the studio shows, in series order (the order of the Android
 * and iOS series, skipping the apps with no backend). See docs/SERIES_PLAN.md.
 */
export const projects: Project[] = [motivation, movieExplorer];
