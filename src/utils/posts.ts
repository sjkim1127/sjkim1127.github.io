import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import type { Section } from '../data/sections';

export type BlogPost = CollectionEntry<'blog'>;

export function getPostLang(post: BlogPost): Lang {
  return post.data.lang;
}

export function getPostSlug(post: BlogPost): string {
  return post.id.split('/').slice(1).join('/');
}

export function getPostPath(post: BlogPost): string {
  return `/${post.data.lang}/${post.data.category}/${getPostSlug(post)}/`;
}

export async function getPublishedPosts(lang?: Lang, category?: Section): Promise<BlogPost[]> {
  const posts = await getCollection(
    'blog',
    (post) =>
      !post.data.draft &&
      (lang === undefined || post.data.lang === lang) &&
      (category === undefined || post.data.category === category),
  );

  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function findTranslation(posts: BlogPost[], post: BlogPost, lang: Lang): BlogPost | undefined {
  return posts.find(
    (candidate) =>
      candidate.data.lang === lang &&
      candidate.id !== post.id &&
      candidate.data.translationKey === post.data.translationKey,
  );
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
