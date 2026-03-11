import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://cygnetinstitute.org',
  output: 'hybrid',
  adapter: netlify(),
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      customPages: [
        'https://cygnetinstitute.org/',
        'https://cygnetinstitute.org/veterans-training',
        'https://cygnetinstitute.org/three-pillars-lqfm',
        'https://cygnetinstitute.org/lqfm-process',
        'https://cygnetinstitute.org/lqfa-pathway',
        'https://cygnetinstitute.org/workshops',
        'https://cygnetinstitute.org/donate',
        'https://cygnetinstitute.org/about',
        'https://cygnetinstitute.org/who-we-serve',
        'https://cygnetinstitute.org/resources',
        'https://cygnetinstitute.org/contact',
        'https://cygnetinstitute.org/faq',
      ],
    }),
  ],
  vite: {
    envPrefix: 'PUBLIC_',
  },
});
