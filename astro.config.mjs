import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.grownest.pro',
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets/_build', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
