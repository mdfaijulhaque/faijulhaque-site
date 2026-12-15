import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Your live address. Change it only if your domain changes.
export default defineConfig({
  site: 'https://faijulhaque.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
  build: { format: 'directory' },
});
