import type { Lang } from '../i18n/ui';

export interface LibraryEntry {
  type: 'paper' | 'book' | 'docs';
  title: string;
  author?: string;
  year?: string;
  status?: 'reading' | 'finished' | 'reference';
  note: Record<Lang, string>;
  href?: string;
}

// Add papers, books, and technical documents here. They will appear in the Library.
export const libraryEntries: LibraryEntry[] = [];
