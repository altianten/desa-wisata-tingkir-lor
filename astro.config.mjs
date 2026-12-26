import { defineConfig } from 'astro/config';

// Alamat lengkap situs, boleh berisi subfolder: https://nama.github.io/web-desa/
const siteUrl = new URL(process.env.SITE_URL ?? 'http://localhost:4321/');

export default defineConfig({
  site: siteUrl.origin,
  base: siteUrl.pathname,
  trailingSlash: 'always',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
