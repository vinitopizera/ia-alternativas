import { defineConfig } from 'astro/config';

// IMPORTANTE: troque "site" pelo seu domínio real quando tiver.
// Por enquanto use a URL .pages.dev que o Cloudflare te der.
export default defineConfig({
  site: 'https://ia-alternativas.pages.dev',
  trailingSlash: 'ignore',
});
