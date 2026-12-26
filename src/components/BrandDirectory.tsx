import React, { useMemo, useState } from 'react';
import type { BrandRecord } from '../types/data';
import { brands as allBrands } from '../lib/data';

interface Props {
  brands?: BrandRecord[];
}

export default function BrandDirectory({ brands }: Props) {
  const sourceBrands = brands ?? allBrands;
  const [search, setSearch] = useState('');
  const [route, setRoute] = useState('all');
  const [scenario, setScenario] = useState('all');
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sourceBrands
      .filter((b) => {
        if (
          q &&
          !b.brandName.toLowerCase().includes(q) &&
          !b.aliases.some((a) => a.toLowerCase().includes(q)) &&
          !(b.couponCode || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        if (route !== 'all') {
          if (route === 'IEPL' && !b.routeType.includes('IEPL')) return false;
          if (route === 'IPLC' && !b.routeType.includes('IPLC')) return false;
          if (route === 'BGP' && !b.routeType.includes('BGP')) return false;
          if (route === 'one_time' && !b.hasOneTimePlan) return false;
        }
        if (scenario !== 'all' && !b.scenarios.includes(scenario)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sort === 'price_asc') return (a.minMonthlyPrice ?? 999) - (b.minMonthlyPrice ?? 999);
        if (sort === 'score_desc') return b.objectiveEvaluation.score - a.objectiveEvaluation.score;
        if (sort === 'plans_desc') return b.planCount - a.planCount;
        return (a.commercialRank ?? 999) - (b.commercialRank ?? 999);
      });
  }, [sourceBrands, search, route, scenario, sort]);

  return (
    <div>
      <div
        className="ak-card"
        style={{
          padding: '18px',
          marginBottom: '22px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '12px',
        }}
      >
        <input
          type="search"
          className="ak-input"
          placeholder="搜索品牌、别名或优惠码..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="搜索机场品牌"
        />
        <select className="ak-select" value={route} onChange={(e) => setRoute(e.target.value)} aria-label="按线路筛选">
          <option value="all">全部线路与特性</option>
          <option value="IEPL">IEPL 专线</option>
          <option value="IPLC">IPLC 专线</option>
          <option value="BGP">BGP 智能优化</option>
          <option value="one_time">含一次性不限时流量包</option>
        </select>
        <select className="ak-select" value={scenario} onChange={(e) => setScenario(e.target.value)} aria-label="按场景筛选">
          <option value="all">全部使用场景</option>
          <option value="专线稳定">专线稳定</option>
          <option value="学生低预算">学生低预算</option>
          <option value="AI工具场景">AI 工具场景</option>
          <option value="流媒体场景">流媒体场景</option>
          <option value="备用不限时">备用不限时</option>
          <option value="大流量重度">大流量重度</option>
        </select>
        <select className="ak-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="品牌排序方式">
          <option value="default">默认排序（含主推标识）</option>
          <option value="score_desc">按客观资料评分降序</option>
          <option value="price_asc">按月付起步价升序</option>
          <option value="plans_desc">按收录套餐档数降序</option>
        </select>
      </div>

      <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }}>
        共显示 <strong style={{ color: '#09132b' }}>{filtered.length}</strong> / {sourceBrands.length} 家独立建档品牌。所有资料均标注来源与待核实边界。
      </div>

      {filtered.length === 0 ? (
        <div className="ak-card" style={{ textAlign: 'center', padding: '36px' }}>
          <p style={{ margin: '0 0 12px', color: '#475569' }}>当前筛选条件下暂无匹配品牌。</p>
          <button
            type="button"
            className="ak-btn ak-btn-secondary ak-btn-sm"
            onClick={() => {
              setSearch('');
              setRoute('all');
              setScenario('all');
            }}
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="ak-grid-3">
          {filtered.map((b) => (
            <article
              key={b.brandId}
              className="ak-card ak-card-3d"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px',
                borderColor: b.commercialRank === 1 ? 'rgba(56, 189, 248, 0.55)' : undefined,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: `linear-gradient(140deg,#09132b 0%,#152852 55%,${b.logo.accent} 145%)`,
                        color: '#fff',
                        fontWeight: 800,
                        fontSize: '0.84rem',
                        flexShrink: 0,
                      }}
                    >
                      {b.logo.initials}
                    </span>
                    <div>
                      <a href={`/brands/${b.slug}/`} style={{ fontWeight: 800, fontSize: '1.05rem', color: '#09132b' }}>
                        {b.brandName}
                      </a>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{b.routeType}</div>
                    </div>
                  </div>
                  <span
                    className={
                      b.commercialRank === 1
                        ? 'ak-pill ak-pill-glacier'
                        : b.objectiveEvaluation.grade === 'S级'
                        ? 'ak-pill ak-pill-indigo'
                        : 'ak-pill ak-pill-slate'
                    }
                  >
                    {b.commercialRank === 1 ? '第一主推' : b.objectiveEvaluation.grade}
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '8px',
                    padding: '10px',
                    borderRadius: '14px',
                    background: '#f4f7fc',
                    marginBottom: '12px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>月付起步</div>
                    <strong className="ak-num" style={{ fontSize: '0.94rem', color: '#09132b' }}>
                      {b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}` : '待核实'}
                    </strong>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>年付小包</div>
                    <strong className="ak-num" style={{ fontSize: '0.94rem', color: '#09132b' }}>
                      {b.minAnnualPrice !== null ? `¥${b.minAnnualPrice}` : '无/待核'}
                    </strong>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>收录档位</div>
                    <strong className="ak-num" style={{ fontSize: '0.94rem', color: '#09132b' }}>
                      {b.planCount} 档
                    </strong>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {b.trafficMultiplier === 1 && <span className="ak-pill ak-pill-emerald">1x 倍率</span>}
                  {b.hasOneTimePlan && <span className="ak-pill ak-pill-amber">含不限时包</span>}
                  {b.couponCode && b.couponStatus !== 'CONFLICT' && (
                    <span className="ak-pill ak-pill-glacier">码: {b.couponCode}</span>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', paddingTop: '10px', borderTop: '1px solid rgba(15,23,42,0.06)' }}>
                <a href={`/brands/${b.slug}/`} className="ak-btn ak-btn-secondary ak-btn-sm" style={{ flex: 1 }}>
                  详情评测
                </a>
                {b.affiliateUrl && (
                  <a
                    href={b.affiliateUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener"
                    className="ak-btn ak-btn-primary ak-btn-sm"
                    style={{ flex: 1 }}
                  >
                    官网入口
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
