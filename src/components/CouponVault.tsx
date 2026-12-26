import React, { useMemo, useState } from 'react';
import type { BrandRecord, CouponRecord } from '../types/data';
import { brands as allBrands, coupons as allCoupons } from '../lib/data';

interface Props {
  coupons?: CouponRecord[];
  brands?: BrandRecord[];
  brandId?: string;
  compact?: boolean;
}

export default function CouponVault({ coupons, brands, brandId, compact = false }: Props) {
  const sourceBrands = brands ?? allBrands;
  const sourceCoupons = useMemo(() => {
    const base = coupons ?? allCoupons;
    return brandId ? base.filter((c) => c.brandId === brandId) : base;
  }, [coupons, brandId]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const brandMap = useMemo(() => {
    const m = new Map<string, BrandRecord>();
    sourceBrands.forEach((b) => m.set(b.brandId, b));
    return m;
  }, [sourceBrands]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sourceCoupons.filter((c) => {
      if (
        q &&
        !c.brandName.toLowerCase().includes(q) &&
        !(c.code || '').toLowerCase().includes(q) &&
        !c.discountLabel.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (statusFilter === 'active' && c.status !== 'ACTIVE_REPORTED') return false;
      if (statusFilter === 'pending' && c.status !== 'PENDING' && c.status !== 'CONFLICT') return false;
      return true;
    });
  }, [sourceCoupons, search, statusFilter]);

  const list = compact ? filtered.slice(0, 6) : filtered;

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode((cur) => (cur === code ? null : cur)), 2400);
  };

  const badgeForStatus = (status: string) => {
    if (status === 'ACTIVE_REPORTED') return { cls: 'ak-pill ak-pill-emerald', text: '资料标注可用' };
    if (status === 'CONFLICT') return { cls: 'ak-pill ak-pill-rose', text: '存在识别冲突' };
    if (status === 'EXPIRED') return { cls: 'ak-pill ak-pill-slate', text: '已过期' };
    return { cls: 'ak-pill ak-pill-amber', text: '待结账页核验' };
  };

  return (
    <div>
      {!compact && !brandId && (
        <div
          className="ak-card"
          style={{
            padding: '16px',
            marginBottom: '20px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
          }}
        >
          <input
            type="search"
            className="ak-input"
            placeholder="输入品牌名或优惠码检索（如 kexin888、mm88）..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="检索机场优惠码"
          />
          <select
            className="ak-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="按优惠码状态筛选"
          >
            <option value="all">全部优惠记录（{sourceCoupons.length} 条）</option>
            <option value="active">资料已标注明确折数</option>
            <option value="pending">待核验 / 存在版本冲突</option>
          </select>
        </div>
      )}

      <div className="ak-grid-3">
        {list.map((c) => {
          const brand = brandMap.get(c.brandId);
          const badge = badgeForStatus(c.status);
          return (
            <article
              key={c.couponId}
              className="ak-card ak-card-3d"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
                borderStyle: 'dashed',
                borderWidth: '1.5px',
                borderColor: c.brandId === 'trusted-cloud' ? 'rgba(56, 189, 248, 0.7)' : 'rgba(99, 102, 241, 0.28)',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <a href={`/brands/${brand?.slug || c.brandId}/`} style={{ fontWeight: 800, fontSize: '1.05rem', color: '#09132b' }}>
                    {c.brandName}
                  </a>
                  <span className={badge.cls}>{badge.text}</span>
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0284c7', marginBottom: '8px' }}>
                  {c.discountLabel}
                </div>
                <p style={{ fontSize: '0.82rem', color: '#475569', margin: '0 0 8px' }}>
                  <strong>适用：</strong>
                  {c.applicablePlans}
                </p>
                {c.excludedPlans.length > 0 && (
                  <p style={{ fontSize: '0.8rem', color: '#be123c', margin: '0 0 8px' }}>
                    <strong>不适用：</strong>
                    {c.excludedPlans.join('、')}
                  </p>
                )}
                {c.conflictNote && (
                  <div className="ak-conflict-box" style={{ padding: '8px 10px', fontSize: '0.77rem', marginTop: '6px' }}>
                    {c.conflictNote}
                  </div>
                )}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  {c.code ? (
                    <>
                      <code
                        style={{
                          flex: 1,
                          padding: '9px 12px',
                          borderRadius: '10px',
                          background: '#09132b',
                          color: '#7dd3fc',
                          fontFamily: 'var(--ak-font-mono)',
                          fontWeight: 700,
                          fontSize: '0.94rem',
                          textAlign: 'center',
                          letterSpacing: '0.04em',
                        }}
                      >
                        {c.code}
                      </code>
                      <button type="button" className="ak-btn ak-btn-primary ak-btn-sm" onClick={() => handleCopy(c.code!)}>
                        {copiedCode === c.code ? '已复制 ✓' : '复制'}
                      </button>
                    </>
                  ) : (
                    <div
                      style={{
                        flex: 1,
                        padding: '9px 12px',
                        borderRadius: '10px',
                        background: '#fff1f2',
                        color: '#9f1239',
                        fontSize: '0.82rem',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      存在 OCR 冲突，核实前不提供复制
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem', color: '#64748b' }}>
                  <span>核验：{c.checkedAt}</span>
                  {brand?.affiliateUrl && (
                    <a href={brand.affiliateUrl} target="_blank" rel="nofollow sponsored noopener" style={{ fontWeight: 700 }}>
                      前往官网验证 →
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {copiedCode && (
        <div className="ak-toast" role="status" aria-live="polite">
          已复制优惠码 <code>{copiedCode}</code>，请在目标品牌结账页核验实际折后金额。
        </div>
      )}
    </div>
  );
}
