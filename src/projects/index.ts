import type { Project } from '../types/post';
import { motivation } from './motivation';
import { connectHub } from './connect-hub';
import { devJourney } from './dev-journey';
import { momentum } from './momentum';
import { movieExplorer } from './movie-explorer';
import { spendWise } from './spend-wise';

/**
 * Every project the studio shows, in series order (the order of the Android
 * and iOS series, skipping the apps with no backend). See docs/SERIES_PLAN.md.
 */
export const projects: Project[] = [motivation, movieExplorer, connectHub, spendWise, devJourney, momentum];
