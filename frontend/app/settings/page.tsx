'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type Prefs = {
  dark_mode: boolean
  investment_style: string
  risk_level: string
  goal: string
  time_horizon: string
  experience_level: string
  preferred_market: string
  ai_response_style: string
  capital: number | null
}

const DEFAULTS: Prefs = {
  dark_mode: true,
  investment_style: 'value',
  risk_level: 'medium',
  goal: 'wealth',
  time_horizon: 'long',
  experience_level: 'beginner',
  preferred_market: 'us',
  ai_response_style: 'concise',
  capital: null,
}

type OptionMap = { value: string; label: string }[]

const OPTIONS: Record<string, OptionMap> = {
  investment_style: [
    { value: 'value',    label: 'Value'    },
    { value: 'growth',   label: 'Growth'   },
    { value: 'dividend', label: 'Dividend' },
    { value: 'trading',  label: 'Trading'  },
  ],
  risk_level: [
    { value: 'low',    label: 'Low'    },
    { value: 'medium', label: 'Medium' },
    { value: 'high',   label: 'High'   },
  ],
  goal: [
    { value: 'wealth',     label: 'Wealth'     },
    { value: 'income',     label: 'Income'     },
    { value: 'short_term', label: 'Short-term' },
    { value: 'retirement', label: 'Retirement' },
  ],
  time_horizon: [
    { value: 'short',  label: '0–6 mo'  },
    { value: 'medium', label: '6–24 mo' },
    { value: 'long',   label: '2+ yr'   },
  ],
  experience_level: [
    { value: 'beginner',     label: 'Beginner'     },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced',     label: 'Advanced'     },
  ],
  preferred_market: [
    { value: 'us',     label: 'US'     },
    { value: 'global', label: 'Global' },
  ],
  ai_response_style: [
    { value: 'concise',  label: 'Concise'  },
    { value: 'detailed', label: 'Detailed' },
  ],
}

function BackIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 5l-7 7 7 7" />
    </svg>
  )
}

