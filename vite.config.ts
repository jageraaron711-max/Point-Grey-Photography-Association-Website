import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';
import {injectSeoIntoHtml, resolveRouteSeo} from './src/utils/seo.ts';
import {getAllStaticHtmlRoutes} from './src/utils/staticRoutes.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const PRODUCTION_ORIGIN = 'https://pgpa.netlify.app';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and emits per-route static HTML + 404.html
      // so direct loads and refreshes on Netlify resolve with accurate route SEO
      // while preserving real HTTP 404 responses for unknown paths.
      {
        name: 'copy-assets-and-generate-static-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const baseIndexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) {
            return;
          }
          const templateHtml = fs.readFileSync(baseIndexPath, 'utf-8');

          for (const routePath of getAllStaticHtmlRoutes()) {
            const seoMeta = resolveRouteSeo({
              pathname: routePath,
              lang: 'en',
              origin: PRODUCTION_ORIGIN,
            });
            const routeHtml = injectSeoIntoHtml(templateHtml, seoMeta);
            if (routePath === '/') {
              fs.writeFileSync(baseIndexPath, routeHtml, 'utf-8');
            } else {
              const targetDir = path.join(distDir, routePath.replace(/^\/+/, ''));
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf-8');
            }
          }

          // Emit dist/404.html so Netlify serves real HTTP 404 for unknown routes
          const notFoundSeo = resolveRouteSeo({
            pathname: '/404',
            lang: 'en',
            origin: PRODUCTION_ORIGIN,
          });
          fs.writeFileSync(
            path.join(distDir, '404.html'),
            injectSeoIntoHtml(templateHtml, notFoundSeo),
            'utf-8',
          );
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
