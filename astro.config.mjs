// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // On Netlify the URL variable holds the site address; elsewhere (GitHub Pages) the fixed one.
  site: process.env.URL ?? 'https://zozo111123.github.io',
});
