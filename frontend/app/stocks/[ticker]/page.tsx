'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

type StockInfo = {
  symbol: string
  asset_type?: string
  name?: string
  description?: string
  exchange?: string
  currency?: string
  country?: string
  sector?: string
  industry?: string
  address?: string
  website?: string
  market_cap?: string
  ebitda?: string
  pe_ratio?: string
  peg_ratio?: string
  eps?: string
  book_value?: string
  revenue_ttm?: string
  gross_profit_ttm?: string
  profit_margin?: string
  operating_margin_ttm?: string
  return_on_assets?: string
  return_on_equity?: string
  beta?: string
  '52_week_high'?: string
  '52_week_low'?: string
  '50_day_moving_average'?: string
  '200_day_moving_average'?: string
  analyst_rating_strong_buy?: string
  analyst_rating_buy?: string
  analyst_rating_hold?: string
  analyst_rating_sell?: string
  analyst_rating_strong_sell?: string
  analyst_target_price?: string
}

type GeminiResponse = {
  summ_response?: string
}

const clean = (val: any): string | null => {
  if (val === null || val === undefined) return null
  if (val === 'None' || val === 'N/A' || val === '') return null
  return val
}

export default function StockPage() {
  const { ticker } = useParams<{ ticker: string }>()
  const router = useRouter()

  const [stockInfo, setStockInfo] = useState<StockInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [geminiResponse, setAIResponse] = useState<GeminiResponse | null>(null)

  useEffect(() => {
    if (!ticker) return
    const fetchStock = async () => {
      try {
        setLoading(true); setError(null); setStockInfo(null); setAIResponse(null)
        const [res, summ] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/devstockInfo/${ticker}`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/aiResponse/${ticker}`),
        ])
        if (!res.ok) throw new Error(`Stock request failed: ${res.status}`)
        if (!summ.ok) throw new Error(`AI request failed: ${summ.status}`)
        const [data, summ_res] = await Promise.all([res.json(), summ.json()])
        setStockInfo(data)
        setAIResponse(summ_res)
      } catch (err: any) {
        setError(err?.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }
    fetchStock()
  }, [ticker])

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className="font-mono-custom" style={{ color: '#333', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
        Loading {ticker?.toUpperCase()}…
      </span>
    </div>
  )

  if (error) return (
    <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ maxWidth: '480px', width: '100%', border: '1px solid rgba(248,113,113,0.2)', background: 'rgba(248,113,113,0.05)', borderRadius: '16px', padding: '28px' }}>
        <div className="font-mono-custom" style={{ color: '#f87171', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '10px' }}>Error</div>
        <div style={{ color: '#fca5a5', fontSize: '14px', marginBottom: '8px' }}>{error}</div>
        <div style={{ color: '#555', fontSize: '12px', marginBottom: '20px' }}>Check Django is running + CORS enabled + endpoint correct.</div>
        <button onClick={() => router.back()} style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: '#555', background: 'none', border: '1px solid #1a1a1a', borderRadius: '8px', padding: '7px 14px', cursor: 'pointer' }}>
          ← Go back
        </button>
      </div>
    </div>
  )

  if (!stockInfo?.symbol) return (
    <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ color: '#555' }}>No stock data found.</span>
    </div>
  )

  const website = clean(stockInfo.website)
  let hostname: string | null = null
  try { hostname = website ? new URL(website).hostname.replace(/^www\./, '') : null } catch {}

  const strongBuy  = parseInt(clean(stockInfo.analyst_rating_strong_buy)  || '0')
  const buy        = parseInt(clean(stockInfo.analyst_rating_buy)          || '0')
  const hold       = parseInt(clean(stockInfo.analyst_rating_hold)         || '0')
  const sell       = parseInt(clean(stockInfo.analyst_rating_sell)         || '0')
  const strongSell = parseInt(clean(stockInfo.analyst_rating_strong_sell)  || '0')
  const totalRatings = strongBuy + buy + hold + sell + strongSell

  const ratingData = totalRatings > 0 ? [
    { label: 'Strong Buy',  count: strongBuy,  color: '#22c55e', percent: (strongBuy  / totalRatings) * 100 },
    { label: 'Buy',         count: buy,         color: '#4ade80', percent: (buy        / totalRatings) * 100 },
    { label: 'Hold',        count: hold,        color: '#eab308', percent: (hold       / totalRatings) * 100 },
    { label: 'Sell',        count: sell,        color: '#f87171', percent: (sell       / totalRatings) * 100 },
    { label: 'Strong Sell', count: strongSell,  color: '#ef4444', percent: (strongSell / totalRatings) * 100 },
  ] : null

  return (
    <>
      <style>{`
        body { font-family: 'DM Sans', sans-serif; background: #000; }
        .font-display { font-family: 'DM Serif Display', serif; }
        .font-mono-custom { font-family: 'DM Mono', monospace; }

        .grid-bg {
          position: fixed; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none; z-index: 0;
        }
        .glow {
          position: fixed; top: -200px; left: 50%; transform: translateX(-50%);
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(74,222,128,0.04) 0%, transparent 70%);
          pointer-events: none; z-index: 0;
        }

        .card { border: 1px solid #1a1a1a; border-radius: 16px; background: rgba(255,255,255,0.02); }
        .label { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: #444; }

        .stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        @media (max-width: 640px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } }

        .main-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 768px) { .main-grid { grid-template-columns: 1fr; } }

        .fin-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 20px; }

        .back-btn {
          font-family: 'DM Mono', monospace; font-size: 12px; color: #444;
          background: none; border: 1px solid #1a1a1a; border-radius: 8px;
          padding: 7px 14px; cursor: pointer; transition: color 0.2s, border-color 0.2s;
        }
        .back-btn:hover { color: #fff; border-color: #2a2a2a; }

        .website-link { color: #555; font-size: 13px; text-decoration: none; transition: color 0.2s; }
        .website-link:hover { color: #4ade80; }
      `}</style>

      <div className="grid-bg" />
      <div className="glow" />

      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>

        {/* Nav — global Navbar.tsx handles this, just back button here if needed */}

        <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '48px 24px 80px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Back */}
          <div>
            <button className="back-btn" onClick={() => router.back()}>← Back</button>
          </div>

          {/* Header */}
          <div className="card" style={{ padding: '28px 32px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: clean(stockInfo.description) ? '20px' : '0' }}>
              {hostname && (
                <img
                  src={`https://www.google.com/s2/favicons?domain=${hostname}&sz=128`}
                  alt=""
                  style={{ width: '56px', height: '56px', borderRadius: '12px', border: '1px solid #1a1a1a', background: '#000', flexShrink: 0 }}
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', marginBottom: '6px' }}>
                  <h1 className="font-display" style={{ fontSize: '32px', color: '#fff', margin: 0 }}>
                    {clean(stockInfo.name) || stockInfo.symbol}
                  </h1>
                  {clean(stockInfo.name) && (
                    <span className="font-mono-custom" style={{ color: '#4ade80', fontSize: '14px' }}>
                      {stockInfo.symbol}
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center', marginBottom: '8px' }}>
                  {[clean(stockInfo.exchange), clean(stockInfo.sector), clean(stockInfo.industry), clean(stockInfo.country)]
                    .filter(Boolean)
                    .map((v, i) => (
                      <span key={i} className="font-mono-custom" style={{ fontSize: '11px', color: '#444' }}>
                        {i > 0 && <span style={{ marginRight: '6px' }}>·</span>}{v}
                      </span>
                    ))}
                </div>
                {website && (
                  <a href={website} target="_blank" rel="noopener noreferrer" className="website-link">
                    {hostname}
                  </a>
                )}
              </div>
            </div>
            {clean(stockInfo.description) && (
              <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.75, margin: 0, borderTop: '1px solid #111', paddingTop: '20px' }}>
                {stockInfo.description}
              </p>
            )}
          </div>

          {/* Hero stats */}
          <div className="stat-grid">
            {[
              { label: 'Market Cap', value: stockInfo.market_cap },
              { label: 'P/E Ratio',  value: stockInfo.pe_ratio   },
              { label: 'EPS',        value: stockInfo.eps         },
              { label: 'Beta',       value: stockInfo.beta        },
            ].map(({ label, value }) => (
              <div key={label} className="card" style={{ padding: '16px 18px' }}>
                <div className="label" style={{ marginBottom: '8px' }}>{label}</div>
                <div className="font-mono-custom" style={{ color: '#fff', fontSize: '20px', fontWeight: 700 }}>
                  {clean(value) ?? <span style={{ color: '#333' }}>—</span>}
                </div>
              </div>
            ))}
          </div>

          {/* AI Summary */}
          <div className="card" style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              <span className="font-mono-custom" style={{ color: '#4ade80', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                AI Summary
              </span>
            </div>
            <p style={{ color: '#888', fontSize: '14px', lineHeight: 1.8, margin: 0 }}>
              {clean(geminiResponse?.summ_response) ?? <span style={{ color: '#333' }}>No summary available.</span>}
            </p>
          </div>

          {/* Main grid */}
          <div className="main-grid">

            {/* Analyst Ratings */}
            {ratingData && (
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <span className="label">Analyst Ratings</span>
                  <span className="font-mono-custom" style={{ color: '#444', fontSize: '11px' }}>{totalRatings} analysts</span>
                </div>
                {clean(stockInfo.analyst_target_price) && (
                  <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #111' }}>
                    <div className="label" style={{ marginBottom: '6px' }}>Target Price</div>
                    <div className="font-mono-custom" style={{ color: '#fff', fontSize: '24px', fontWeight: 700 }}>
                      ${stockInfo.analyst_target_price}
                    </div>
                  </div>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {ratingData.filter(r => r.count > 0).map((r) => (
                    <div key={r.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ color: '#888', fontSize: '13px' }}>{r.label}</span>
                        <span className="font-mono-custom" style={{ color: '#444', fontSize: '12px' }}>{r.count}</span>
                      </div>
                      <div style={{ height: '4px', background: '#111', borderRadius: '99px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${r.percent}%`, background: r.color, borderRadius: '99px', transition: 'width 0.6s ease' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Performance */}
            <div className="card" style={{ padding: '24px' }}>
              <div className="label" style={{ marginBottom: '20px' }}>Performance</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                {[
                  { label: '52W Low',  value: stockInfo['52_week_low']  },
                  { label: '52W High', value: stockInfo['52_week_high'] },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="label" style={{ marginBottom: '6px' }}>{label}</div>
                    <div className="font-mono-custom" style={{ color: '#fff', fontSize: '20px', fontWeight: 700 }}>
                      {clean(value) ?? <span style={{ color: '#333' }}>—</span>}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid #111', paddingTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  { label: '50 Day MA',  value: stockInfo['50_day_moving_average']  },
                  { label: '200 Day MA', value: stockInfo['200_day_moving_average'] },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="label" style={{ marginBottom: '6px' }}>{label}</div>
                    <div className="font-mono-custom" style={{ color: '#fff', fontSize: '16px', fontWeight: 600 }}>
                      {clean(value) ?? <span style={{ color: '#333' }}>—</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Financials */}
            <div className="card" style={{ padding: '24px' }}>
              <div className="label" style={{ marginBottom: '20px' }}>Financials (TTM)</div>
              <div className="fin-grid">
                {[
                  { label: 'Revenue',          value: stockInfo.revenue_ttm          },
                  { label: 'Gross Profit',     value: stockInfo.gross_profit_ttm     },
                  { label: 'EBITDA',           value: stockInfo.ebitda               },
                  { label: 'Profit Margin',    value: stockInfo.profit_margin        },
                  { label: 'Operating Margin', value: stockInfo.operating_margin_ttm },
                  { label: 'ROE',              value: stockInfo.return_on_equity     },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="label" style={{ marginBottom: '5px' }}>{label}</div>
                    <div className="font-mono-custom" style={{ color: '#ccc', fontSize: '14px', fontWeight: 600 }}>
                      {clean(value) ?? <span style={{ color: '#333' }}>—</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Valuation */}
            <div className="card" style={{ padding: '24px' }}>
              <div className="label" style={{ marginBottom: '20px' }}>Valuation</div>
              <div className="fin-grid">
                {[
                  { label: 'PEG Ratio',  value: stockInfo.peg_ratio       },
                  { label: 'Book Value', value: stockInfo.book_value       },
                  { label: 'ROA',        value: stockInfo.return_on_assets },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="label" style={{ marginBottom: '5px' }}>{label}</div>
                    <div className="font-mono-custom" style={{ color: '#ccc', fontSize: '14px', fontWeight: 600 }}>
                      {clean(value) ?? <span style={{ color: '#333' }}>—</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  )
}