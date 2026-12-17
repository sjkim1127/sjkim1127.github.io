import type { Lang } from '../i18n/ui';

export interface ShrineEntry {
  title: Record<Lang, string>;
  subtitle?: Record<Lang, string>;
  description: Record<Lang, string>;
  accent?: string;
  href?: string;
}

// Add dedicated shrines for favorite works, ideas, and obsessions here.
export const shrines: ShrineEntry[] = [];
