// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Your domain. Used for RSS links and canonical URLs.
  site: 'https://pana.wang',
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: {
      // Every page lives under /en/ or /zh/. The root page picks one.
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
