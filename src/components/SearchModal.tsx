import React, { useEffect, useRef, useState } from 'react';

interface SearchResult {
  url: string;
  meta?: { title?: string };
  excerpt?: string;
}

const QUICK_QUERIES = ['可信云', 'IEPL', 'kexin888', 'Clash Verge', '不限时', '暮光加速', '流量倍率', 'Shadowrocket'];

export default function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'unavailable'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);
  const pfRef = useRef<any>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('ak:open-search', onOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('ak:open-search', onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
      if (!pfRef.current) {
        const pfPath = '/pagefind/pagefind.js';
        import(/* @vite-ignore */ pfPath)
          .then(async (mod) => {
            await mod.init?.();
            pfRef.current = mod;
            setStatus('ready');
          })
          .catch(() => {
            setStatus('unavailable');
          });
      }
    }
  }, [open]);

  useEffect(() => {
    let cancelled = false;
    async function runSearch() {
      const trimmed = query.trim();
      if (!trimmed) {
        setResults([]);
        return;
      }
      if (!pfRef.current) return;
      setStatus('loading');
      try {
        const res = await pfRef.current.search(trimmed);
        const top = await Promise.all((res.results || []).slice(0, 12).map((r: any) => r.data()));
        if (!cancelled) {
          setResults(top);
          setStatus('ready');
        }
      } catch {
        if (!cancelled) setStatus('unavailable');
      }
    }
    const timer = setTimeout(runSearch, 140);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="全站全文检索"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 140,
        background: 'rgba(5, 11, 26, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: 'min(8vh, 64px) 16px 24px',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '680px',
          background: '#ffffff',
          borderRadius: '22px',
          boxShadow: '0 32px 72px -20px rgba(5, 11, 26, 0.6)',
          overflow: 'hidden',
          border: '1px solid rgba(56, 189, 248, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '16px 18px', borderBottom: '1px solid rgba(15,23,42,0.08)' }}>
          <input
            ref={inputRef}
            type="search"
            className="ak-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索机场品牌、优惠码、IEPL、Clash Verge Rev、套餐价格..."
            aria-label="输入搜索关键词"
            style={{ border: 'none', boxShadow: 'none', padding: '6px 4px', minHeight: '36px' }}
          />
          <button
            type="button"
            className="ak-btn ak-btn-secondary ak-btn-sm"
            onClick={() => setOpen(false)}
            aria-label="关闭搜索窗口"
            style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            关闭
          </button>
        </div>

        <div style={{ padding: '14px 18px 20px', maxHeight: '66vh', overflowY: 'auto' }}>
          {!query.trim() && (
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '10px' }}>热门快捷检索词</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {QUICK_QUERIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="ak-pill ak-pill-glacier"
                    style={{ border: 'none', cursor: 'pointer', padding: '7px 12px', fontSize: '0.82rem' }}
                    onClick={() => setQuery(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {status === 'unavailable' && query.trim() && (
            <div style={{ padding: '14px', borderRadius: '14px', background: '#f8fafc', color: '#475569', fontSize: '0.88rem' }}>
              当前处于开发模式，Pagefind 索引在静态生产构建（<code>npm run build:production</code>）后启用。您可直接浏览 <a href="/brands/">34 家品牌库</a> 或 <a href="/coupons/">优惠码专区</a>。
            </div>
          )}

          {status === 'loading' && <p style={{ fontSize: '0.9rem', color: '#64748b' }}>正在检索全站静态索引...</p>}

          {status === 'ready' && query.trim() && results.length === 0 && (
            <div style={{ padding: '18px', borderRadius: '14px', background: '#f8fafc', color: '#475569', fontSize: '0.9rem' }}>
              未找到与「<strong>{query}</strong>」匹配的静态页面。建议尝试品牌简称（如“可信云”“暮光”）、协议名（VLESS/IEPL）或客户端名称。
            </div>
          )}

          {results.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>找到 {results.length} 条相关结果</div>
              {results.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'block',
                    padding: '12px 14px',
                    borderRadius: '14px',
                    border: '1px solid rgba(15,23,42,0.08)',
                    background: '#f8fafc',
                  }}
                >
                  <div style={{ fontWeight: 700, color: '#09132b', marginBottom: '4px' }}>
                    {item.meta?.title || item.url}
                  </div>
                  {item.excerpt && (
                    <div
                      style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.55 }}
                      dangerouslySetInnerHTML={{ __html: item.excerpt }}
                    />
                  )}
                  <div style={{ fontSize: '0.76rem', color: '#0284c7', marginTop: '4px' }}>{item.url}</div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
