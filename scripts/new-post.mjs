// Usage: npm run new -- <slug> [thought|note] [en|zh]
// Example: npm run new -- my-first-post note zh
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const [slug, kind = 'thought', lang = 'en'] = process.argv.slice(2);
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Give a slug made of lowercase letters, digits and dashes, e.g. npm run new -- my-first-post');
  process.exit(1);
}
const dir = `src/content/posts/${lang}`;
const file = `${dir}/${slug}.md`;
if (existsSync(file)) { console.error(`${file} already exists`); process.exit(1); }
mkdirSync(dir, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
writeFileSync(file, `---\ntitle: ''\ndate: ${today}\nkind: ${kind}\ntags: []\nsummary: ''\ndraft: true\n---\n\n`);
console.log(`Created ${file} (draft: true). Set draft to false when it's ready.`);
