import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/caddy/',
  description: 'The missing NPM wrapper for Caddy',
  root: 'docs',
  siteOrigin: 'https://b12k.github.io',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/caddy', icon: 'github', mode: 'link' }] },
  title: 'Caddy npm wrapper',
});
