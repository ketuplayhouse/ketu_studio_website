// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ketuplayhouse.com',
  // Keep the URLs the stores and search engines already know (privacy-policy.html, about.html...).
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
});
