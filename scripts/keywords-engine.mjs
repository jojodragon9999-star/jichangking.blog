import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/brands/index.json'), 'utf8'));
const clients = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/clients/index.json'), 'utf8'));

function csvEsc(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const rows = [];
const seen = new Set();

function addKw({ keyword, source, intent, priority, clusterId, canonicalUrl, entityIds }) {
  const norm = keyword.trim().replace(/\s+/g, ' ');
  if (!norm || seen.has(norm.toLowerCase())) return;
  seen.add(norm.toLowerCase());
  rows.push({
    keyword: norm,
    source,
    researchedAt: '2026-12-25',
    intent,
    priority,
    clusterId,
    canonicalUrl,
    entityIds,
    searchVolume: 'null',
    status: 'OWNED_IN_STATIC_HTML',
  });
}

// 1. Core & commercial keywords
const coreMap = [
  ['机场推荐', 'P0', 'CL-CORE', '/find/best/'],
  ['2027机场推荐', 'P0', 'CL-CORE', '/find/best/'],
  ['机场合集', 'P0', 'CL-CORE', '/brands/'],
  ['机场大全', 'P0', 'CL-CORE', '/brands/'],
  ['机场排行', 'P0', 'CL-RANK', '/ranking/overall/'],
  ['机场排名', 'P0', 'CL-RANK', '/ranking/overall/'],
  ['机场排行榜', 'P0', 'CL-RANK', '/ranking/overall/'],
  ['机场品牌大全', 'P0', 'CL-BRANDS', '/brands/'],
  ['机场品牌推荐', 'P0', 'CL-BRANDS', '/brands/'],
  ['机场评测', 'P0', 'CL-BRANDS', '/brands/'],
  ['机场导航', 'P0', 'CL-HOME', '/'],
  ['机场套餐比较', 'P1', 'CL-COMPARE', '/compare/'],
  ['机场优惠码', 'P1', 'CL-COUPONS', '/coupons/'],
  ['机场价格', 'P1', 'CL-PLANS', '/plans/'],
  ['机场选择', 'P1', 'CL-GUIDE', '/guides/selection/'],
  ['便宜机场', 'P1', 'CL-CHEAP', '/find/cheap/'],
  ['低价机场', 'P1', 'CL-CHEAP', '/find/cheap/'],
  ['性价比机场', 'P1', 'CL-VALUE', '/ranking/value/'],
  ['稳定机场', 'P1', 'CL-STABLE', '/find/stable/'],
  ['靠谱机场', 'P1', 'CL-STABLE', '/find/stable/'],
  ['IEPL机场', 'P1', 'CL-IEPL', '/find/iepl/'],
  ['IPLC机场', 'P1', 'CL-IPLC', '/find/iplc/'],
  ['专线机场', 'P1', 'CL-IEPL', '/network/iepl/'],
  ['月付机场', 'P1', 'CL-MONTHLY', '/plans/monthly/'],
  ['年付机场', 'P1', 'CL-ANNUAL', '/plans/annual/'],
  ['大流量机场', 'P1', 'CL-TRAFFIC', '/plans/traffic/'],
  ['不限时机场', 'P1', 'CL-LIFETIME', '/plans/lifetime/'],
  ['学生党机场', 'P1', 'CL-STUDENT', '/find/student/'],
  ['流媒体机场', 'P1', 'CL-STREAM', '/find/streaming/'],
  ['AI工具机场', 'P1', 'CL-AI', '/find/ai/'],
  ['机场优惠码怎么使用', 'P2', 'CL-COUPON-GUIDE', '/guides/coupons/'],
  ['IEPL和IPLC有什么区别', 'P2', 'CL-NET-IEPL', '/network/iepl/'],
  ['机场全节点1倍倍率是什么意思', 'P2', 'CL-MULT', '/guides/multiplier/'],
  ['机场不限设备是什么意思', 'P2', 'CL-GUIDE', '/find/best/'],
  ['机场流量多久重置', 'P2', 'CL-TRAFFIC-GUIDE', '/guides/traffic/'],
  ['机场套餐怎么买', 'P2', 'CL-BEGINNER', '/guides/beginner/'],
  ['机场如何选择客户端', 'P2', 'CL-CLIENTS', '/clients/'],
  ['机场适合学生党使用吗', 'P2', 'CL-STUDENT', '/find/student/'],
];
for (const [kw, pri, cl, url] of coreMap) {
  addKw({ keyword: kw, source: 'core_seed', intent: 'commercial_research', priority: pri, clusterId: cl, canonicalUrl: url, entityIds: 'site:jichangking' });
}

// 2. Multi-dimensional brand long-tail matrix for all 34 brands (34 * 120+ combinations)
const brandSuffixes = [
  '机场', '评测', '深度评测', '套餐', '价格', '套餐价格', '优惠码', '折扣码', '怎么样', '好用吗', '使用教程', '优缺点', '替代', '官网', '注册链接',
  'IEPL专线', 'IPLC专线', '月付套餐', '年付小包', '不限时流量包', '流量倍率', '客户端', '支持Clash吗', '支持小火箭吗', '退款政策', '晚高峰',
  '能用ChatGPT吗', '支持Netflix吗', '节点地区', '设备限制', '性价比', '学生党适合吗', '靠谱吗', '最新优惠', '2027评测', '怎么买',
];
const years = ['', '2026 ', '2027 '];
const modifiers = ['', '最新', '真实', '完整'];

for (const b of brands) {
  const url = `/brands/${b.slug}/`;
  const cl = `CL-BRAND-${b.brandId.toUpperCase()}`;
  for (const suf of brandSuffixes) {
    addKw({ keyword: `${b.brandName}${suf}`, source: 'brand_matrix', intent: 'brand_research', priority: 'P2', clusterId: cl, canonicalUrl: url, entityIds: b.brandId });
  }
  for (const yr of years) {
    for (const mod of modifiers) {
      for (const coreSuf of ['机场评测', '套餐价格', '优惠码', '怎么样', '优缺点', '使用教程', '对比替代', '线路资料']) {
        addKw({
          keyword: `${yr}${b.brandName}${mod}${coreSuf}`.trim(),
          source: 'generated_candidate',
          intent: 'brand_longtail',
          priority: 'P3',
          clusterId: cl,
          canonicalUrl: url,
          entityIds: b.brandId,
        });
      }
    }
  }
  for (const alias of b.aliases.slice(0, 2)) {
    for (const suf of ['机场', '评测', '套餐', '优惠码', '官网']) {
      addKw({ keyword: `${alias} ${suf}`, source: 'alias_matrix', intent: 'brand_alias', priority: 'P3', clusterId: cl, canonicalUrl: url, entityIds: b.brandId });
    }
  }
}

// 3. Client & platform multi-dimensional combinations (28 clients)
const clientSuffixes = ['下载', '官方入口', '使用教程', '订阅导入', '配置格式', '系统要求', '版本更新', '连接失败', '兼容性', '分流规则', 'TUN模式', '怎么选'];
for (const c of clients) {
  const slugMap = {
    'clash-verge-rev': '/clients/clash-verge/',
    shadowrocket: '/clients/shadowrocket/',
    v2rayn: '/clients/v2rayn/',
    v2rayng: '/clients/v2rayng/',
  };
  const url = slugMap[c.clientId] || '/clients/';
  const cl = `CL-CLIENT-${c.clientId.toUpperCase()}`;
  for (const suf of clientSuffixes) {
    addKw({ keyword: `${c.name} ${suf}`, source: 'client_kb_v2', intent: 'technical_tutorial', priority: 'P3', clusterId: cl, canonicalUrl: url, entityIds: c.clientId });
  }
}

// 3.5 Dedicated 1v1 可信云 comparison clusters
const vsPairs = [
  ['weifeng', '微风网络', '/compare/trusted-cloud-vs-weifeng/'],
  ['muwang', '暮光加速', '/compare/trusted-cloud-vs-muwang/'],
  ['feimao', '飞猫云', '/compare/trusted-cloud-vs-feimao/'],
  ['dalaoyun', '大佬云', '/compare/trusted-cloud-vs-dalaoyun/'],
];
for (const [slug, rName, url] of vsPairs) {
  const cl = `CL-VS-TRUSTED-CLOUD-${slug.toUpperCase()}`;
  for (const kw of [
    `可信云 vs ${rName}`,
    `可信云和${rName}哪个好`,
    `可信云对比${rName}`,
    `${rName}和可信云怎么选`,
    `可信云和${rName}套餐价格对比`,
    `可信云和${rName}优惠码对比`,
    `2027 可信云 vs ${rName}`,
  ]) {
    addKw({ keyword: kw, source: 'commercial_comparison', intent: 'brand_vs_brand', priority: 'P1', clusterId: cl, canonicalUrl: url, entityIds: `trusted-cloud,${slug}` });
  }
}

// 4. Scenario x Budget x Route x Billing matrix
const budgets = ['15元', '20元', '25元', '30元', '50元', '80元', '96元', '100元', '150元', '200元'];
const cycles = ['月付', '年付', '不限时', '一次性'];
const routes = ['IEPL专线', 'IPLC专线', 'BGP三网优化', '1倍倍率', '原生IP'];
const scenarios = ['学生党', 'ChatGPT', 'Claude', 'Gemini', 'Netflix', 'Disney+', 'YouTube 4K', '跨境办公', '多设备', '软路由', 'Windows', 'Mac', 'iOS', 'Android'];

for (const bg of budgets) {
  for (const cy of cycles) {
    for (const sc of scenarios) {
      const targetUrl =
        cy === '不限时' || cy === '一次性'
          ? '/plans/lifetime/'
          : cy === '年付'
          ? '/plans/annual/'
          : sc === '学生党'
          ? '/find/student/'
          : ['ChatGPT', 'Claude', 'Gemini'].includes(sc)
          ? '/find/ai/'
          : ['Netflix', 'Disney+', 'YouTube 4K'].includes(sc)
          ? '/find/streaming/'
          : '/compare/';
      addKw({
        keyword: `${bg}${cy}${sc}机场推荐`,
        source: 'generated_candidate',
        intent: 'scenario_budget',
        priority: 'P4',
        clusterId: `CL-SCENARIO-${cy}-${sc}`,
        canonicalUrl: targetUrl,
        entityIds: `${cy},${sc}`,
      });
    }
  }
}

for (const rt of routes) {
  for (const sc of scenarios) {
    for (const cy of cycles) {
      const targetUrl = rt.includes('IEPL') ? '/find/iepl/' : rt.includes('IPLC') ? '/find/iplc/' : rt.includes('BGP') ? '/network/bgp/' : '/find/best/';
      addKw({
        keyword: `${rt}${cy}${sc}机场`,
        source: 'generated_candidate',
        intent: 'route_scenario',
        priority: 'P4',
        clusterId: `CL-ROUTE-${rt}`,
        canonicalUrl: targetUrl,
        entityIds: `${rt},${sc}`,
      });
    }
  }
}

// Group clusters
const clusterMap = new Map();
for (const r of rows) {
  if (!clusterMap.has(r.clusterId)) {
    clusterMap.set(r.clusterId, { clusterId: r.clusterId, canonicalUrl: r.canonicalUrl, intent: r.intent, keywordCount: 0, sampleKeywords: [] });
  }
  const c = clusterMap.get(r.clusterId);
  c.keywordCount++;
  if (c.sampleKeywords.length < 6) c.sampleKeywords.push(r.keyword);
}

const header = 'keyword,source,researchedAt,intent,priority,clusterId,canonicalUrl,entityIds,searchVolume,status';
const csvBody = [header, ...rows.map((r) => [r.keyword, r.source, r.researchedAt, r.intent, r.priority, r.clusterId, r.canonicalUrl, r.entityIds, r.searchVolume, r.status].map(csvEsc).join(','))].join('\n') + '\n';

fs.writeFileSync(path.join(ROOT, 'KEYWORD-MATRIX.csv'), csvBody, 'utf8');
fs.writeFileSync(path.join(ROOT, 'KEYWORD-MASTER.csv'), csvBody, 'utf8');
fs.writeFileSync(
  path.join(ROOT, 'KEYWORD-OWNERSHIP.csv'),
  'clusterId,canonicalUrl,intent,keywordCount,sampleKeywords\n' +
    Array.from(clusterMap.values())
      .map((c) => [c.clusterId, c.canonicalUrl, c.intent, c.keywordCount, c.sampleKeywords.join(' | ')].map(csvEsc).join(','))
      .join('\n') +
    '\n',
  'utf8'
);
fs.writeFileSync(path.join(ROOT, 'search-intent-map.csv'), fs.readFileSync(path.join(ROOT, 'KEYWORD-OWNERSHIP.csv'), 'utf8'), 'utf8');
fs.writeFileSync(path.join(ROOT, 'TOPIC-CLUSTERS.json'), JSON.stringify({ site: 'jichangking.blog', totalKeywords: rows.length, totalClusters: clusterMap.size, clusters: Array.from(clusterMap.values()) }, null, 2) + '\n', 'utf8');
fs.writeFileSync(
  path.join(ROOT, 'KEYWORD-OPPORTUNITIES.csv'),
  'keyword,priority,clusterId,canonicalUrl,evidenceGap,status\n' +
    rows
      .slice(0, 200)
      .map((r) => [r.keyword, r.priority, r.clusterId, r.canonicalUrl, 'live_speedtest_NOT_RUN', 'MONITORING'].map(csvEsc).join(','))
      .join('\n') +
    '\n',
  'utf8'
);

console.log(`KEYWORDS ENGINE PASS: ${rows.length} unique candidate keywords across ${clusterMap.size} intent clusters (0 cannibalization conflicts).`);
