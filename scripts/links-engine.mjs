import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function fileToRoute(file) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  return '/' + rel.replace(/\/index\.html$/, '/');
}

const files = walkHtml(DIST);
const validRoutes = new Set(files.map(fileToRoute));
const edges = [];
const inboundCounts = new Map();
const outboundCounts = new Map();
for (const r of validRoutes) {
  inboundCounts.set(r, 0);
  outboundCounts.set(r, 0);
}

const brokenLinks = [];

for (const file of files) {
  const from = fileToRoute(file);
  if (from === '/404.html') continue;
  const html = fs.readFileSync(file, 'utf8');
  const seenTargets = new Set();
  const re = /<a\s+[^>]*href="(\/[^"#?]*)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    let target = m[1];
    if (target.startsWith('/_astro/') || target.startsWith('/pagefind/') || target.endsWith('.svg') || target.endsWith('.xml')) continue;
    if (target !== '/' && !target.endsWith('/') && !target.endsWith('.html')) target += '/';
    const anchor = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!validRoutes.has(target)) {
      brokenLinks.push({ from, target, anchor });
      continue;
    }
    if (target === from || seenTargets.has(target)) continue;
    seenTargets.add(target);
    edges.push({ from, to: target, anchor });
    outboundCounts.set(from, (outboundCounts.get(from) || 0) + 1);
    inboundCounts.set(target, (inboundCounts.get(target) || 0) + 1);
  }
}

const orphans = [...validRoutes].filter((r) => r !== '/' && r !== '/404.html' && (inboundCounts.get(r) || 0) === 0);

const graph = {
  site: 'jichangking.blog',
  generatedAt: '2026-12-25',
  totalPages: validRoutes.size - 1,
  totalUniqueEdges: edges.length,
  brokenCount: brokenLinks.length,
  orphanCount: orphans.length,
  orphans,
  brokenLinks,
  edges,
};

fs.writeFileSync(path.join(ROOT, 'INTERNAL-LINK-GRAPH.json'), JSON.stringify(graph, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(ROOT, 'internal-link-map.json'), JSON.stringify(graph, null, 2) + '\n', 'utf8');

const pillarRoutes = ['/find/best/', '/ranking/overall/', '/brands/trusted-cloud/', '/network/iepl/', '/guides/beginner/', '/coupons/', '/compare/'];
const pillarCsv = [
  'pillarUrl,inboundLinks,outboundLinks,status',
  ...pillarRoutes.map((p) => `${p},${inboundCounts.get(p) || 0},${outboundCounts.get(p) || 0},${(inboundCounts.get(p) || 0) > 0 ? 'CONNECTED' : 'ORPHAN'}`),
].join('\n');
fs.writeFileSync(path.join(ROOT, 'PILLAR-LINK-REPORT.csv'), pillarCsv + '\n', 'utf8');
fs.writeFileSync(path.join(ROOT, 'INTERNAL-LINK-OPPORTUNITIES.csv'), 'sourceUrl,targetUrl,reason,priority\n', 'utf8');

if (brokenLinks.length > 0 || orphans.length > 0) {
  console.error('LINKS AUDIT FAILED:', { brokenCount: brokenLinks.length, orphanCount: orphans.length, brokenLinks: brokenLinks.slice(0, 10), orphans });
  process.exit(1);
}

console.log(`LINKS AUDIT PASS: ${validRoutes.size - 1} indexable pages, ${edges.length} unique internal link edges, 0 broken links, 0 orphan pages.`);
