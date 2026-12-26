import brandsJson from '../data/brands/index.json';
import plansJson from '../data/plans/index.json';
import couponsJson from '../data/coupons/index.json';
import clientsJson from '../data/clients/index.json';
import regionsJson from '../data/regions/index.json';
import sourcesJson from '../data/sources/index.json';
import conflictsJson from '../data/conflicts.json';
import evidenceJson from '../data/evidence.json';
import rankingsJson from '../data/rankings.json';
import extensionsJson from '../data/knowledge-extensions/index.json';
import type {
  BrandRecord,
  PlanRecord,
  CouponRecord,
  ClientRecord,
  RegionRecord,
  SourceRecord,
  ConflictRecord,
  EvidenceRecord,
} from '../types/data';

export const SITE_CONFIG = {
  domain: 'jichangking.blog',
  siteUrl: 'https://jichangking.blog',
  brandName: '机场King',
  englishBrandName: 'Airport King',
  tagline: '找到真正适合自己的机场，从机场King开始。',
  subtitle: '汇集机场品牌、套餐价格、线路资料、优惠信息与独立评测，让机场选择更加清晰。',
  updatedAt: '2026-12-25',
  affiliateDisclosure: '含商业推广链接：通过本站链接注册或购买可能为机场King带来佣金，但不影响客观资料评价榜、每 GB 成本核算或消费工具排序。',
} as const;

export const brands = brandsJson as unknown as BrandRecord[];
export const plans = plansJson as unknown as PlanRecord[];
export const coupons = couponsJson as unknown as CouponRecord[];
export const clients = clientsJson as unknown as ClientRecord[];
export const regions = regionsJson as unknown as RegionRecord[];
export const sources = sourcesJson as unknown as SourceRecord[];
export const conflicts = conflictsJson as unknown as ConflictRecord[];
export const evidence = evidenceJson as unknown as EvidenceRecord[];
export const rankings = rankingsJson;
export const knowledgeExtensions = extensionsJson;

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return brands.find((b) => b.slug === slug || b.brandId === slug);
}

export function getPlansByBrandId(brandId: string): PlanRecord[] {
  return plans.filter((p) => p.brandId === brandId);
}

export function getCouponsByBrandId(brandId: string): CouponRecord[] {
  return coupons.filter((c) => c.brandId === brandId);
}

export function getConflictsByBrandId(brandId: string): ConflictRecord[] {
  return conflicts.filter(
    (c) => c.brandId === brandId || (brandId === 'yunjiexian' && c.conflictId === 'CONF-06')
  );
}

export function getLeadBrand(): BrandRecord {
  return brands.find((b) => b.brandId === 'trusted-cloud') ?? brands[0];
}

export function getCommercialBrands(): BrandRecord[] {
  return brands
    .filter((b) => b.commercialRank !== null)
    .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99));
}

export function getObjectiveRankedBrands(): BrandRecord[] {
  return [...brands].sort(
    (a, b) =>
      b.objectiveEvaluation.score - a.objectiveEvaluation.score ||
      (a.minMonthlyPrice ?? 999) - (b.minMonthlyPrice ?? 999)
  );
}

export function getPeerBrands(brand: BrandRecord, count = 4): BrandRecord[] {
  const basePrice = brand.minMonthlyPrice ?? 25;
  return brands
    .filter((b) => b.brandId !== brand.brandId && b.minMonthlyPrice !== null)
    .sort((a, b) => Math.abs((a.minMonthlyPrice ?? 25) - basePrice) - Math.abs((b.minMonthlyPrice ?? 25) - basePrice))
    .slice(0, count);
}

export function getSiteStats() {
  const dedicatedCount = brands.filter((b) => /IEPL|IPLC/.test(b.routeType)).length;
  const oneTimeBrandCount = brands.filter((b) => b.hasOneTimePlan).length;
  const verifiedCouponCount = coupons.filter((c) => c.code !== null && c.status !== 'CONFLICT').length;
  return {
    brandCount: brands.length,
    planCount: plans.length,
    couponCount: coupons.length,
    verifiedCouponCount,
    clientCount: clients.length,
    regionCount: regions.length,
    sourceCount: sources.length,
    dedicatedCount,
    oneTimeBrandCount,
    conflictCount: conflicts.length,
  };
}

export function formatCny(val: number | null | undefined): string {
  if (val === null || val === undefined || Number.isNaN(val)) return '待核实';
  return `¥${Number.isInteger(val) ? val : val.toFixed(2)}`;
}
