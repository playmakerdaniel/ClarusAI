'use client'

import Link from 'next/link'

const AUTHORS = [
  'Daniel Burrows',
  'Fuhei Feng',
  'Jeremy Tan',
  'Leah Rosenbaum',
  'YuPheng Xiong',
]

// Initials avatar color — cycles through a small palette
const AVATAR_COLORS = [
  '#4ade80', // green
  '#60a5fa', // blue
  '#f472b6', // pink
  '#fb923c', // orange
  '#a78bfa', // purple
]

function initials(name: string) {
  return name.split(' ').map(n => n[0]).join('')
}

export default function About() {
  return (
    <>
      <style>{`
        body { font-family: 'DM Sans', sans-serif; background: #000; }
        .font-display { font-family: 'DM Serif Display', serif; }
        .font-mono-custom { font-family: 'DM Mono', monospace; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.6s ease forwards; }
        .d1 { animation-delay: 0.05s; opacity: 0; }
        .d2 { animation-delay: 0.15s; opacity: 0; }
        .d3 { animation-delay: 0.25s; opacity: 0; }
        .d4 { animation-delay: 0.35s; opacity: 0; }
        .d5 { animation-delay: 0.45s; opacity: 0; }

        .grid-bg {
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
          z-index: 0;
        }
        .glow {
          position: fixed;
          top: -200px;
          left: 50%;
          transform: translateX(-50%);
          width: 700px;
          height: 700px;
          background: radial-gradient(circle, rgba(74,222,128,0.04) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .author-card {
          display: flex;
          align-items: center;
          gap: 14px;
          border: 1px solid #1a1a1a;
          border-radius: 14px;
          background: rgba(255,255,255,0.02);
          padding: 14px 18px;
          transition: background 0.2s, border-color 0.2s;
        }
        .author-card:hover {
          background: rgba(255,255,255,0.04);
          border-color: #2a2a2a;
        }

        .divider {
          border: none;
          border-top: 1px solid #111;
          margin: 0;
        }
      `}</style>

      <div className="grid-bg" />
      <div className="glow" />

      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>


        <main style={{ maxWidth: '680px', margin: '0 auto', padding: '72px 24px 96px' }}>

          {/* Hero */}
          <div className="fade-up d1" style={{ marginBottom: '64px' }}>
            <p className="font-mono-custom" style={{ color: '#4ade80', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>
              About
            </p>
            <h1 className="font-display" style={{ fontSize: '48px', lineHeight: 1.1, color: '#fff', marginBottom: '20px' }}>
              Research smarter.<br />
              <span style={{ color: '#333', fontStyle: 'italic' }}>Built for everyone.</span>
            </h1>
            <p style={{ color: '#666', fontSize: '17px', lineHeight: 1.75, maxWidth: '520px' }}>
              ClarusAI is a stock research tool that combines real market data with AI-generated
              summaries — so you can spend less time digging and more time deciding.
            </p>
          </div>

          <hr className="divider fade-up d2" style={{ marginBottom: '64px' }} />

          {/* What we do */}
          <div className="fade-up d2" style={{ marginBottom: '64px' }}>
            <p className="font-mono-custom" style={{ color: '#555', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '24px' }}>
              What we do
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                {
                  icon: '⚡',
                  title: 'Instant AI Summaries',
                  body: 'Paste in a ticker and get a plain-English breakdown of the company — financials, analyst sentiment, and outlook — generated in seconds.',
                },
                {
                  icon: '📊',
                  title: 'Deep Fundamentals',
                  body: 'P/E, EPS, EBITDA, margins, moving averages, 52-week range. Every metric that matters, without the noise.',
                },
                {
                  icon: '🎯',
                  title: 'Analyst Consensus',
                  body: 'See the full distribution of Strong Buy → Strong Sell ratings with target prices, so you know where the street stands.',
                },
              ].map(({ icon, title, body }) => (
                <div
                  key={title}
                  style={{
                    display: 'flex',
                    gap: '20px',
                    border: '1px solid #1a1a1a',
                    borderRadius: '16px',
                    background: 'rgba(255,255,255,0.02)',
                    padding: '20px 24px',
                  }}
                >
                  <div style={{ fontSize: '20px', lineHeight: 1, paddingTop: '2px', flexShrink: 0 }}>{icon}</div>
                  <div>
                    <div className="font-display" style={{ color: '#fff', fontSize: '18px', marginBottom: '6px' }}>{title}</div>
                    <div style={{ color: '#555', fontSize: '14px', lineHeight: 1.7 }}>{body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <hr className="divider fade-up d3" style={{ marginBottom: '64px' }} />

          {/* Team */}
          <div className="fade-up d4">
            <p className="font-mono-custom" style={{ color: '#555', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '24px' }}>
              The team
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {AUTHORS.map((name, i) => (
                <div key={name} className="author-card">
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: `${AVATAR_COLORS[i % AVATAR_COLORS.length]}18`,
                      border: `1px solid ${AVATAR_COLORS[i % AVATAR_COLORS.length]}33`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: AVATAR_COLORS[i % AVATAR_COLORS.length],
                      fontFamily: 'DM Mono, monospace',
                      flexShrink: 0,
                    }}
                  >
                    {initials(name)}
                  </div>
                  <span style={{ color: '#ccc', fontSize: '14px', fontWeight: 500 }}>{name}</span>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </>
  )
}