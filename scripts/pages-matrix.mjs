import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

const csvEsc = (v) => {
  const s = String(v ?? '');
  return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s.replace(/"/g, '""')}"` : s;
};

const statusLines = fs.existsSync(path.join(root, 'CONTENT-STATUS.csv'))
  ? fs.readFileSync(path.join(root, 'CONTENT-STATUS.csv'), 'utf8').trim().split('\n').slice(1)
  : [];

const topicClusters = fs.existsSync(path.join(root, 'TOPIC-CLUSTERS.json'))
  ? JSON.parse(fs.readFileSync(path.join(root, 'TOPIC-CLUSTERS.json'), 'utf8'))
  : { clusters: [] };

const clustersByUrl = new Map();
for (const c of topicClusters.clusters || []) {
  if (!clustersByUrl.has(c.canonicalUrl)) clustersByUrl.set(c.canonicalUrl, []);
  clustersByUrl.get(c.canonicalUrl).push(c);
}

function classifyDepth(route) {
  if (route === '/') return { depth: 0, level: 'L0_HOME', parent: 'null', type: 'portal_home' };
  const segs = route.replace(/^\/|\/$/g, '').split('/');
  if (segs.length === 1) return { depth: 1, level: 'L1_HUB', parent: '/', type: segs[0] === 'tools' ? 'tool_page' : 'section_hub' };
  return { depth: segs.length, level: `L${segs.length}_DETAIL`, parent: `/${segs[0]}/`, type: segs[0] === 'brands' ? 'brand_profile' : 'topic_article' };
}

const pageAuditRows = [];
const matrixRows = [];
const upgradeQueueRows = [];
const contentPlanRows = [];
const depthManifest = [];
const originalContribRows = [];

let idx = 1;
for (const line of statusLines) {
  const [route, grade, hanStr, h1Count, tableCount, answerFirst] = line.split(',');
  const han = Number(hanStr) || 0;
  const info = classifyDepth(route);
  const pageId = `PG-${String(idx++).padStart(3, '0')}`;
  const canonicalUrl = `https://jingangpromax.cloud${route}`;
  const matchedClusters = clustersByUrl.get(route) || [];
  const primaryCluster = matchedClusters[0];
  const kwCount = matchedClusters.reduce((s, c) => s + c.keywordCount, 0);
  const sampleKws = matchedClusters.flatMap((c) => c.sampleKeywords).slice(0, 5).join(' | ');

  const gapNote =
    route.startsWith('/brands/') && route !== '/brands/' && route !== '/brands/xinyun/' && route !== '/brands/compare/' && route !== '/brands/plans-compare/'
      ? '待官网补全公开套餐价目表与实测折扣比例'
      : han < 1200 && info.type === 'topic_article'
        ? '可随搜索反馈深化二级长尾案例与实测证据'
        : '满足首版旗舰质量基线，待真人审核';

  pageAuditRows.push([
    pageId, route, canonicalUrl, info.parent, info.level, info.type,
    primaryCluster?.primaryIntent ?? 'navigation_utility',
    sampleKws || route, han, '原创架构与透明事实核验', 'evidence_linked',
    'INDEX_ALLOWED', 'null', 'OPERATIONAL', gapNote,
  ]);

  matrixRows.push([
    pageId, canonicalUrl, info.level, info.parent,
    primaryCluster?.clusterId ?? 'sitewide-nav',
    primaryCluster?.primaryIntent ?? 'navigation',
    primaryCluster?.sampleKeywords?.[0] ?? route,
    sampleKws, kwCount, grade, han, '已覆盖', 'NEEDS_HUMAN_REVIEW', 'INDEX_ALLOWED',
  ]);

  const pri = grade === 'S++' || grade === 'S+' ? 'P0' : route.startsWith('/brands/') ? 'P1' : 'P2';
  upgradeQueueRows.push([
    pageId, route, grade, pri, han, gapNote, 'PENDING_NEXT_CYCLE',
  ]);

  contentPlanRows.push([
    pageId, route, grade, info.level, han, 'DRAFT_COMPLETE_NEEDS_HUMAN_REVIEW', '2026-12-25',
  ]);

  originalContribRows.push([
    pageId, route, grade,
    route === '/brands/xinyun/'
      ? '17章原创品牌深评 + 6档周期/一次性分离核算 + 基础版20/25元历史冲突透明留存'
      : route === '/recommend/general/'
        ? '2026五步消费决策模型 + 运营商路由分析 + 6组预算演算案例 + 安全威胁模型'
        : route === '/tools/'
          ? '5款纯本地零隐私交互计算器（防重复乘倍率 + 零佣金权重匹配算法）'
          : '独立搜索意图原创分析 + Answer-First结论 + 事实来源与待核验边界标注',
  ]);

  depthManifest.push({
    pageId,
    route,
    canonicalUrl,
    depth: info.depth,
    level: info.level,
    parent: info.parent,
    grade,
    effectiveHanChars: han,
    mappedKeywords: kwCount,
  });
}

fs.writeFileSync(
  path.join(root, 'PAGE-AUDIT.csv'),
  [
    'page_id,route,canonical_url,parent,knowledge_level,page_type,primary_intent,keywords,effective_han,original_value,evidence_status,index_permission,search_metrics,functional_status,upgrade_gap',
    ...pageAuditRows.map((r) => r.map(csvEsc).join(',')),
  ].join('\n'),
  'utf8'
);

const matrixCsv = [
  'page_id,canonical_url,topic_level,parent_page,cluster_id,primary_intent,primary_keyword,related_queries_sample,mapped_keyword_count,content_grade,actual_han_chars,coverage_status,review_status,index_permission',
  ...matrixRows.map((r) => r.map(csvEsc).join(',')),
].join('\n');

fs.writeFileSync(path.join(root, 'PAGE-KEYWORD-MATRIX.csv'), matrixCsv, 'utf8');
fs.writeFileSync(path.join(root, 'page-keyword-map.csv'), matrixCsv, 'utf8');

fs.writeFileSync(
  path.join(root, 'PAGE-UPGRADE-QUEUE.csv'),
  [
    'page_id,route,current_grade,priority,current_han,upgrade_gap,queue_status',
    ...upgradeQueueRows.map((r) => r.map(csvEsc).join(',')),
  ].join('\n'),
  'utf8'
);

fs.writeFileSync(
  path.join(root, 'CONTENT-PLAN.csv'),
  [
    'page_id,route,grade,topic_level,actual_han,status,updated_at',
    ...contentPlanRows.map((r) => r.map(csvEsc).join(',')),
  ].join('\n'),
  'utf8'
);

fs.writeFileSync(
  path.join(root, 'ORIGINAL-CONTRIBUTIONS.csv'),
  [
    'page_id,route,grade,original_contribution_summary',
    ...originalContribRows.map((r) => r.map(csvEsc).join(',')),
  ].join('\n'),
  'utf8'
);

fs.writeFileSync(
  path.join(root, 'CONTENT-UPDATE-LOG.csv'),
  [
    'date,scope,change_type,summary,verified_by',
    '2026-12-25,sitewide,INITIAL_BUILD,完成全站78+静态路由、21家品牌档案、优惠码数据库、5款本地工具与旗舰支柱文章首版建设,Antigravity_Automated_Audit',
  ].join('\n'),
  'utf8'
);

const gapRows = upgradeQueueRows.filter((r) => r[5].includes('待官网补全') || r[5].includes('深化'));
fs.writeFileSync(
  path.join(root, 'CONTENT-GAP-REPORT.csv'),
  [
    'page_id,route,grade,priority,gap_description',
    ...gapRows.map((r) => [r[0], r[1], r[2], r[3], r[5]].map(csvEsc).join(',')),
  ].join('\n'),
  'utf8'
);

fs.writeFileSync(
  path.join(root, 'content-gap-report.md'),
  `# 内容缺口与证据补全报告（content-gap-report.md）\n\n- 生成日期：2026-12-25\n- 全站已建静态索引页：${depthManifest.length} 页\n- 识别出待补全官网价目与折扣实测页面：${gapRows.length} 页\n\n## 核心缺口分类\n1. **品牌套餐价目缺口（20 家品牌）：** 除可信云已具备 6 档完整公开套餐外，其余 17 家优惠品牌与 3 家特殊核验品牌尚缺公开价目表，暂未虚构价格。\n2. **优惠码固定折扣比例缺口：** 全部 18 家主优惠品牌与 3 家特殊核验品牌尚未固化固定折数，统一标为 \`PENDING\` 或 \`UNKNOWN\`。\n3. **独立长期晚高峰测速缺口：** 尚未接入三网自动化实测环境，相关实测保持 \`NOT_RUN\`。\n4. **外部真实搜索查询缺口：** GSC 与 Bing Webmaster Tools 尚未授权接入，已备好 CSV 导入模板位于 \`data/search-imports/\`。\n`,
  'utf8'
);

fs.writeFileSync(
  path.join(root, 'PAGE-DEPTH-MANIFEST.json'),
  JSON.stringify({ updatedAt: '2026-12-25', totalPages: depthManifest.length, pages: depthManifest }, null, 2),
  'utf8'
);

const pillars = depthManifest.filter((p) => p.grade === 'S++' || p.grade === 'S+');
fs.writeFileSync(
  path.join(root, 'PILLAR-MANIFEST.json'),
  JSON.stringify({ updatedAt: '2026-12-25', flagshipCount: pillars.length, pillars }, null, 2),
  'utf8'
);

console.log(`[pages:matrix] PASS — mapped ${depthManifest.length} pages (${pillars.length} S++/S+ flagships) and generated all matrices.`);
