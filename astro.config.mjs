import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/lib/site.ts';
import { thinSizeSlugs } from './src/lib/data.ts';

const thin = thinSizeSlugs();

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap({ lastmod: new Date(), filter: (page) => !page.includes('/404') && !thin.has(page.match(/\/sizes\/([^/]+)\/$/)?.[1] ?? '') })],
});
