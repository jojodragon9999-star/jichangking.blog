import React, { useMemo, useState } from 'react';
import type { BrandRecord } from '../types/data';
import { brands as allBrands } from '../lib/data';

interface Props {
  brands?: BrandRecord[];
  initialTab?: 'commercial' | 'objective';
  initialRoute?: string;
  initialBilling?: string;
  initialSort?: 'score' | 'price_asc' | 'annual_asc' | 'traffic_desc' | 'unit_cost';
  compact?: boolean;
}

export default function DualRankingBoard({
  brands,
  initialTab = 'objective',
  initialRoute = 'all',
  initialBilling = 'all',
  initialSort = 'score',
  compact = false,
}: Props) {
  const sourceBrands = brands ?? allBrands;
  const [tab, setTab] = useState<'commercial' | 'objective'>(initialTab);
  const [routeFilter, setRouteFilter] = useState<string>(initialRoute);
  const [billingFilter, setBillingFilter] = useState<string>(initialBilling);
  const [couponOnly, setCouponOnly] = useState<boolean>(false);
  const [clientFilter, setClientFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>(initialSort);

  const commercialList = useMemo(
    () =>
      sourceBrands
        .filter((b) => b.commercialRank !== null)
        .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99)),
    [sourceBrands]
  );

  const objectiveList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sourceBrands
      .filter((b) => {
        if (q && !b.brandName.toLowerCase().includes(q) && !b.aliases.some((a) => a.toLowerCase().includes(q))) {
          return false;
        }
        if (routeFilter !== 'all') {
          if (routeFilter === 'DEDICATED' && !/IEPL|IPLC/.test(b.routeType)) return false;
          if (routeFilter === 'IEPL' && !b.routeType.includes('IEPL')) return false;
          if (routeFilter === 'IPLC' && !b.routeType.includes('IPLC')) return false;
          if (routeFilter === 'BGP' && !b.routeType.includes('BGP')) return false;
        }
        if (billingFilter === 'one_time' && !b.hasOneTimePlan) return false;
        if (billingFilter === 'annual_or_onetime' && !(b.minAnnualPrice !== null || b.hasOneTimePlan)) return false;
        if (billingFilter === 'annual_under_100' && !(b.minAnnualPrice !== null && b.minAnnualPrice <= 100)) return false;
        if (billingFilter === 'monthly_under_25' && !(b.minMonthlyPrice !== null && b.minMonthlyPrice <= 25)) return false;
        if (billingFilter === 'high_traffic' && !((b.maxMonthlyTraffic ?? 0) >= 500)) return false;
        if (couponOnly && !(b.couponCode && b.couponStatus !== 'CONFLICT')) return false;
        if (clientFilter === 'third_party' && b.supportsThirdPartySub !== true) return false;
        if (clientFilter === 'proprietary' && !b.clientMode.startsWith('proprietary')) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return (a.minMonthlyPrice ?? 9999) - (b.minMonthlyPrice ?? 9999);
        if (sortBy === 'annual_asc') return (a.minAnnualPrice ?? 9999) - (b.minAnnualPrice ?? 9999);
        if (sortBy === 'traffic_desc') return (b.maxMonthlyTraffic ?? 0) - (a.maxMonthlyTraffic ?? 0);
        if (sortBy === 'unit_cost') return (a.bestMonthlyCnyPerGb ?? 99) - (b.bestMonthlyCnyPerGb ?? 99);
        return (
          b.objectiveEvaluation.score - a.objectiveEvaluation.score ||
          (a.minMonthlyPrice ?? 999) - (b.minMonthlyPrice ?? 999)
        );
      });
  }, [sourceBrands, routeFilter, billingFilter, couponOnly, clientFilter, search, sortBy]);

  const displayedObjective = compact ? objectiveList.slice(0, 10) : objectiveList;

  const gradeClass = (grade: string) => {
    if (grade === 'S级') return 'ak-pill ak-pill-indigo';
    if (grade === 'A级') return 'ak-pill ak-pill-emerald';
    if (grade === 'B级') return 'ak-pill ak-pill-glacier';
    return 'ak-pill ak-pill-amber';
  };

  return (
    <div>
      {/* Dual-Track Mode Switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' }} role="tablist" aria-label="排行榜模式切换">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'objective'}
          className={tab === 'objective' ? 'ak-btn ak-btn-primary ak-btn-sm' : 'ak-btn ak-btn-secondary ak-btn-sm'}
          onClick={() => setTab('objective')}
        >
          B. 客观资料评价榜（全库 {sourceBrands.length} 家 · 佣金权重 = 0）
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'commercial'}
          className={tab === 'commercial' ? 'ak-btn ak-btn-primary ak-btn-sm' : 'ak-btn ak-btn-secondary ak-btn-sm'}
          onClick={() => setTab('commercial')}
        >
          A. 商业推荐榜（主推可信云 + 4 家重点合作品牌）
        </button>
      </div>

      {tab === 'commercial' ? (
        <div>
          <div className="ak-disclosure" style={{ marginBottom: '16px' }}>
            <strong>商业推荐榜透明披露：</strong>本榜单按本项目授权商业推广顺序排列（可信云为第一商业主推），<strong>不代表客观性能或实测速度第一</strong>。点击外链注册可能为机场King带来佣金。
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {commercialList.map((b) => (
              <div
                key={b.brandId}
                className="ak-card ak-card-3d"
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  borderColor: b.commercialRank === 1 ? 'rgba(56, 189, 248, 0.55)' : undefined,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: '1 1 280px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '12px',
                      background: b.commercialRank === 1 ? 'var(--ak-grad-primary)' : '#0f172a',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    #{b.commercialRank}
                  </div>
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                      <a href={`/brands/${b.slug}/`} style={{ fontSize: '1.08rem', fontWeight: 800, color: '#09132b' }}>
                        {b.brandName}
                      </a>
                      <span className={b.commercialRank === 1 ? 'ak-pill ak-pill-glacier' : 'ak-pill ak-pill-slate'}>
                        {b.commercialRank === 1 ? '第一商业主推' : '重点商业品牌'}
                      </span>
                      <span className={gradeClass(b.objectiveEvaluation.grade)}>
                        客观资料评级：{b.objectiveEvaluation.grade}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#475569', marginTop: '4px' }}>
                      线路：{b.routeType} ｜ 月付起：{b.minMonthlyPrice ? `¥${b.minMonthlyPrice}` : '待核实'} ｜ 年付起：
                      {b.minAnnualPrice ? `¥${b.minAnnualPrice}` : '待核实'} ｜ 优惠码：
                      <code style={{ background: '#e9effa', padding: '1px 6px', borderRadius: '6px' }}>
                        {b.couponCode || '无'}
                      </code>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <a href={`/brands/${b.slug}/`} className="ak-btn ak-btn-secondary ak-btn-sm">
                    深度评测
                  </a>
                  {b.affiliateUrl && (
                    <a
                      href={b.affiliateUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener"
                      className="ak-btn ak-btn-primary ak-btn-sm"
                    >
                      官网注册 →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div
            style={{
              padding: '16px',
              borderRadius: '18px',
              background: '#ffffff',
              border: '1px solid rgba(15,23,42,0.08)',
              marginBottom: '16px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '10px',
            }}
          >
            <input
              type="search"
              className="ak-input"
              placeholder="筛选品牌名..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="按品牌名筛选排行榜"
            />
            <select className="ak-select" value={routeFilter} onChange={(e) => setRouteFilter(e.target.value)} aria-label="按线路筛选">
              <option value="all">全部线路类型</option>
              <option value="DEDICATED">IEPL / IPLC 全部专线</option>
              <option value="IEPL">IEPL 专线</option>
              <option value="IPLC">IPLC 专线</option>
              <option value="BGP">BGP 优化线路</option>
            </select>
            <select className="ak-select" value={billingFilter} onChange={(e) => setBillingFilter(e.target.value)} aria-label="按套餐类型筛选">
              <option value="all">全部套餐周期</option>
              <option value="monthly_under_25">月付 ≤ ¥25</option>
              <option value="annual_or_onetime">含年付或不限时流量包</option>
              <option value="annual_under_100">年付小包 ≤ ¥100</option>
              <option value="high_traffic">月流量 ≥ 500GB 大流量</option>
              <option value="one_time">提供一次性不限时包</option>
            </select>
            <select className="ak-select" value={clientFilter} onChange={(e) => setClientFilter(e.target.value)} aria-label="按客户端模式筛选">
              <option value="all">全部客户端模式</option>
              <option value="third_party">支持第三方通用订阅</option>
              <option value="proprietary">专属/自研客户端登录</option>
            </select>
            <select className="ak-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="排序方式">
              <option value="score">按客观资料分降序</option>
              <option value="price_asc">按月付起步价升序</option>
              <option value="annual_asc">按年付小包价格升序</option>
              <option value="unit_cost">按月付每 GB 成本升序</option>
              <option value="traffic_desc">按最高月流量降序</option>
            </select>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.86rem',
                fontWeight: 600,
                color: '#334155',
                padding: '0 8px',
                cursor: 'pointer',
              }}
            >
              <input type="checkbox" checked={couponOnly} onChange={(e) => setCouponOnly(e.target.checked)} />
              仅看含优惠码
            </label>
          </div>

          <div style={{ fontSize: '0.82rem', color: '#64748b', marginBottom: '12px' }}>
            当前筛选命中 <strong style={{ color: '#09132b' }}>{objectiveList.length}</strong> 家品牌。客观资料评价分仅依据 8 项可核验资料维度计算（满分 90 分，商业权重 = 0）；实测性能维度（10 分）在无独立测速样本前恒为 <code>NOT_RUN (0)</code>。
          </div>

          <div className="ak-table-wrap">
            <table className="ak-table">
              <thead>
                <tr>
                  <th>序</th>
                  <th>品牌</th>
                  <th>客观评级</th>
                  <th>线路资料</th>
                  <th>月付起步</th>
                  <th>年付小包</th>
                  <th>最低月付单价</th>
                  <th>优惠码</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {displayedObjective.map((b, idx) => (
                  <tr key={b.brandId}>
                    <td className="ak-num" style={{ fontWeight: 700, color: '#09132b' }}>
                      {idx + 1}
                    </td>
                    <td>
                      <a href={`/brands/${b.slug}/`} style={{ fontWeight: 800, color: '#09132b' }}>
                        {b.brandName}
                      </a>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        {b.planCount} 档套餐 · {b.hasOneTimePlan ? '含不限时包' : '周期套餐'}
                      </div>
                    </td>
                    <td>
                      <span className={gradeClass(b.objectiveEvaluation.grade)}>{b.objectiveEvaluation.grade}</span>
                      <div className="ak-num" style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px' }}>
                        {b.objectiveEvaluation.score} / 90 分
                      </div>
                    </td>
                    <td>{b.routeType}</td>
                    <td className="ak-num" style={{ fontWeight: 700 }}>
                      {b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}` : '待核实'}
                    </td>
                    <td className="ak-num">{b.minAnnualPrice !== null ? `¥${b.minAnnualPrice}/年` : '无/待核实'}</td>
                    <td className="ak-num">
                      {b.bestMonthlyCnyPerGb !== null ? `¥${b.bestMonthlyCnyPerGb.toFixed(3)}/GB` : '待核实'}
                    </td>
                    <td>
                      {b.couponCode ? (
                        <code style={{ background: '#e9effa', padding: '2px 7px', borderRadius: '6px', fontWeight: 700 }}>
                          {b.couponCode}
                        </code>
                      ) : b.couponStatus === 'CONFLICT' ? (
                        <span className="ak-pill ak-pill-rose">待复核</span>
                      ) : (
                        <span style={{ color: '#94a3b8' }}>暂无</span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <a href={`/brands/${b.slug}/`} className="ak-btn ak-btn-secondary ak-btn-sm">
                          档案
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {compact && objectiveList.length > 10 && (
            <div style={{ textAlign: 'center', marginTop: '18px' }}>
              <a href="/ranking/overall/" className="ak-btn ak-btn-secondary">
                查看全部 {sourceBrands.length} 家品牌完整排行榜 →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
