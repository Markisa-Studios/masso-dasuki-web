import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://masso.markisa.app',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  // Legacy route redirects live in public/_redirects (Cloudflare edge rules).
  // Do not add Astro `redirects` here: the Cloudflare adapter appends them to
  // the same _redirects file, and paired "/path" + "/path/" keys are rejected
  // as duplicate rules by Cloudflare.
});
