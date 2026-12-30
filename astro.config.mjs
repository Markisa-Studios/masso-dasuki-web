import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://masso.markisa.app',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  redirects: {
    '/services': '/studio/',
    '/services/': '/studio/',
    '/services/backend-engineering/': '/studio/',
    '/services/ai-automation/': '/studio/',
    '/services/business-systems/': '/studio/',
    '/services/legacy-modernisation/': '/studio/',
    '/services/legacy-modernization/': '/studio/',
    '/services/api-development-integration/': '/studio/',
    '/services/custom-software-engineering/': '/studio/',
    '/pricing': '/studio/',
    '/pricing/': '/studio/',
    '/case-studies': '/projects/',
    '/case-studies/': '/projects/',
  },
});
