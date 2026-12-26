/**
 * Pure deterministic consumer decision calculation engine for 机场King (jichangking.blog).
 * Strict rules:
 * 1. Billed traffic = actual transfer * multiplier. Never double-multiply already-billed traffic!
 * 2. Recurring plans (monthly/annual/quarterly) and one-time traffic packs are strictly separated.
 * 3. Unknown/invalid inputs return null with explicit explanatory messages — never fabricate values.
 */

export interface TrafficCalcResult {
  valid: boolean;
  error?: string;
  inputMode: 'actual_transfer' | 'already_billed';
  nominalQuotaGb: number;
  multiplier: number;
  actualTransferGb: number;
  billedTrafficGb: number;
  remainingQuotaGb: number;
  utilizationPercent: number;
  maxActualTransferGb: number;
  formulaText: string;
}

export function calculateTrafficUsage(params: {
  nominalQuotaGb: number;
  multiplier: number;
  demandGb: number;
  inputMode?: 'actual_transfer' | 'already_billed';
}): TrafficCalcResult {
  const mode = params.inputMode ?? 'actual_transfer';
  const quota = Number(params.nominalQuotaGb);
  const mult = Number(params.multiplier);
  const demand = Number(params.demandGb);

  if (!Number.isFinite(quota) || quota <= 0) {
    return {
      valid: false,
      error: '套餐名义流量必须大于 0 GB。',
      inputMode: mode,
      nominalQuotaGb: 0,
      multiplier: mult || 1,
      actualTransferGb: 0,
      billedTrafficGb: 0,
      remainingQuotaGb: 0,
      utilizationPercent: 0,
      maxActualTransferGb: 0,
      formulaText: '缺少有效套餐名义流量，无法计算。',
    };
  }
  if (!Number.isFinite(mult) || mult <= 0 || mult > 50) {
    return {
      valid: false,
      error: '节点倍率必须在 (0, 50] 之间（例如 0.5、1、2、3）。',
      inputMode: mode,
      nominalQuotaGb: quota,
      multiplier: 1,
      actualTransferGb: 0,
      billedTrafficGb: 0,
      remainingQuotaGb: quota,
      utilizationPercent: 0,
      maxActualTransferGb: quota,
      formulaText: '倍率无效，无法计算。',
    };
  }
  if (!Number.isFinite(demand) || demand < 0) {
    return {
      valid: false,
      error: '流量需求不能为负数。',
      inputMode: mode,
      nominalQuotaGb: quota,
      multiplier: mult,
      actualTransferGb: 0,
      billedTrafficGb: 0,
      remainingQuotaGb: quota,
      utilizationPercent: 0,
      maxActualTransferGb: Number((quota / mult).toFixed(2)),
      formulaText: '输入需求为负数，已拦截无效计算。',
    };
  }

  let actualTransferGb: number;
  let billedTrafficGb: number;
  let formulaText: string;

  if (mode === 'already_billed') {
    // Already billed traffic MUST NOT be multiplied again!
    billedTrafficGb = Number(demand.toFixed(2));
    actualTransferGb = Number((demand / mult).toFixed(2));
    formulaText = `已计费流量 ${billedTrafficGb} GB 不再重复乘倍率；按 ${mult}x 反推实际传输约 ${actualTransferGb} GB。`;
  } else {
    actualTransferGb = Number(demand.toFixed(2));
    billedTrafficGb = Number((demand * mult).toFixed(2));
    formulaText = `计费流量 = 实际传输 ${actualTransferGb} GB × ${mult} 倍率 = ${billedTrafficGb} GB（套餐可用上限折合实际传输 ${(quota / mult).toFixed(2)} GB）。`;
  }

  const remainingQuotaGb = Number((quota - billedTrafficGb).toFixed(2));
  const utilizationPercent = Number(((billedTrafficGb / quota) * 100).toFixed(1));
  const maxActualTransferGb = Number((quota / mult).toFixed(2));

  return {
    valid: true,
    inputMode: mode,
    nominalQuotaGb: quota,
    multiplier: mult,
    actualTransferGb,
    billedTrafficGb,
    remainingQuotaGb,
    utilizationPercent,
    maxActualTransferGb,
    formulaText,
  };
}

export interface ValueCalcResult {
  valid: boolean;
  error?: string;
  billingCycle: 'monthly' | 'annual' | 'one_time';
  upfrontPaymentCny: number;
  monthlyEquivalentCny: number | null;
  totalNominalGb: number;
  cnyPerNominalGb: number;
  cnyPerActualGb: number;
  estimatedMonths: number | null;
  formulaText: string;
}

