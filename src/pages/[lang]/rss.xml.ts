import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../../lib/posts';
import { langs, t, type Lang } from '../../i18n/ui';
import { site } from '../../site.config';

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const posts = await getPosts(lang);
  return rss({
    title: `${site.name}${lang === 'zh' ? '（中文）' : ''}`,
    description: t(lang).rssDesc,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.entry.data.title,
      pubDate: p.entry.data.date,
      description: p.entry.data.summary,
      categories: p.entry.data.tags,
      link: `/${lang}/posts/${p.slug}/`,
    })),
    customData: `<language>${lang === 'zh' ? 'zh-cn' : 'en'}</language>`,
  });
}
