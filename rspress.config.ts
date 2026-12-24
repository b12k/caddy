import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/',
  description: 'The missing NPM wrapper for Caddy',
  root: 'docs',
  siteOrigin: 'https://caddy.b12k.com',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/caddy', icon: 'github', mode: 'link' }] },
  title: 'Caddy npm wrapper',
});
