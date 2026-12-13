import type { ProfileId, SupportedLanguage } from './types/post';

export interface Profile {
  id: ProfileId;
  /** Shown in the studio's profile switch. */
  label: string;
  /** The footer's role line on this profile. */
  role: string;
  /** The footer's link on this profile. */
  website: string;
}

/**
 * The two LinkedIn profiles the series is posted on. The Python posts go on
 * both, so only the byline changes; each project's closing Android post goes
 * on the Android (Flutter) profile and its iOS post on the iOS profile.
 */
export const PROFILES: Record<ProfileId, Profile> = {
  android: {
    id: 'android',
    label: 'Android · Flutter profile',
    role: 'Senior Mobile Developer | Tech Lead',
    website: 'faheem-flutter.vercel.app',
  },
  ios: {
    id: 'ios',
    label: 'iOS profile',
    role: 'Senior iOS Engineer',
    website: 'faheem-ios.vercel.app',
  },
};

export const PROFILE_IDS: ProfileId[] = ['android', 'ios'];

/**
 * Single source of truth for the studio's identity: everything constant across
 * every post. A project may override `series` in its `project.ts`.
 */
export const BRAND = {
  author: 'Faheem Akram',

  /** The series name, top-left on every post. */
  series: 'Python Backends in Practice',

  /** The standing line under the series name. */
  credentials: ['Engineering Portfolio', '8 Years in Mobile Development'],

  /** Default language for new Code layouts. */
  defaultLanguage: 'python' as SupportedLanguage,
} as const;

export type Brand = typeof BRAND;
