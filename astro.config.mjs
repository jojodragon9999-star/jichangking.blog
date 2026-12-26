import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

function buildLastmodMap() {
  const map = new Map();
  const root = process.cwd();

  // Brand detail pages from unified brand database
  const brandsFile = path.join(root, 'src/data/brands/index.json');
  if (fs.existsSync(brandsFile)) {
    const brands = JSON.parse(fs.readFileSync(brandsFile, 'utf8'));
    for (const b of brands) {
      const dateStr = b.lastUpdated || b.checkedAt;
      if (dateStr) {
        map.set(`https://jichangking.blog/brands/${b.slug}/`, `${dateStr}T00:00:00.000Z`);
      }
    }
  }

  // Markdown content articles from frontmatter updatedAt
  const articlesRoot = path.join(root, 'src/content/articles');
  function walkMd(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkMd(full);
      else if (entry.name.endsWith('.md')) {
        const rel = path.relative(articlesRoot, full).replace(/\\/g, '/').replace(/\.md$/, '');
        const raw = fs.readFileSync(full, 'utf8');
        const m = raw.match(/updatedAt:\s*['"]?(\d{4}-\d{2}-\d{2})['"]?/);
        if (m) {
          map.set(`https://jichangking.blog/${rel}/`, `${m[1]}T00:00:00.000Z`);
        }
      }
    }
  }
  walkMd(articlesRoot);

  // Key data-driven pages use file mtime ISO date
  const pageFiles = [
    ['/', 'src/pages/index.astro'],
    ['/brands/', 'src/data/brands/index.json'],
    ['/compare/', 'src/pages/compare/index.astro'],
    ['/compare/trusted-cloud-vs-weifeng/', 'src/data/comparisonPairs.ts'],
    ['/compare/trusted-cloud-vs-muwang/', 'src/data/comparisonPairs.ts'],
    ['/compare/trusted-cloud-vs-feimao/', 'src/data/comparisonPairs.ts'],
    ['/compare/trusted-cloud-vs-dalaoyun/', 'src/data/comparisonPairs.ts'],
    ['/coupons/', 'src/data/coupons/index.json'],
    ['/coupons/trusted-cloud/', 'src/pages/coupons/[slug].astro'],
    ['/coupons/brands/', 'src/data/coupons/index.json'],
    ['/ranking/', 'src/data/rankings.json'],
    ['/ranking/overall/', 'src/pages/ranking/[category].astro'],
    ['/ranking/value/', 'src/pages/ranking/[category].astro'],
    ['/ranking/cheap/', 'src/pages/ranking/[category].astro'],
    ['/ranking/premium/', 'src/pages/ranking/[category].astro'],
    ['/ranking/traffic/', 'src/pages/ranking/[category].astro'],
    ['/ranking/annual/', 'src/pages/ranking/[category].astro'],
    ['/tools/', 'src/pages/tools/index.astro'],
    ['/research/', 'src/pages/research/index.astro'],
  ];
  for (const [route, relFile] of pageFiles) {
    const abs = path.join(root, relFile);
    if (fs.existsSync(abs)) {
      map.set(`https://jichangking.blog${route}`, fs.statSync(abs).mtime.toISOString());
    }
  }

  return map;
}

const lastmodMap = buildLastmodMap();

export default defineConfig({
  site: 'https://jichangking.blog',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/search-debug'),
      serialize(item) {
        const lm = lastmodMap.get(item.url);
        if (lm) item.lastmod = lm;
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
  build: {
    format: 'directory',
    assets: '_astro',
  },
});
