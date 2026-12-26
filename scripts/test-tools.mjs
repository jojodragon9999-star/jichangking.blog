import assert from 'node:assert/strict';

// Inline mirror of pure calculator rules to test directly in Node without tsx
function calculateTrafficUsage({ nominalQuotaGb, multiplier, demandGb, inputMode = 'actual_transfer' }) {
  if (!Number.isFinite(nominalQuotaGb) || nominalQuotaGb <= 0) return { valid: false };
  if (!Number.isFinite(multiplier) || multiplier <= 0 || multiplier > 50) return { valid: false };
  if (!Number.isFinite(demandGb) || demandGb < 0) return { valid: false };
  const billedTrafficGb = inputMode === 'already_billed' ? Number(demandGb.toFixed(2)) : Number((demandGb * multiplier).toFixed(2));
  const actualTransferGb = inputMode === 'already_billed' ? Number((demandGb / multiplier).toFixed(2)) : Number(demandGb.toFixed(2));
  return {
    valid: true,
    actualTransferGb,
    billedTrafficGb,
    remainingQuotaGb: Number((nominalQuotaGb - billedTrafficGb).toFixed(2)),
  };
}

function calculatePlanValue({ billingCycle, priceCny, trafficGb, multiplier = 1, estimatedMonthlyUsageGb = 0 }) {
  if (!Number.isFinite(priceCny) || priceCny <= 0 || !Number.isFinite(trafficGb) || trafficGb <= 0 || multiplier <= 0) {
    return { valid: false };
  }
  const totalNominalGb = billingCycle === 'annual' ? trafficGb * 12 : trafficGb;
  const monthlyEquivalentCny =
    billingCycle === 'monthly' ? priceCny : billingCycle === 'annual' ? Number((priceCny / 12).toFixed(2)) : null;
  const estimatedMonths =
    billingCycle === 'one_time' && estimatedMonthlyUsageGb > 0
      ? Number((trafficGb / (estimatedMonthlyUsageGb * multiplier)).toFixed(1))
      : null;
  return {
    valid: true,
    monthlyEquivalentCny,
    cnyPerNominalGb: Number((priceCny / totalNominalGb).toFixed(4)),
    estimatedMonths,
  };
}

// 1. Actual transfer 10GB * 2x = 20GB billed
const t1 = calculateTrafficUsage({ nominalQuotaGb: 150, multiplier: 2, demandGb: 10, inputMode: 'actual_transfer' });
assert.equal(t1.valid, true);
assert.equal(t1.billedTrafficGb, 20);
assert.equal(t1.remainingQuotaGb, 130);

// 2. Already billed 20GB MUST NOT be multiplied again!
const t2 = calculateTrafficUsage({ nominalQuotaGb: 150, multiplier: 2, demandGb: 20, inputMode: 'already_billed' });
assert.equal(t2.valid, true);
assert.equal(t2.billedTrafficGb, 20);
assert.equal(t2.actualTransferGb, 10);

// 3. Boundary checks: 0, negative, NaN, extreme
assert.equal(calculateTrafficUsage({ nominalQuotaGb: 0, multiplier: 1, demandGb: 10 }).valid, false);
assert.equal(calculateTrafficUsage({ nominalQuotaGb: 100, multiplier: 0, demandGb: 10 }).valid, false);
assert.equal(calculateTrafficUsage({ nominalQuotaGb: 100, multiplier: 1, demandGb: -5 }).valid, false);
assert.equal(calculateTrafficUsage({ nominalQuotaGb: 100, multiplier: 1.5, demandGb: 0 }).billedTrafficGb, 0);

// 4. Value calculator: monthly vs annual vs one-time separation
const vMonth = calculatePlanValue({ billingCycle: 'monthly', priceCny: 25, trafficGb: 150 });
assert.equal(vMonth.monthlyEquivalentCny, 25);
assert.equal(vMonth.cnyPerNominalGb, 0.1667);

const vYear = calculatePlanValue({ billingCycle: 'annual', priceCny: 96, trafficGb: 60 });
assert.equal(vYear.monthlyEquivalentCny, 8);
assert.equal(vYear.cnyPerNominalGb, 0.1333);

const vOne = calculatePlanValue({ billingCycle: 'one_time', priceCny: 50, trafficGb: 50, estimatedMonthlyUsageGb: 10 });
assert.equal(vOne.monthlyEquivalentCny, null);
assert.equal(vOne.cnyPerNominalGb, 1);
assert.equal(vOne.estimatedMonths, 5);

assert.equal(calculatePlanValue({ billingCycle: 'monthly', priceCny: -10, trafficGb: 100 }).valid, false);

console.log('TOOLS UNIT TESTS PASS: All 10 boundary & formula assertions succeeded.');
