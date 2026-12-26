import React, { useMemo, useState } from 'react';
import type { BrandRecord, CouponRecord, PlanRecord } from '../types/data';
import { brands as allBrands, plans as allPlans, coupons as allCoupons } from '../lib/data';
import { calculatePlanValue, calculateTrafficUsage } from '../lib/calculators';
import CouponVault from './CouponVault';

interface Props {
  brands?: BrandRecord[];
  plans?: PlanRecord[];
  coupons?: CouponRecord[];
  initialTab?: 'budget' | 'compare' | 'traffic' | 'value' | 'coupons' | 'wizard';
}

export default function DecisionToolsSuite({
  brands = allBrands,
  plans = allPlans,
  coupons = allCoupons,
  initialTab = 'compare',
}: Props) {
  const [activeTab, setActiveTab] = useState<'budget' | 'compare' | 'traffic' | 'value' | 'coupons' | 'wizard'>(initialTab);

  // Tool 1: Budget Selector
  const [budgetCycle, setBudgetCycle] = useState<'monthly' | 'annual' | 'one_time'>('monthly');
  const [maxBudget, setMaxBudget] = useState<number>(30);
  const [minTraffic, setMinTraffic] = useState<number>(100);

  // Tool 2: Multi-Brand Plan Comparator
  const [selectedBrandIds, setSelectedBrandIds] = useState<string[]>([
    'trusted-cloud',
    'muwang',
    'weifeng',
    'feimao',
  ]);

  // Tool 3: Traffic Calculator
  const [quotaGb, setQuotaGb] = useState<number>(150);
  const [multiplier, setMultiplier] = useState<number>(1);
  const [demandGb, setDemandGb] = useState<number>(80);
  const [trafficMode, setTrafficMode] = useState<'actual_transfer' | 'already_billed'>('actual_transfer');

  // Tool 4: Value (¥/GB) Calculator
  const [valCycle, setValCycle] = useState<'monthly' | 'annual' | 'one_time'>('monthly');
  const [valPrice, setValPrice] = useState<number>(25);
  const [valTraffic, setValTraffic] = useState<number>(150);
  const [valMult, setValMult] = useState<number>(1);
  const [valEstMonth, setValEstMonth] = useState<number>(20);
  const [valDiscount, setValDiscount] = useState<number>(1);

  // Tool 6: Beginner Selector Wizard
  const [wizBudget, setWizBudget] = useState<'low' | 'mid' | 'high'>('mid');
  const [wizClient, setWizClient] = useState<'any' | 'third_party' | 'proprietary'>('any');
  const [wizScenario, setWizScenario] = useState<string>('专线稳定');
  const [wizNeedOneTime, setWizNeedOneTime] = useState<boolean>(false);

  const brandMap = useMemo(() => {
    const m = new Map<string, BrandRecord>();
    brands.forEach((b) => m.set(b.brandId, b));
    return m;
  }, [brands]);

  const budgetMatches = useMemo(() => {
    return plans
      .filter(
        (p) =>
          p.billingCycle === budgetCycle &&
          p.price !== null &&
          p.price <= maxBudget &&
          (p.traffic === null || p.traffic >= minTraffic)
      )
      .sort((a, b) => (a.nominalCnyPerGb ?? 99) - (b.nominalCnyPerGb ?? 99) || (a.price ?? 999) - (b.price ?? 999))
      .slice(0, 24);
  }, [plans, budgetCycle, maxBudget, minTraffic]);

  const comparedBrands = useMemo(
    () => selectedBrandIds.map((id) => brandMap.get(id)).filter((b): b is BrandRecord => Boolean(b)),
    [selectedBrandIds, brandMap]
  );

  const trafficResult = useMemo(
    () => calculateTrafficUsage({ nominalQuotaGb: quotaGb, multiplier, demandGb, inputMode: trafficMode }),
    [quotaGb, multiplier, demandGb, trafficMode]
  );

  const valueResult = useMemo(
    () =>
      calculatePlanValue({
        billingCycle: valCycle,
        priceCny: valPrice,
        trafficGb: valTraffic,
        multiplier: valMult,
        estimatedMonthlyUsageGb: valEstMonth,
        discountRate: valDiscount,
      }),
    [valCycle, valPrice, valTraffic, valMult, valEstMonth, valDiscount]
  );

  const wizardMatches = useMemo(() => {
    return brands
      .filter((b) => {
        if (wizBudget === 'low' && !(b.minMonthlyPrice !== null && b.minMonthlyPrice <= 20)) return false;
        if (wizBudget === 'mid' && !(b.minMonthlyPrice !== null && b.minMonthlyPrice <= 35)) return false;
        if (wizClient === 'third_party' && b.supportsThirdPartySub !== true) return false;
        if (wizClient === 'proprietary' && !b.clientMode.startsWith('proprietary')) return false;
        if (wizNeedOneTime && !b.hasOneTimePlan) return false;
        if (wizScenario !== 'all' && !b.scenarios.includes(wizScenario)) return false;
        return true;
      })
      .sort((a, b) => b.objectiveEvaluation.score - a.objectiveEvaluation.score)
      .slice(0, 8);
  }, [brands, wizBudget, wizClient, wizScenario, wizNeedOneTime]);

  const toggleCompareBrand = (id: string) => {
    setSelectedBrandIds((prev) => {
      if (prev.includes(id)) return prev.length > 2 ? prev.filter((x) => x !== id) : prev;
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const tabs: Array<{ id: typeof activeTab; label: string }> = [
    { id: 'compare', label: '1. 套餐比较器' },
    { id: 'budget', label: '2. 预算选择器' },
    { id: 'traffic', label: '3. 流量倍率计算' },
    { id: 'value', label: '4. 每 GB 性价比' },
    { id: 'coupons', label: '5. 优惠码查询' },
    { id: 'wizard', label: '6. 新手机场选择' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }} role="tablist" aria-label="消费决策工具切换">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            className={activeTab === t.id ? 'ak-btn ak-btn-primary ak-btn-sm' : 'ak-btn ak-btn-secondary ak-btn-sm'}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TOOL 1: Multi-Brand Plan Comparator */}
      {activeTab === 'compare' && (
        <div className="ak-card">
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: '#09132b' }}>多品牌横向套餐比较器（选择 2–4 家对比）</h2>
          <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: '#475569' }}>
            点击下方品牌标签切换对比组合，所有字段实时读取统一数据库（零商业权重干扰）。
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
            {brands.map((b) => {
              const active = selectedBrandIds.includes(b.brandId);
              return (
                <button
                  key={b.brandId}
                  type="button"
                  onClick={() => toggleCompareBrand(b.brandId)}
                  style={{
                    padding: '6px 11px',
                    borderRadius: '999px',
                    border: active ? '1.5px solid #0284c7' : '1px solid rgba(15,23,42,0.12)',
                    background: active ? 'rgba(56,189,248,0.16)' : '#fff',
                    color: active ? '#0369a1' : '#334155',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {active ? '✓ ' : '+ '}
                  {b.brandName}
                </button>
              );
            })}
          </div>

          <div className="ak-table-wrap">
            <table className="ak-table">
              <thead>
                <tr>
                  <th>对比维度</th>
                  {comparedBrands.map((b) => (
                    <th key={b.brandId}>
                      <a href={`/brands/${b.slug}/`} style={{ color: '#09132b' }}>
                        {b.brandName}
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>客观资料评级</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>
                      <strong>{b.objectiveEvaluation.grade}</strong>（{b.objectiveEvaluation.score}/90分）
                    </td>
                  ))}
                </tr>
                <tr>
                  <td><strong>线路资料</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>{b.routeType}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>月付起步价</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId} className="ak-num">
                      {b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}/月` : '待核实'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td><strong>年付小包</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId} className="ak-num">
                      {b.minAnnualPrice !== null ? `¥${b.minAnnualPrice}/年` : '无/待核实'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td><strong>月付最低每 GB</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId} className="ak-num">
                      {b.bestMonthlyCnyPerGb !== null ? `¥${b.bestMonthlyCnyPerGb.toFixed(4)}/GB` : '待核实'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td><strong>流量倍率</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>{b.trafficMultiplierLabel}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>设备限制</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>{b.deviceLimit}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>客户端模式</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>{b.clientSupport}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>一次性不限时包</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>{b.hasOneTimePlan ? '提供' : '未收录'}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>优惠码与条件</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>
                      {b.couponCode ? (
                        <>
                          <code>{b.couponCode}</code>
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{b.couponDiscountLabel}</div>
                        </>
                      ) : (
                        '暂无/待复核'
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td><strong>节点地区</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>{b.regions.length ? b.regions.join('、') : '待核实'}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>详情与入口</strong></td>
                  {comparedBrands.map((b) => (
                    <td key={b.brandId}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <a href={`/brands/${b.slug}/`} className="ak-btn ak-btn-secondary ak-btn-sm">
                          完整评测
                        </a>
                        {b.affiliateUrl && (
                          <a
                            href={b.affiliateUrl}
                            target="_blank"
                            rel="nofollow sponsored noopener"
                            className="ak-btn ak-btn-primary ak-btn-sm"
                          >
                            前往官网
                          </a>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TOOL 2: Budget Selector */}
      {activeTab === 'budget' && (
        <div className="ak-card">
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: '#09132b' }}>机场预算选择器（按真实付款周期与金额筛选）</h2>
          <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: '#475569' }}>
            严格区分月付、年付一次性首付与一次性不限时包，按每 GB 名义成本从低到高排序。
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px', marginBottom: '18px' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              付款周期类型
              <select
                className="ak-select"
                style={{ marginTop: '6px' }}
                value={budgetCycle}
                onChange={(e) => {
                  const v = e.target.value as 'monthly' | 'annual' | 'one_time';
                  setBudgetCycle(v);
                  setMaxBudget(v === 'monthly' ? 30 : v === 'annual' ? 110 : 200);
                  setMinTraffic(v === 'annual' ? 50 : 100);
                }}
              >
                <option value="monthly">月付套餐</option>
                <option value="annual">年付套餐（按年付总价）</option>
                <option value="one_time">一次性不限时流量包</option>
              </select>
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              最高预算上限（¥{maxBudget}）
              <input
                type="number"
                min={10}
                max={2000}
                className="ak-input"
                style={{ marginTop: '6px' }}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Math.max(1, Number(e.target.value) || 0))}
              />
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              最低流量要求（GB）
              <input
                type="number"
                min={0}
                max={2000}
                className="ak-input"
                style={{ marginTop: '6px' }}
                value={minTraffic}
                onChange={(e) => setMinTraffic(Math.max(0, Number(e.target.value) || 0))}
              />
            </label>
          </div>

          <div style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '12px' }}>
            从全库 {plans.length} 档套餐中筛选出 <strong style={{ color: '#09132b' }}>{budgetMatches.length}</strong> 档符合预算的真实套餐：
          </div>
          <div className="ak-table-wrap">
            <table className="ak-table">
              <thead>
                <tr>
                  <th>品牌</th>
                  <th>套餐名称</th>
                  <th>实际付款</th>
                  <th>标称流量</th>
                  <th>名义每 GB</th>
                  <th>线路</th>
                  <th>详情</th>
                </tr>
              </thead>
              <tbody>
                {budgetMatches.map((p) => {
                  const b = brandMap.get(p.brandId);
                  return (
                    <tr key={p.planId}>
                      <td>
                        <a href={`/brands/${b?.slug || p.brandId}/`} style={{ fontWeight: 700, color: '#09132b' }}>
                          {p.brandName}
                        </a>
                      </td>
                      <td>
                        {p.planName}
                        {p.needsVerification && <span className="ak-pill ak-pill-amber" style={{ marginLeft: '6px' }}>待复核</span>}
                      </td>
                      <td className="ak-num" style={{ fontWeight: 800, color: '#0284c7' }}>
                        ¥{p.price}
                      </td>
                      <td className="ak-num">{p.trafficRaw}</td>
                      <td className="ak-num">{p.nominalCnyPerGb !== null ? `¥${p.nominalCnyPerGb.toFixed(4)}/GB` : '待核实'}</td>
                      <td>{b?.routeType || '待核实'}</td>
                      <td>
                        <a href={`/brands/${b?.slug || p.brandId}/`} className="ak-btn ak-btn-secondary ak-btn-sm">
                          查看
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TOOL 3: Traffic & Multiplier Calculator */}
      {activeTab === 'traffic' && (
        <div className="ak-card">
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: '#09132b' }}>机场流量与倍率计算器</h2>
          <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: '#475569' }}>
            公式：<strong>计费流量 = 实际传输流量 × 节点倍率</strong>。若您输入的是客户端或后台已显示的“已计费流量”，请切换至对应模式，系统严格防止重复乘倍率。
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '18px' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              套餐名义总额度（GB）
              <input type="number" className="ak-input" style={{ marginTop: '6px' }} value={quotaGb} onChange={(e) => setQuotaGb(Number(e.target.value))} />
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              节点倍率（如 0.5 / 1 / 2 / 3）
              <input type="number" step="0.1" className="ak-input" style={{ marginTop: '6px' }} value={multiplier} onChange={(e) => setMultiplier(Number(e.target.value))} />
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              输入口径
              <select className="ak-select" style={{ marginTop: '6px' }} value={trafficMode} onChange={(e) => setTrafficMode(e.target.value as any)}>
                <option value="actual_transfer">实际传输流量（需乘倍率）</option>
                <option value="already_billed">已计费流量（不再重复乘倍率）</option>
              </select>
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              预计用量（GB）
              <input type="number" className="ak-input" style={{ marginTop: '6px' }} value={demandGb} onChange={(e) => setDemandGb(Number(e.target.value))} />
            </label>
          </div>

          {!trafficResult.valid ? (
            <div className="ak-conflict-box">{trafficResult.error}</div>
          ) : (
            <div className="ak-obs-frame">
              <div className="ak-grid-4" style={{ marginBottom: '14px' }}>
                <div className="ak-obs-panel">
                  <div style={{ fontSize: '0.76rem', color: '#b3c0d1' }}>实际传输流量</div>
                  <strong className="ak-num" style={{ fontSize: '1.4rem', color: '#7dd3fc' }}>{trafficResult.actualTransferGb} GB</strong>
                </div>
                <div className="ak-obs-panel">
                  <div style={{ fontSize: '0.76rem', color: '#b3c0d1' }}>扣除计费流量</div>
                  <strong className="ak-num" style={{ fontSize: '1.4rem', color: '#e7b96b' }}>{trafficResult.billedTrafficGb} GB</strong>
                </div>
                <div className="ak-obs-panel">
                  <div style={{ fontSize: '0.76rem', color: '#b3c0d1' }}>套餐剩余额度</div>
                  <strong
                    className="ak-num"
                    style={{ fontSize: '1.4rem', color: trafficResult.remainingQuotaGb >= 0 ? '#54c6a0' : '#f08b94' }}
                  >
                    {trafficResult.remainingQuotaGb} GB
                  </strong>
                </div>
                <div className="ak-obs-panel">
                  <div style={{ fontSize: '0.76rem', color: '#b3c0d1' }}>本倍率下最大可用传输</div>
                  <strong className="ak-num" style={{ fontSize: '1.4rem', color: '#f1f5f9' }}>{trafficResult.maxActualTransferGb} GB</strong>
                </div>
              </div>
              <div style={{ fontSize: '0.86rem', color: '#cbd5e1' }}>
                <strong>计算公式与说明：</strong> {trafficResult.formulaText}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TOOL 4: Cost-Per-GB Value Calculator */}
      {activeTab === 'value' && (
        <div className="ak-card">
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: '#09132b' }}>每 GB 性价比计算器（月付 / 年付 / 一次性严格分离）</h2>
          <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: '#475569' }}>
            一次性流量包不折算虚假月均价；年付套餐同步列示一次性首付与折算月均，避免混淆实际现金流支出。
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '12px', marginBottom: '18px' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              套餐类型
              <select className="ak-select" style={{ marginTop: '6px' }} value={valCycle} onChange={(e) => setValCycle(e.target.value as any)}>
                <option value="monthly">月付套餐</option>
                <option value="annual">年付套餐（每月重置）</option>
                <option value="one_time">一次性不限时包</option>
              </select>
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              标价（¥）
              <input type="number" className="ak-input" style={{ marginTop: '6px' }} value={valPrice} onChange={(e) => setValPrice(Number(e.target.value))} />
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              {valCycle === 'one_time' ? '总流量（GB）' : '每月流量（GB）'}
              <input type="number" className="ak-input" style={{ marginTop: '6px' }} value={valTraffic} onChange={(e) => setValTraffic(Number(e.target.value))} />
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              节点倍率
              <input type="number" step="0.1" className="ak-input" style={{ marginTop: '6px' }} value={valMult} onChange={(e) => setValMult(Number(e.target.value))} />
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              适用折扣（选填）
              <select className="ak-select" style={{ marginTop: '6px' }} value={valDiscount} onChange={(e) => setValDiscount(Number(e.target.value))}>
                <option value={1}>原价（无折扣）</option>
                <option value={0.9}>9折（×0.9）</option>
                <option value={0.8}>8折（×0.8）</option>
                <option value={0.78}>78折（×0.78）</option>
              </select>
            </label>
            {valCycle === 'one_time' && (
              <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                预计月用量（GB）
                <input type="number" className="ak-input" style={{ marginTop: '6px' }} value={valEstMonth} onChange={(e) => setValEstMonth(Number(e.target.value))} />
              </label>
            )}
          </div>

          {!valueResult.valid ? (
            <div className="ak-conflict-box">{valueResult.error}</div>
          ) : (
            <div className="ak-obs-frame">
              <div className="ak-grid-4" style={{ marginBottom: '14px' }}>
                <div className="ak-obs-panel">
                  <div style={{ fontSize: '0.76rem', color: '#b3c0d1' }}>实际单次首付</div>
                  <strong className="ak-num" style={{ fontSize: '1.36rem', color: '#7dd3fc' }}>¥{valueResult.upfrontPaymentCny}</strong>
                </div>
                <div className="ak-obs-panel">
                  <div style={{ fontSize: '0.76rem', color: '#b3c0d1' }}>名义每 GB 成本</div>
                  <strong className="ak-num" style={{ fontSize: '1.36rem', color: '#54c6a0' }}>¥{valueResult.cnyPerNominalGb.toFixed(4)}</strong>
                </div>
                <div className="ak-obs-panel">
                  <div style={{ fontSize: '0.76rem', color: '#b3c0d1' }}>倍率折算每 GB</div>
                  <strong className="ak-num" style={{ fontSize: '1.36rem', color: '#e7b96b' }}>¥{valueResult.cnyPerActualGb.toFixed(4)}</strong>
                </div>
                <div className="ak-obs-panel">
                  <div style={{ fontSize: '0.76rem', color: '#b3c0d1' }}>
                    {valCycle === 'one_time' ? '估算可用月数' : '月均折算成本'}
                  </div>
                  <strong className="ak-num" style={{ fontSize: '1.36rem', color: '#f1f5f9' }}>
                    {valCycle === 'one_time'
                      ? valueResult.estimatedMonths !== null
                        ? `约 ${valueResult.estimatedMonths} 个月`
                        : '未输入月用量'
                      : `¥${valueResult.monthlyEquivalentCny}/月`}
                  </strong>
                </div>
              </div>
              <div style={{ fontSize: '0.86rem', color: '#cbd5e1' }}>
                <strong>口径说明：</strong> {valueResult.formulaText}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TOOL 5: Coupon Query Helper */}
      {activeTab === 'coupons' && <CouponVault coupons={coupons} brands={brands} />}

      {/* TOOL 6: Beginner Selector Wizard */}
      {activeTab === 'wizard' && (
        <div className="ak-card">
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: '#09132b' }}>新手机场选择器（纯规则透明筛选 · 佣金权重 = 0）</h2>
          <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: '#475569' }}>
            按您的预算、客户端偏好和使用场景直接匹配数据库内品牌，按客观资料评分排序。
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '18px' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              月付预算范围
              <select className="ak-select" style={{ marginTop: '6px' }} value={wizBudget} onChange={(e) => setWizBudget(e.target.value as any)}>
                <option value="low">极致低预算（月付 ≤ ¥20）</option>
                <option value="mid">主流均衡（月付 ≤ ¥35）</option>
                <option value="high">不限预算（全部档位）</option>
              </select>
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              客户端使用偏好
              <select className="ak-select" style={{ marginTop: '6px' }} value={wizClient} onChange={(e) => setWizClient(e.target.value as any)}>
                <option value="any">不限客户端模式</option>
                <option value="third_party">需要第三方通用订阅（Clash/小火箭）</option>
                <option value="proprietary">偏好专属客户端登录即用</option>
              </select>
            </label>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              核心使用场景
              <select className="ak-select" style={{ marginTop: '6px' }} value={wizScenario} onChange={(e) => setWizScenario(e.target.value)}>
                <option value="all">全部场景</option>
                <option value="专线稳定">IEPL / IPLC 专线稳定</option>
                <option value="学生低预算">学生低预算</option>
                <option value="AI工具场景">ChatGPT / Claude AI 工具</option>
                <option value="流媒体场景">Netflix / Disney+ 流媒体</option>
                <option value="多设备家庭">多设备家庭共享</option>
              </select>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', fontWeight: 700, paddingTop: '22px', cursor: 'pointer' }}>
              <input type="checkbox" checked={wizNeedOneTime} onChange={(e) => setWizNeedOneTime(e.target.checked)} />
              必须提供一次性不限时包
            </label>
          </div>

          <div className="ak-grid-2">
            {wizardMatches.length === 0 ? (
              <div style={{ padding: '18px', borderRadius: '14px', background: '#f8fafc', color: '#475569' }}>
                当前组合条件过严，暂无匹配品牌，请放宽预算或客户端筛选条件。
              </div>
            ) : (
              wizardMatches.map((b) => (
                <div key={b.brandId} className="ak-card" style={{ padding: '18px', background: '#f8fafc' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <a href={`/brands/${b.slug}/`} style={{ fontWeight: 800, fontSize: '1.04rem', color: '#09132b' }}>
                      {b.brandName}
                    </a>
                    <span className="ak-pill ak-pill-indigo">
                      {b.objectiveEvaluation.grade} · {b.objectiveEvaluation.score}/90分
                    </span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#475569', marginBottom: '10px' }}>
                    线路：{b.routeType} ｜ 月付起：{b.minMonthlyPrice ? `¥${b.minMonthlyPrice}` : '待核实'} ｜ 年付起：
                    {b.minAnnualPrice ? `¥${b.minAnnualPrice}` : '待核实'}
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <a href={`/brands/${b.slug}/`} className="ak-btn ak-btn-secondary ak-btn-sm">
                      阅读完整档案
                    </a>
                    {b.affiliateUrl && (
                      <a href={b.affiliateUrl} target="_blank" rel="nofollow sponsored noopener" className="ak-btn ak-btn-primary ak-btn-sm">
                        官网核验 →
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
