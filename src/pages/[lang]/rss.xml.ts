import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { languages, ui, type Lang } from '../../i18n/ui';
import { getPostPath, getPublishedPosts } from '../../utils/posts';

export function getStaticPaths() {
  return (Object.keys(languages) as Lang[]).map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const t = ui[lang];
  const posts = await getPublishedPosts(lang);

  return rss({
    title: `${t.siteTitle} (${lang})`,
    description: t.siteDescription,
    site: context.site ?? 'https://sjkim1127.dev',
    customData: `<language>${lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: getPostPath(post),
    })),
  });
}
