// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: set PUBLIC_SITE_URL to the real domain once it is known.
const site = process.env.PUBLIC_SITE_URL || 'https://exopy.example';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  // Accept any Host header (tunnels, LAN, reverse proxies) in dev and preview.
  server: { allowedHosts: true },
  vite: {
    server: { allowedHosts: true },
    preview: { allowedHosts: true },
  },
});
