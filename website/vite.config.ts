import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PAGES, SITE_URL, type PageMeta } from './data/pageMeta';

const esc = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The <head> tags that make up one page's link preview. */
const previewTags = (p: PageMeta) => {
  const url = p.route ? `${SITE_URL}/${p.route}` : `${SITE_URL}/`;
  const image = `${SITE_URL}/assets/og/${p.image}`;
  return [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Zhudiyo" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(p.shareTitle)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.shareTitle)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ');
};

const PREVIEW_BLOCK = /<!-- preview:start -->[\s\S]*?<!-- preview:end -->/;
const withPreview = (html: string, p: PageMeta) =>
  // A function, so a `$` in a title or description is never read as a replacement pattern.
  html.replace(PREVIEW_BLOCK, () => `<!-- preview:start -->\n    ${previewTags(p)}\n    <!-- preview:end -->`);

/**
 * Link previews per page. index.html carries a marked block in its <head>;
 * this fills it with the home page's tags, then, after a build, writes
 * dist/<route>/index.html for every other page with that page's tags.
 * vercel.json points each route at its own file.
 */
const pagePreviews = (): Plugin => {
  let outDir = 'dist';
  let building = false;
  return {
    name: 'page-previews',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      building = config.command === 'build';
    },
    transformIndexHtml(html) {
      if (!PREVIEW_BLOCK.test(html)) {
        throw new Error('index.html is missing the <!-- preview:start/end --> block');
      }
      return withPreview(html, PAGES[0]);
    },
    closeBundle() {
      if (!building) return;
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const html = fs.readFileSync(indexPath, 'utf8');
      for (const p of PAGES.filter((x) => x.route)) {
        const dir = path.join(outDir, p.route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), withPreview(html, p));
      }
    },
  };
};

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), pagePreviews()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
