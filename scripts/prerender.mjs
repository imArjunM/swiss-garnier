/**
 * Prerenders every route of the production build to static HTML so search engines and
 * link previews receive full content. Run after `npm run build`:  npm run prerender
 * Requires: npx playwright install chromium (one-time).
 */
import { spawn } from 'node:child_process';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright';

const SITE = process.env.VITE_SITE_URL || 'https://swissgarnier.com';
const ROUTES = ['/', '/about', '/expertise', '/pharmaceuticals', '/nutraceuticals', '/research-development', '/manufacturing',
  '/manufacturing/plant-1', '/manufacturing/plant-2', '/manufacturing/plant-3', '/manufacturing/plant-4',
  '/quality', '/global-presence', '/csr-esg', '/resources', '/contact'];
const PORT = 4179;

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 2500));
const browser = await chromium.launch();
const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
const template = await readFile('dist/index.html', 'utf8');
try {
  for (const route of ROUTES) {
    const page = await ctx.newPage();
    await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);
    const { root, title, description } = await page.evaluate(() => {
      document.querySelectorAll('canvas, .loader, .cursor, .wipe, .wipe-label').forEach(n => n.remove());
      return { root: document.getElementById('root').innerHTML, title: document.title, description: document.querySelector('meta[name=description]')?.getAttribute('content') ?? '' };
    });
    const url = SITE.replace(/\/$/, '') + route;
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${description.replace(/"/g, '&quot;')}"`)
      .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`)
      .replace('<div id="root"></div>', `<div id="root">${root}</div>`);
    const out = route === '/' ? 'dist/index.html' : join('dist', route, 'index.html');
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html);
    console.log('prerendered', route);
    await page.close();
  }
  const today = new Date().toISOString().slice(0, 10);
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map(r => `  <url><loc>${SITE.replace(/\/$/, '')}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : r.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
  console.log('sitemap written');
} finally { await browser.close(); server.kill(); }
