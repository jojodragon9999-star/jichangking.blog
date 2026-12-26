import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

const brands = readJson('src/data/brands/index.json');
const plans = readJson('src/data/plans/index.json');
const coupons = readJson('src/data/coupons/index.json');
const clients = readJson('src/data/clients/index.json');
const sources = readJson('src/data/sources/index.json');
const rankings = readJson('src/data/rankings.json');

const errors = [];

if (brands.length !== 34) errors.push(`Expected 34 brands, got ${brands.length}`);
if (sources.length !== 9) errors.push(`Expected 9 core sources, got ${sources.length}`);
if (clients.length !== 28) errors.push(`Expected 28 clients, got ${clients.length}`);

const seenIds = new Set();
const seenSlugs = new Set();
for (const b of brands) {
  if (seenIds.has(b.brandId)) errors.push(`Duplicate brandId: ${b.brandId}`);
  if (seenSlugs.has(b.slug)) errors.push(`Duplicate slug: ${b.slug}`);
  seenIds.add(b.brandId);
  seenSlugs.add(b.slug);
  if (!b.affiliateUrl || !b.affiliateUrl.startsWith('https://')) {
    errors.push(`Invalid affiliateUrl for ${b.brandId}`);
  }
  if (b.objectiveEvaluation.commissionWeight !== 0) {
    errors.push(`Non-zero commissionWeight on ${b.brandId}`);
  }
  if (b.objectiveEvaluation.liveTestStatus !== 'NOT_RUN') {
    errors.push(`Unexpected liveTestStatus on ${b.brandId}`);
  }
}

const lead = brands.find((b) => b.brandId === 'trusted-cloud');
if (!lead || lead.commercialRank !== 1 || lead.couponCode !== 'kexin888') {
  errors.push('Lead brand 可信云 (trusted-cloud) configuration mismatch');
}

for (const p of plans) {
  if (!seenIds.has(p.brandId)) errors.push(`Orphan plan brandId: ${p.brandId}`);
  if (p.billingCycle === 'one_time' && p.monthlyEquivalentCny !== null) {
    errors.push(`One-time plan ${p.planId} must NOT have monthlyEquivalentCny`);
  }
}

if (rankings.commissionWeightInObjective !== 0) {
  errors.push('rankings.json commissionWeightInObjective must be 0');
}

if (errors.length > 0) {
  console.error('DATA VALIDATION FAILED:\n' + errors.join('\n'));
  process.exit(1);
}

console.log(
  `DATA VALIDATION PASS: ${brands.length} brands, ${plans.length} plans, ${coupons.length} coupons, ${clients.length} clients, ${sources.length} sources. Zero schema or governance violations.`
);