export function calculatePlanValue(params: {
  billingCycle: 'monthly' | 'annual' | 'one_time';
  priceCny: number;
  trafficGb: number;
  multiplier?: number;
  estimatedMonthlyUsageGb?: number;
  discountRate?: number | null;
}): ValueCalcResult {
  const price = Number(params.priceCny);
  const traffic = Number(params.trafficGb);
  const mult = Number(params.multiplier ?? 1);
  const estMonthly = params.estimatedMonthlyUsageGb !== undefined ? Number(params.estimatedMonthlyUsageGb) : 0;
  const discount = params.discountRate && params.discountRate > 0 && params.discountRate <= 1 ? params.discountRate : 1;

  if (!Number.isFinite(price) || price <= 0) {
    return {
      valid: false,
      error: '价格必须大于 0 元。',
      billingCycle: params.billingCycle,
      upfrontPaymentCny: 0,
      monthlyEquivalentCny: null,
      totalNominalGb: 0,
      cnyPerNominalGb: 0,
      cnyPerActualGb: 0,
      estimatedMonths: null,
      formulaText: '价格无效。',
    };
  }
  if (!Number.isFinite(traffic) || traffic <= 0) {
    return {
      valid: false,
      error: '流量额度必须大于 0 GB。',
      billingCycle: params.billingCycle,
      upfrontPaymentCny: price,
      monthlyEquivalentCny: null,
      totalNominalGb: 0,
      cnyPerNominalGb: 0,
      cnyPerActualGb: 0,
      estimatedMonths: null,
      formulaText: '流量无效。',
    };
  }
  if (!Number.isFinite(mult) || mult <= 0) {
    return {
      valid: false,
      error: '节点倍率必须大于 0。',
      billingCycle: params.billingCycle,
      upfrontPaymentCny: price,
      monthlyEquivalentCny: null,
      totalNominalGb: traffic,
      cnyPerNominalGb: 0,
      cnyPerActualGb: 0,
      estimatedMonths: null,
      formulaText: '倍率无效。',
    };
  }

  const effectivePrice = Number((price * discount).toFixed(2));
  let totalNominalGb = traffic;
  let monthlyEquivalentCny: number | null = null;
  let estimatedMonths: number | null = null;
  let formulaText = '';

  if (params.billingCycle === 'monthly') {
    totalNominalGb = traffic;
    monthlyEquivalentCny = effectivePrice;
    formulaText = `月付：实付 ¥${effectivePrice} ÷ ${traffic} GB = ¥${(effectivePrice / traffic).toFixed(4)}/GB（未用完流量按月清零不结转）。`;
  } else if (params.billingCycle === 'annual') {
    totalNominalGb = traffic * 12;
    monthlyEquivalentCny = Number((effectivePrice / 12).toFixed(2));
    formulaText = `年付：一次性首付 ¥${effectivePrice}（折合月均 ¥${monthlyEquivalentCny}/月），全年名义总额 ${totalNominalGb} GB，折合 ¥${(effectivePrice / totalNominalGb).toFixed(4)}/GB。`;
  } else {
    // One-time pack: strictly NO monthly equivalent!
    totalNominalGb = traffic;
    monthlyEquivalentCny = null;
    if (Number.isFinite(estMonthly) && estMonthly > 0) {
      estimatedMonths = Number((traffic / (estMonthly * mult)).toFixed(1));
      formulaText = `一次性流量包：实付 ¥${effectivePrice} ÷ ${traffic} GB = ¥${(effectivePrice / traffic).toFixed(4)}/GB；按每月实际传输 ${estMonthly} GB × ${mult}x 估算可用约 ${estimatedMonths} 个月（仅为算术估算，不代表运营期限承诺）。`;
    } else {
      formulaText = `一次性流量包：实付 ¥${effectivePrice} ÷ ${traffic} GB = ¥${(effectivePrice / traffic).toFixed(4)}/GB（一次性商品不换算虚假月均价）。`;
    }
  }

  const cnyPerNominalGb = Number((effectivePrice / totalNominalGb).toFixed(4));
  const cnyPerActualGb = Number((cnyPerNominalGb * mult).toFixed(4));

  return {
    valid: true,
    billingCycle: params.billingCycle,
    upfrontPaymentCny: effectivePrice,
    monthlyEquivalentCny,
    totalNominalGb,
    cnyPerNominalGb,
    cnyPerActualGb,
    estimatedMonths,
    formulaText,
  };
}
