// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // ⚠️ Troque pelo domínio real antes do deploy na Vercel
  site: 'https://blog-renda-extra.vercel.app',

  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.endsWith('/obrigado/'),
    }),
  ],

  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
