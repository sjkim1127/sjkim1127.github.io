import type { Lang } from '../i18n/ui';

export interface MusicEntry {
  type: 'album' | 'artist' | 'track';
  title: string;
  artist?: string;
  year?: string;
  note: Record<Lang, string>;
  href?: string;
}

// Add favorite albums, artists, and tracks here. They will appear in the Music Room.
export const musicEntries: MusicEntry[] = [];
