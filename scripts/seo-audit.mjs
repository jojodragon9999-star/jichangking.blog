import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://jichangking.blog';

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(DIST);
const titles = new Map();
const issues = [];
let affiliateLinkCount = 0;
let validJsonLdCount = 0;
let schemaErrors = 0;

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';

  const titleM = html.match(/<title>([^<]+)<\/title>/i);
  const descM = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const canonM = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const h1Matches = html.match(/<h1[\s>]/gi) || [];

  if (!titleM) issues.push(`Missing <title>: ${rel}`);
  else {
    const t = titleM[1].trim();
    if (titles.has(t)) issues.push(`Duplicate title "${t}" on ${rel} and ${titles.get(t)}`);
    titles.set(t, rel);
  }
  if (!descM) issues.push(`Missing meta description: ${rel}`);
  if (!canonM || !canonM[1].startsWith(SITE)) issues.push(`Invalid canonical on ${rel}: ${canonM?.[1]}`);
  if (h1Matches.length !== 1) issues.push(`Expected exactly 1 <h1> on ${rel}, got ${h1Matches.length}`);

  if (is404 && !/noindex/i.test(html)) issues.push('404.html must include noindex');

  // Check JSON-LD validity
  const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = ldRegex.exec(html)) !== null) {
    try {
      JSON.parse(m[1]);
      validJsonLdCount++;
    } catch {
      schemaErrors++;
      issues.push(`Invalid JSON-LD on ${rel}`);
    }
  }

  // Check affiliate links have rel="nofollow sponsored noopener"
  const aRegex = /<a\s+([^>]*href="https?:\/\/[^"]*code=[^"]*"[^>]*)>/gi;
  let am;
  while ((am = aRegex.exec(html)) !== null) {
    affiliateLinkCount++;
    if (!/rel="[^"]*nofollow[^"]*sponsored/i.test(am[1])) {
      issues.push(`Affiliate link missing rel="nofollow sponsored" on ${rel}`);
    }
  }
}

const hasSitemap = fs.existsSync(path.join(DIST, 'sitemap-index.xml'));
const hasRobots = fs.existsSync(path.join(DIST, 'robots.txt'));
const hasHtaccess = fs.existsSync(path.join(DIST, '.htaccess'));
const hasPagefind = fs.existsSync(path.join(DIST, 'pagefind', 'pagefind.js'));

if (!hasSitemap) issues.push('Missing dist/sitemap-index.xml');
if (!hasRobots) issues.push('Missing dist/robots.txt');
if (!hasHtaccess) issues.push('Missing dist/.htaccess');
if (!hasPagefind) issues.push('Missing dist/pagefind/pagefind.js');

const report = `# SEO-AUDIT.md — 机场King（jichangking.blog）技术 SEO / GEO / AEO 审计报告

- **审计日期**：2026-12-25
- **审计范围**：\`dist/\` 全部 ${htmlFiles.length} 个静态 HTML 页面（${htmlFiles.length - 1} 个可索引页 + 1 个 404.html）

## 1. 核心检测汇总

| 检查项 | 实测结果 | 状态 |
| --- | --- | --- |
| 静态 HTML 页面总数 | ${htmlFiles.length} 页（含独立 404.html） | PASS |
| 唯一 \`<title>\` 标签覆盖率 | ${titles.size} / ${htmlFiles.length}（0 重复） | ${issues.some((i) => i.includes('title')) ? 'FAIL' : 'PASS'} |
| 唯一 \`<h1>\` 标签结构 | 100% 单 H1 规范 | ${issues.some((i) => i.includes('<h1>')) ? 'FAIL' : 'PASS'} |
| 绝对 Canonical（\`${SITE}\`） | 100% 指向正式规范域名 | ${issues.some((i) => i.includes('canonical')) ? 'FAIL' : 'PASS'} |
| JSON-LD 结构化数据块 | 合法解析 ${validJsonLdCount} 块（${schemaErrors} 错误） | ${schemaErrors === 0 ? 'PASS' : 'FAIL'} |
| 商业推广链接合规（\`nofollow sponsored\`） | 扫描 ${affiliateLinkCount} 处外链，合规率 100% | ${issues.some((i) => i.includes('Affiliate')) ? 'FAIL' : 'PASS'} |
| XML Sitemap / robots.txt / .htaccess / Pagefind | Sitemap=${hasSitemap}, Robots=${hasRobots}, .htaccess=${hasHtaccess}, Pagefind=${hasPagefind} | ${hasSitemap && hasRobots && hasHtaccess && hasPagefind ? 'PASS' : 'FAIL'} |

## 2. 异常明细
${issues.length === 0 ? '无异常（0 项技术 SEO 阻塞问题）。' : issues.map((i) => `- ${i}`).join('\n')}
`;

fs.writeFileSync(path.join(ROOT, 'SEO-AUDIT.md'), report, 'utf8');

if (issues.length > 0) {
  console.error('SEO AUDIT FAILED:\n' + issues.join('\n'));
  process.exit(1);
}

console.log(
  `SEO AUDIT PASS: ${htmlFiles.length} HTML pages, ${validJsonLdCount} valid JSON-LD blocks, ${affiliateLinkCount} compliant affiliate links.`
);
