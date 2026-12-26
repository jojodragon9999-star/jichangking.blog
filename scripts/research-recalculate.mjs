import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));

const brands = readJson('src/data/brands.json');
const coupons = readJson('src/data/coupons.json');
const plans = readJson('src/data/plans.json');
const evidence = readJson('src/data/evidence.json');
const entities = readJson('src/data/entities.json');
const rankings = readJson('src/data/rankings.json');

const generatedDir = path.join(root, 'src/data/generated');
fs.mkdirSync(generatedDir, { recursive: true });

const planMetrics = plans.map((p) => {
  let nominalPerGb = null;
  let formula = null;
  if (p.billingType === 'one_time' && p.totalOneTimeTrafficGb) {
    nominalPerGb = Math.round((p.priceCny / p.totalOneTimeTrafficGb) * 1000) / 1000;
    formula = `${p.priceCny} / ${p.totalOneTimeTrafficGb} (one_time)`;
  } else if (p.monthlyEquivalentCny !== null && p.monthlyTrafficGb) {
    nominalPerGb = Math.round((p.monthlyEquivalentCny / p.monthlyTrafficGb) * 1000) / 1000;
    formula = `${p.monthlyEquivalentCny} / ${p.monthlyTrafficGb} (recurring)`;
  }
  return {
    planId: p.planId,
    brandId: p.brandId,
    name: p.name,
    billingType: p.billingType,
    priceCny: p.priceCny,
    monthlyEquivalentCny: p.monthlyEquivalentCny,
    nominalPerGbCny: nominalPerGb,
    formula,
    multiplier: p.multiplier,
    hasPriceConflict: p.priceConflicts.length > 0,
  };
});

const metricsOut = {
  generatedAt: '2026-12-25',
  algorithmVersion: rankings.algorithmVersion,
  commissionWeight: 0,
  counts: {
    totalBrands: brands.length,
    mainListBrands: brands.filter((b) => b.mainListEligible).length,
    specialVerificationBrands: brands.filter((b) => b.tier === 'special_verification').length,
    totalCoupons: coupons.length,
    totalPlans: plans.length,
    totalEntities: entities.length,
    totalEvidence: evidence.length,
  },
  planMetrics,
};

fs.writeFileSync(path.join(generatedDir, 'metrics.json'), JSON.stringify(metricsOut, null, 2), 'utf8');
fs.writeFileSync(path.join(root, 'EVIDENCE-REGISTRY.json'), JSON.stringify({ updatedAt: '2026-12-25', records: evidence }, null, 2), 'utf8');

const researchManifest = {
  project: 'jingangpromax.cloud',
  brandName: '机场指南',
  updatedAt: '2026-12-25',
  recalculateScript: 'scripts/research-recalculate.mjs',
  studies: [
    {
      studyId: 'res-pricing-nominal-v1',
      title: '周期套餐与一次性流量包分离单价核算模型',
      status: 'ACTIVE_CALCULATED',
      sampleSize: plans.length,
      formula: 'recurring: monthlyEquivalentCny / monthlyTrafficGb; one_time: priceCny / totalOneTimeTrafficGb',
      outputPath: 'src/data/generated/metrics.json',
    },
    {
      studyId: 'res-peak-latency-28d',
      title: '28/90/365天多运营商晚高峰延迟与丢包长期观察计划',
      status: 'NOT_RUN',
      reason: '尚未配置获授权的统一电信/联通/移动三网自动化测试节点，绝不伪造实测数据',
      plannedMetrics: ['P50_RTT', 'P95_RTT', 'packet_loss_rate', 'url_test_availability'],
    },
    {
      studyId: 'res-coupon-lifecycle-90d',
      title: '收录优惠码有效性与冲突追踪研究',
      status: 'ACTIVE_TRACKING',
      sampleSize: coupons.length,
      pendingCount: coupons.filter((c) => c.status === 'PENDING').length,
      unknownCount: coupons.filter((c) => c.status === 'UNKNOWN').length,
    },
  ],
};

fs.writeFileSync(path.join(root, 'RESEARCH-MANIFEST.json'), JSON.stringify(researchManifest, null, 2), 'utf8');

const siteRegistry = {
  domain: 'jingangpromax.cloud',
  siteUrl: 'https://jingangpromax.cloud',
  brandName: '机场指南',
  englishBrandName: null,
  framework: 'Astro 5 + React 19 + TypeScript + Pagefind',
  deploymentTarget: 'Apache Static Hosting',
  updatedAt: '2026-12-25',
  databases: {
    brands: 'src/data/brands.json',
    coupons: 'src/data/coupons.json',
    plans: 'src/data/plans.json',
    evidence: 'src/data/evidence.json',
    entities: 'src/data/entities.json',
    rankings: 'src/data/rankings.json',
  },
};

fs.writeFileSync(path.join(root, 'SITE-REGISTRY.json'), JSON.stringify(siteRegistry, null, 2), 'utf8');

console.log(`[research:recalculate] PASS — calculated ${planMetrics.length} plan metrics and updated manifests.`);
