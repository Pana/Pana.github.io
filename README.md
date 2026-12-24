# [Pana](https://pana.wang)

**Do Something When You Are Young !**

Pana's personal blog: thoughts and notes in English and Chinese, built with [Astro](https://astro.build).
It is a static site, so it can be hosted for free on Cloudflare Pages or GitHub Pages.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
npm run dev        # opens http://localhost:4321
```

`npm run build` writes the finished site to `dist/`, and `npm run preview` serves that folder.

## Add a post

Posts are Markdown files in `src/content/posts/en/` (English) and `src/content/posts/zh/` (Chinese).
The same file name in both folders makes the two language versions of one post.

```bash
npm run new -- my-first-post thought en   # a longer essay in English
npm run new -- my-first-post thought zh   # its Chinese version
npm run new -- a-small-idea note zh       # a short note in Chinese
```

This creates a file with `draft: true`. Write the post, then set `draft: false`.

Front matter:

```yaml
---
title: 'What auditing a Rust node client taught me'
date: 2026-12-10
kind: thought            # thought = essay, note = short note
tags: [rust, security]
summary: One or two lines. Shown under notes in the list, and in RSS.
cover: /images/my-cover.jpg   # optional, put the file in public/images/
draft: false
---
```

If a post exists in only one language, the other language's site still lists it and shows it with a one-line note saying it hasn't been translated yet.

The site starts with no posts. The first file you add shows up on the home page.

## Change the site itself

- `src/site.config.ts`: name, tagline, headline video, links and optional home page topic tags (none for now).
- `src/content/about/en.md` and `zh.md`: the About page text (empty for now; the page shows only the links until you write it).
- `src/i18n/ui.ts`: every interface word in both languages, and an optional intro line under the video (empty for now).
- `src/styles/global.css`: colors (light and dark), fonts and spacing.
- `public/images/headline-poster.svg`: the still picture shown before the video plays.

### The headline video

The home page's first screen is the full-screen ISS space timelapse from the old pana.wang home page (`headline.video` in `src/site.config.ts`), with the name, tagline, sound button and menu on it. The writing starts when you scroll down. The video plays muted on a loop, with the still picture shown while it loads. Readers who turn on "reduce motion" see the still picture. Set `video` to `''` to use the picture only.

## What's where

| Address | Page |
| --- | --- |
| `/` | Sends readers to `/zh/` or `/en/` by their browser language |
| `/en/`, `/zh/` | Home: headline, intro, all posts by year |
| `/en/thoughts/`, `/en/notes/` | Only essays, or only notes |
| `/en/posts/<file-name>/` | One post |
| `/en/tags/`, `/en/tags/<tag>/` | Tags |
| `/en/about/` | About |
| `/en/rss.xml`, `/zh/rss.xml` | RSS feed for each language |

## Deploy to pana.wang

This repository is published by GitHub Pages at pana.wang. `public/CNAME` keeps the custom domain.

The site is built by `.github/workflows/deploy.yml` on every push to `master`. Before the first deploy, open the repository's Settings > Pages and set **Source** to **GitHub Actions**. Until that is set, Pages keeps serving the old one-page site from the top of `master` (see below), so nothing breaks, but the new blog doesn't show either.

Order that keeps pana.wang working:

1. Settings > Pages > Source: GitHub Actions. Check that the custom domain still says `pana.wang`.
2. In the Actions tab, run "Deploy to GitHub Pages" (or push any change to `master`).
3. Open pana.wang and check the home page and the language switch.

To undo, revert the merge on `master` and set Source back to "Deploy from a branch" (`master`, `/ (root)`).

## The old home page

The previous one-page site is kept so nothing is lost. Its `index.html` and `assets/` stay at the top of the repository: while Pages is still set to "Deploy from a branch", Pages keeps serving that old page, so the live site never breaks during the switch. Once Source is GitHub Actions, only the Astro build in `dist/` is deployed and these files are ignored. The rest of the old site (Grunt build, dev page, notes) is in `legacy/`.

Its name, tagline, GitHub link, the ISS space video, the 4 to 232 second loop and the sound button now live on the new home page, whose first screen is the same full-screen video.
