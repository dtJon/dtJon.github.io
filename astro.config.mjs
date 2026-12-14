import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dtjon.github.io',
  base: '/',
  integrations: [sitemap()],
});
