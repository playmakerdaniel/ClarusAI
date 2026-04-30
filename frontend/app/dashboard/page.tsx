'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import StockSearch from '@/components/StockSearch'

type User = {
  id: string
  email: string
  name: string
}

const WATCHLIST_SYMBOLS = ['AAPL', 'MSFT', 'GOOGL', 'NVDA', 'AMZN']

const MARKET = [
  { label: 'S&P 500', val: '5,234',  chg: '+0.84%', up: true  },
  { label: 'NASDAQ',  val: '16,340', chg: '+1.12%', up: true  },
  { label: 'DOW',     val: '38,790', chg: '−0.21%', up: false },
  { label: 'VIX',     val: '14.32',  chg: '−1.05%', up: null  },
]

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

// Simple gear icon — no extra dep needed
function GearIcon() {
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loadingUser, setLoadingUser] = useState(true)

  useEffect(() => {
    const access = localStorage.getItem('access')
    if (!access) { router.push('/login'); return }

    try {
      const payload = JSON.parse(atob(access.split('.')[1]))
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/${payload.user_id}/`, {
        headers: { Authorization: `Bearer ${access}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => { if (data) setUser(data) })
        .catch(() => {})
        .finally(() => setLoadingUser(false))
    } catch {
      setLoadingUser(false)
    }
  }, [router])

  if (loadingUser) {
    return (
      <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span className="font-mono-custom" style={{ color: '#333', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Loading…
        </span>
      </div>
    )
  }

  return (
    <>
      <style>{`
        body { font-family: 'DM Sans', sans-serif; background: #000; }
        .font-display { font-family: 'DM Serif Display', serif; }
        .font-mono-custom { font-family: 'DM Mono', monospace; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.5s ease forwards; }
        .d1 { animation-delay: 0.05s; opacity: 0; }
        .d2 { animation-delay: 0.12s; opacity: 0; }
        .d3 { animation-delay: 0.19s; opacity: 0; }
        .d4 { animation-delay: 0.26s; opacity: 0; }
        .d5 { animation-delay: 0.33s; opacity: 0; }
        .d6 { animation-delay: 0.40s; opacity: 0; }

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

        .card {
          border: 1px solid #1a1a1a;
          border-radius: 16px;
          background: rgba(255,255,255,0.02);
        }
        .card-hover {
          transition: background 0.2s, border-color 0.2s;
        }
        .card-hover:hover {
          background: rgba(255,255,255,0.05);
          border-color: #2a2a2a;
        }

        .label {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #444;
        }

        .market-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        @media (max-width: 640px) {
          .market-grid { grid-template-columns: repeat(2, 1fr); }
        }

        .popular-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 10px;
        }
        @media (max-width: 768px) {
          .popular-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 480px) {
          .popular-grid { grid-template-columns: repeat(2, 1fr); }
        }

        .bottom-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 12px;
        }
        @media (max-width: 640px) {
          .bottom-grid { grid-template-columns: 1fr; }
        }

        .logout-btn {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: #444;
          background: none;
          border: 1px solid #1a1a1a;
          border-radius: 8px;
          padding: 6px 12px;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
        }
        .logout-btn:hover { color: #f87171; border-color: rgba(248,113,113,0.3); }

        .settings-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #333;
          background: none;
          border: 1px solid #1a1a1a;
          border-radius: 8px;
          padding: 5px 7px;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
          text-decoration: none;
        }
        .settings-btn:hover {
          color: #4ade80;
          border-color: rgba(74,222,128,0.25);
          background: rgba(74,222,128,0.05);
        }
      `}</style>

      <div className="grid-bg" />
      <div className="glow" />

      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>

        <main style={{ maxWidth: '960px', margin: '0 auto', padding: '52px 24px 80px', display: 'flex', flexDirection: 'column', gap: '32px' }}>

          {/* Greeting */}
          <div className="fade-up d1">
            <p className="font-mono-custom" style={{ color: '#4ade80', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '10px' }}>
              {greeting()}
            </p>
            <h1 className="font-display" style={{ fontSize: '40px', lineHeight: 1.1, color: '#fff', margin: 0 }}>
              {user?.name ?? 'Investor'}
            </h1>
          </div>

          {/* Market strip */}
          <div className="market-grid fade-up d2">
            {MARKET.map((m) => (
              <div key={m.label} className="card" style={{ padding: '14px 16px' }}>
                <div className="label" style={{ marginBottom: '8px' }}>{m.label}</div>
                <div className="font-mono-custom" style={{ color: '#fff', fontSize: '15px', fontWeight: 600, marginBottom: '4px' }}>
                  {m.val}
                </div>
                <div className="font-mono-custom" style={{
                  fontSize: '12px',
                  color: m.up === true ? '#4ade80' : m.up === false ? '#f87171' : '#555',
                }}>
                  {m.chg}
                </div>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="card fade-up d3" style={{ padding: '24px' }}>
            <div className="label" style={{ marginBottom: '16px' }}>Search Stocks</div>
            <StockSearch
              onSelect={(stock) => router.push(`/stocks/${stock.symbol.toLowerCase()}`)}
            />
          </div>

          {/* Popular */}
          <div className="fade-up d4">
            <div className="label" style={{ marginBottom: '14px' }}>Popular Stocks</div>
            <div className="popular-grid">
              {WATCHLIST_SYMBOLS.map((sym) => (
                <Link
                  key={sym}
                  href={`/stocks/${sym.toLowerCase()}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="card card-hover"
                    style={{ padding: '18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                  >
                    <span style={{ color: '#fff', fontWeight: 700, fontSize: '15px', fontFamily: 'DM Mono, monospace' }}>{sym}</span>
                    <span style={{ color: '#4ade80', fontSize: '11px', fontFamily: 'DM Mono, monospace' }}>View →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div className="bottom-grid fade-up d5">
            {/* Info card */}
            <div className="card" style={{ padding: '24px' }}>
              <div className="label" style={{ marginBottom: '14px' }}>Get started</div>
              <p className="font-display" style={{ color: '#fff', fontSize: '20px', lineHeight: 1.4, marginBottom: '10px' }}>
                What would you like to research today?
              </p>
              <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>
                Search any ticker above for a full breakdown — financials, analyst ratings,
                moving averages, and an AI-generated summary.
              </p>
            </div>

            {/* Account card */}
            <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              {/* Header row with settings icon */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div className="label">Account</div>
                <Link href="/settings" className="settings-btn" title="Preferences">
                  <GearIcon />
                </Link>
              </div>

              <div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)',
                  borderRadius: '8px', padding: '5px 10px', marginBottom: '14px',
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', display: 'inline-block', animation: 'pulse 2s infinite' }} />
                  <span className="font-mono-custom" style={{ color: '#4ade80', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Active</span>
                </div>
                <div style={{ color: '#fff', fontWeight: 600, marginBottom: '4px' }}>{user?.name}</div>
                <div style={{ color: '#555', fontSize: '13px' }}>{user?.email}</div>
              </div>
            </div>
          </div>

        </main>
      </div>
    </>
  )
}