import { getCollection, type CollectionEntry } from 'astro:content';
import { otherLang, type Lang } from '../i18n/ui';

export type Post = {
  slug: string;
  entry: CollectionEntry<'posts'>;
  /** Language the shown text is written in. */
  contentLang: Lang;
  /** True when this language has no version and we show the other one. */
  isFallback: boolean;
  /** True when a version exists in the other language too. */
  hasTranslation: boolean;
};

function split(id: string): { lang: Lang; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}

let cache: CollectionEntry<'posts'>[] | undefined;
async function all() {
  cache ??= await getCollection('posts', ({ data }) => !data.draft);
  return cache;
}

/** Every post for one language, newest first. Falls back to the other language's version. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const bySlug = new Map<string, Partial<Record<Lang, CollectionEntry<'posts'>>>>();
  for (const e of await all()) {
    const { lang: l, slug } = split(e.id);
    bySlug.set(slug, { ...bySlug.get(slug), [l]: e });
  }
  const out: Post[] = [];
  for (const [slug, versions] of bySlug) {
    const own = versions[lang];
    const other = versions[otherLang(lang)];
    const entry = own ?? other!;
    out.push({
      slug,
      entry,
      contentLang: own ? lang : otherLang(lang),
      isFallback: !own,
      hasTranslation: !!own && !!other,
    });
  }
  return out.sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
}

export function groupByYear(posts: Post[]) {
  const years: { year: string; posts: Post[] }[] = [];
  for (const p of posts) {
    const y = String(p.entry.data.date.getUTCFullYear());
    const last = years[years.length - 1];
    if (last && last.year === y) last.posts.push(p);
    else years.push({ year: y, posts: [p] });
  }
  return years;
}

/** Minutes to read: about 220 English words or 400 Chinese characters a minute. */
export function readingMinutes(body = '') {
  const cjk = (body.match(/[\u3400-\u9fff]/g) ?? []).length;
  const words = body.replace(/[\u3400-\u9fff]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 400 + words / 220));
}

export function slugifyTag(tag: string) {
  return encodeURIComponent(tag.toLowerCase());
}
