// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://siddhantpathakk.com',
  integrations: [sitemap()],
  // Keep old URLs working: research is a folder under projects, the rest is on the resume.
  redirects: {
    '/research': '/projects/tagon/',
    '/skills': '/resume/#skills',
    '/achievements': '/resume/#awards',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
