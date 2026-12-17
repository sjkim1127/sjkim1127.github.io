import type { Lang } from '../i18n/ui';

export interface FavoriteLink {
  name: string;
  href: string;
  description: Record<Lang, string>;
}

// Add favorite sites and people here. Each item appears on the Links page.
export const favoriteLinks: FavoriteLink[] = [];
