import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// SITE and BASE_PATH are set by the deploy workflow from GitHub Pages' own settings, so the
// build matches wherever Pages serves it: a custom domain (no base path) or the default
// https://<account>.github.io/<repo>/ address. Locally they default to the root.
const site = process.env.SITE || 'https://renotesting.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  // Used for canonical and Open Graph URLs.
  site,
  base,
  output: 'static',
  outDir: 'dist',
  publicDir: 'static',
  srcDir: 'src',
  compressHTML: true,
  integrations: [preact()],
  vite: {
    optimizeDeps: {
      // @preact/preset-vite sets automatic JSX for Vite's dependency scan but not the import
      // source, so the scan looks for react/jsx-dev-runtime and skips pre-bundling.
      rolldownOptions: {
        transform: {
          jsx: { runtime: 'automatic', importSource: 'preact' }
        }
      }
    }
  },
  server: {
    port: 4321
  }
});