function ChipGroup({
  field, value, onChange,
}: {
  field: string
  value: string
  onChange: (field: string, val: string) => void
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {OPTIONS[field].map((opt) => {
        const active = value === opt.value
        return (
          <button
            key={opt.value}
            onClick={() => onChange(field, opt.value)}
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '11px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '6px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.15s',
              border: active ? '1px solid rgba(74,222,128,0.5)' : '1px solid #1a1a1a',
              background: active ? 'rgba(74,222,128,0.08)' : 'transparent',
              color: active ? '#4ade80' : '#444',
            }}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ borderBottom: '1px solid #111', paddingBottom: '28px' }}>
      <div style={{
        fontFamily: 'DM Mono, monospace',
        fontSize: '10px',
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: '#333',
        marginBottom: '20px',
      }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
      <div style={{ color: '#666', fontSize: '13px' }}>{label}</div>
      {children}
    </div>
  )
}

export default function SettingsPage() {
  const router = useRouter()
  const [userId, setUserId] = useState<string | null>(null)
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Load prefs on mount
  useEffect(() => {
    const access = localStorage.getItem('access')
    if (!access) { router.push('/login'); return }

    try {
      const payload = JSON.parse(atob(access.split('.')[1]))
      const uid = payload.user_id
      setUserId(uid)

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/${uid}/preferences/`, {
        headers: { Authorization: `Bearer ${access}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => { if (data) setPrefs({ ...DEFAULTS, ...data }) })
        .catch(() => {})
        .finally(() => setLoading(false))
    } catch {
      setLoading(false)
    }
  }, [router])

  function handleChange(field: string, val: string | boolean | number | null) {
    setPrefs((p) => ({ ...p, [field]: val }))
    setSaved(false)
  }

  async function handleSave() {
    if (!userId) return
    const access = localStorage.getItem('access')
    setSaving(true)
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/${userId}/preferences/update/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${access}`,
        },
        body: JSON.stringify(prefs),
      })
      setSaved(true)
    } catch {
      // handle error if needed
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'DM Mono, monospace', color: '#333', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Loading…
        </span>
      </div>
    )
  }

  return (
    <>
      <style>{`
        body { background: #000; font-family: 'DM Sans', sans-serif; }

        .grid-bg {
          position: fixed; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none; z-index: 0;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.4s ease forwards; }

        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #444;
          text-decoration: none;
          transition: color 0.2s;
        }
        .back-btn:hover { color: #fff; }

        .save-btn {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 10px 28px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
          border: 1px solid rgba(74,222,128,0.4);
          background: rgba(74,222,128,0.08);
          color: #4ade80;
        }
        .save-btn:hover:not(:disabled) {
          background: rgba(74,222,128,0.15);
          border-color: rgba(74,222,128,0.7);
        }
        .save-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .toggle-track {
          width: 40px; height: 22px;
          border-radius: 99px;
          cursor: pointer;
          transition: background 0.2s;
          position: relative;
          border: none;
          flex-shrink: 0;
        }
        .toggle-thumb {
          position: absolute;
          top: 3px;
          width: 16px; height: 16px;
          border-radius: 50%;
          background: #fff;
          transition: left 0.2s;
        }

        input[type=number] {
          background: transparent;
          border: 1px solid #1a1a1a;
          border-radius: 8px;
          color: #fff;
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          padding: 8px 12px;
          width: 200px;
          outline: none;
          transition: border-color 0.2s;
        }
        input[type=number]:focus { border-color: rgba(74,222,128,0.4); }
        input[type=number]::placeholder { color: #333; }
      `}</style>

      <div className="grid-bg" />

      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        <main style={{ maxWidth: '680px', margin: '0 auto', padding: '52px 24px 80px' }}>

          <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* Header */}
            <div>
              <Link href="/dashboard" className="back-btn" style={{ marginBottom: '24px', display: 'inline-flex' }}>
                <BackIcon /> Dashboard
              </Link>
              <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '36px', color: '#fff', margin: '0 0 4px' }}>
                Preferences
              </h1>
              <p style={{ color: '#444', fontSize: '13px', margin: 0 }}>
                Tailor your experience and AI responses.
              </p>
            </div>

            {/* Strategy */}
            <Section title="Strategy">
              <Row label="Investment style">
                <ChipGroup field="investment_style" value={prefs.investment_style} onChange={handleChange} />
              </Row>
              <Row label="Risk level">
                <ChipGroup field="risk_level" value={prefs.risk_level} onChange={handleChange} />
              </Row>
              <Row label="Primary goal">
                <ChipGroup field="goal" value={prefs.goal} onChange={handleChange} />
              </Row>
              <Row label="Time horizon">
                <ChipGroup field="time_horizon" value={prefs.time_horizon} onChange={handleChange} />
              </Row>
            </Section>

            {/* Profile */}
            <Section title="Profile">
              <Row label="Experience level">
                <ChipGroup field="experience_level" value={prefs.experience_level} onChange={handleChange} />
              </Row>
              <Row label="Preferred market">
                <ChipGroup field="preferred_market" value={prefs.preferred_market} onChange={handleChange} />
              </Row>
              <Row label="Capital (USD)">
                <input
                  type="number"
                  placeholder="e.g. 10000"
                  value={prefs.capital ?? ''}
                  onChange={(e) => handleChange('capital', e.target.value ? parseFloat(e.target.value) : null)}
                />
              </Row>
            </Section>

            {/* AI */}
            <Section title="AI">
              <Row label="Response style">
                <ChipGroup field="ai_response_style" value={prefs.ai_response_style} onChange={handleChange} />
              </Row>
            </Section>

            {/* UI */}
            <Section title="Interface">
              <Row label="Dark mode">
                <button
                  className="toggle-track"
                  onClick={() => handleChange('dark_mode', !prefs.dark_mode)}
                  style={{ background: prefs.dark_mode ? 'rgba(74,222,128,0.3)' : '#1a1a1a' }}
                >
                  <div
                    className="toggle-thumb"
                    style={{ left: prefs.dark_mode ? '21px' : '3px' }}
                  />
                </button>
              </Row>
            </Section>

            {/* Save */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                className="save-btn"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? 'Saving…' : 'Save preferences'}
              </button>
              {saved && (
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#4ade80', letterSpacing: '0.12em' }}>
                  ✓ Saved
                </span>
              )}
            </div>

          </div>
        </main>
      </div>
    </>
  )
}