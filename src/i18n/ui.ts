export const languages = { en: 'EN', zh: '中文' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'en';

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'zh' : 'en';
}

export const ui = {
  en: {
    intro:
      'I build developer tools for blockchains, audit Rust node code, and write here about Rust, security and AI agents.',
    topics: 'Topics',
    thoughts: 'Thoughts',
    notes: 'Notes',
    about: 'About',
    thoughtsDesc: 'Longer essays, written slowly.',
    notesDesc: 'Short ideas and things I learned.',
    thought: 'Thought',
    note: 'Note',
    back: '← All writing',
    minRead: 'min read',
    readOther: 'Read this in 中文',
    onlyIn: 'This post is only in Chinese for now.',
    newer: 'Newer',
    older: 'Older',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    toWriting: 'Go to the writing',
    unmute: 'Turn sound on (M)',
    mute: 'Turn sound off (M)',
    tags: 'Tags',
    tagged: 'Posts tagged',
    allTags: 'All tags',
    other: '中文',
    footer: 'English / 中文',
    notFound: 'Page not found',
    notFoundText: 'This page does not exist. Try the home page.',
    rssDesc: 'Thoughts and notes by Pana.',
  },
  zh: {
    intro: '我为区块链开发者做工具，审计 Rust 节点代码，也在这里写关于 Rust、安全和 AI Agent 的想法与笔记。',
    topics: '话题',
    thoughts: '想法',
    notes: '笔记',
    about: '关于',
    thoughtsDesc: '较长的文章，慢慢写。',
    notesDesc: '简短的想法和学到的东西。',
    thought: '想法',
    note: '笔记',
    back: '← 全部文章',
    minRead: '分钟阅读',
    readOther: 'Read this in English',
    onlyIn: '这篇暂时只有英文版。',
    newer: '较新',
    older: '较早',
    themeToLight: '切换到浅色模式',
    themeToDark: '切换到深色模式',
    toWriting: '跳到文章',
    unmute: '打开声音 (M)',
    mute: '关闭声音 (M)',
    tags: '标签',
    tagged: '标签',
    allTags: '全部标签',
    other: 'English',
    footer: 'English / 中文',
    notFound: '页面不存在',
    notFoundText: '找不到这个页面，回首页看看吧。',
    rssDesc: 'Pana 的想法和笔记。',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function shortDate(d: Date, lang: Lang) {
  const m = d.getUTCMonth();
  const day = d.getUTCDate();
  return lang === 'zh' ? `${m + 1}月${day}日` : `${MON[m]} ${String(day).padStart(2, '0')}`;
}

export function longDate(d: Date, lang: Lang) {
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth();
  const day = d.getUTCDate();
  return lang === 'zh' ? `${y}年${m + 1}月${day}日` : `${MON[m]} ${day}, ${y}`;
}

/** Swap the /en/ or /zh/ prefix of a path. */
export function swapLang(path: string, to: Lang) {
  return path.replace(/^\/(en|zh)(?=\/|$)/, `/${to}`);
}
