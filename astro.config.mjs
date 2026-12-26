import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aupothamois.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
