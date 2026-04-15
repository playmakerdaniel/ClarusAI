'use client'

import Link from "next/link"
import { useEffect, useState, useRef } from 'react'

const TICKERS = [
  { sym: 'AAPL',  chg: '+1.24%', val: '$189.30' },
  { sym: 'NVDA',  chg: '+3.07%', val: '$875.40' },
  { sym: 'TSLA',  chg: '-0.88%', val: '$177.90' },
  { sym: 'MSFT',  chg: '+0.62%', val: '$415.20' },
  { sym: 'GOOGL', chg: '+1.45%', val: '$174.50' },
  { sym: 'META',  chg: '+2.10%', val: '$508.90' },
  { sym: 'AMZN',  chg: '+0.93%', val: '$185.60' },
  { sym: 'JPM',   chg: '-0.31%', val: '$196.40' },
]

const FEATURES = [
  {
    label: '01',
    title: 'AI-Powered Summaries',
    body: 'Gemini distills financials, analyst ratings, and market data into a clear investor brief — in seconds.',
  },
  {
    label: '02',
    title: 'Deep Fundamentals',
    body: 'P/E, EPS, EBITDA, margins, moving averages, 52-week range. Every metric that matters, in one place.',
  },
  {
    label: '03',
    title: 'Analyst Consensus',
    body: 'See the full distribution of Strong Buy → Strong Sell ratings with target price at a glance.',
  },
]

function TickerBar() {
  const items = [...TICKERS, ...TICKERS]
  return (
    <div className="overflow-hidden border-y border-gray-800 py-2.5 relative">
      <div className="flex animate-ticker whitespace-nowrap gap-10">
        {items.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 text-xs font-mono shrink-0">
            <span className="text-gray-300 tracking-widest">{t.sym}</span>
            <span className="text-gray-500">{t.val}</span>
            <span className={t.chg.startsWith('+') ? 'text-green-400' : 'text-red-400'}>
              {t.chg}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

function AnimatedNumber({ value }: { value: string }) {
  const [display, setDisplay] = useState('0')
  const ref = useRef(false)

  useEffect(() => {
    if (ref.current) return
    ref.current = true
    const target = parseFloat(value.replace(/[^0-9.]/g, ''))
    const suffix = value.replace(/[0-9.]/g, '')
    let start = 0
    const duration = 1200
    const step = (timestamp: number, startTime: number) => {
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay((start + (target - start) * eased).toFixed(0) + suffix)
      if (progress < 1) requestAnimationFrame((t) => step(t, startTime))
    }
    requestAnimationFrame((t) => step(t, t))
  }, [value])

  return <span>{display}</span>
}

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* Ticker */}
      <style>{`
        body { font-family: 'DM Sans', sans-serif; }
          .font-display { font-family: 'DM Serif Display', serif; }
          .font-mono-custom { font-family: 'DM Mono', monospace; }

        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-ticker {
          animation: ticker 30s linear infinite;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up {
          opacity: 0;
          animation: fadeUp 0.7s ease forwards;
        }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.25s; }
        .delay-3 { animation-delay: 0.4s; }
        .delay-4 { animation-delay: 0.55s; }
        .delay-5 { animation-delay: 0.7s; }
      `}</style>

      <TickerBar />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className={`font-mono-custom text-green-400 text-xs tracking-[0.2em] uppercase mb-6 ${mounted ? 'fade-up delay-1' : 'opacity-0'}`}>
              AI Stock Research
            </p>
            <h1 className={`font-display text-5xl md:text-6xl leading-[1.1] mb-6 ${mounted ? 'fade-up delay-2' : 'opacity-0'}`}>
              Research smarter.<br />
              <span className="text-gray-500 italic">Invest with clarity.</span>
            </h1>
            <p className={`text-gray-400 text-lg leading-relaxed mb-10 max-w-md font-light ${mounted ? 'fade-up delay-3' : 'opacity-0'}`}>
              Clarus cuts through the noise — surfacing AI-generated summaries, analyst consensus, 
              and deep fundamentals for any stock, instantly.
            </p>
            <div className={`flex items-center gap-4 ${mounted ? 'fade-up delay-4' : 'opacity-0'}`}>
              <Link href="/signup">
                <button className="bg-white text-black rounded-xl px-6 py-3 font-medium hover:bg-gray-100 transition-colors">
                  Create free account
                </button>
              </Link>
              <Link href="/login" className="text-gray-500 hover:text-white text-sm transition-colors underline underline-offset-4">
                Already a member?
              </Link>
            </div>
          </div>

          {/* Mock data card */}
          <div className={`${mounted ? 'fade-up delay-5' : 'opacity-0'}`}>
            <div className="border border-gray-800 rounded-2xl bg-white/[0.03] p-6 space-y-5">
              {/* Card header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">NVDA</span>
                    <span className="text-gray-500 text-sm">NVIDIA Corporation</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">NASDAQ · Technology · Semiconductors</div>
                </div>
                <span className="text-green-400 font-mono-custom text-sm bg-green-400/10 px-2.5 py-1 rounded-lg">
                  +3.07%
                </span>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: 'Market Cap', val: '$2.15T' },
                  { label: 'P/E Ratio',  val: '65.4'   },
                  { label: 'EPS',        val: '$13.36'  },
                  { label: 'Beta',       val: '1.66'    },
                ].map(({ label, val }) => (
                  <div key={label} className="border border-gray-800 rounded-xl bg-black p-3">
                    <div className="text-xs text-gray-600 mb-1">{label}</div>
                    <div className="text-sm font-semibold font-mono-custom">{val}</div>
                  </div>
                ))}
              </div>

              {/* AI summary snippet */}
              <div className="border border-gray-800 rounded-xl bg-black p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-400 font-mono-custom tracking-wider">AI SUMMARY</span>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">
                  Based on the provided financial data for NVDA, NVIDIA demonstrates exceptional revenue growth 
                  driven by surging data center demand. With a dominant market position in AI accelerators and 
                  strong analyst consensus, the company remains a high-conviction growth holding...
                </p>
              </div>

              {/* Analyst bar */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-gray-500">Analyst Consensus</span>
                  <span className="text-gray-500">42 analysts</span>
                </div>
                <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
                  <div className="bg-green-500 h-full" style={{ width: '38%' }} />
                  <div className="bg-green-400 h-full" style={{ width: '31%' }} />
                  <div className="bg-yellow-500 h-full" style={{ width: '19%' }} />
                  <div className="bg-red-400 h-full" style={{ width: '8%' }} />
                  <div className="bg-red-600 h-full" style={{ width: '4%' }} />
                </div>
                <div className="flex justify-between text-xs text-gray-600 mt-1.5">
                  <span>Strong Buy</span>
                  <span>Strong Sell</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-gray-900 py-10">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-3 gap-8 text-center">
          {[
            { num: '10000+', label: 'Stocks covered' },
            { num: '3s',     label: 'Avg. summary time' },
            { num: '100%',   label: 'AI-powered' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="font-display text-4xl md:text-5xl text-white mb-1">
                {mounted ? <AnimatedNumber value={num} /> : '0'}
              </div>
              <div className="text-gray-600 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-24">
        <p className="font-mono-custom text-green-400 text-xs tracking-[0.2em] uppercase mb-3">
          What you get
        </p>
        <h2 className="font-display text-3xl md:text-4xl mb-14">
          Everything an investor needs.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.label}
              className="border border-gray-800 rounded-2xl p-6 bg-white/[0.02] hover:bg-white/[0.05] hover:border-gray-700 transition-all group"
            >
              <div className="font-mono-custom text-green-400/50 text-xs mb-5 group-hover:text-green-400 transition-colors">
                {f.label}
              </div>
              <h3 className="font-display text-xl mb-3">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-900 py-24 text-center px-6">
        <p className="font-mono-custom text-green-400 text-xs tracking-[0.2em] uppercase mb-4">
          Ready to start?
        </p>
        <h2 className="font-display text-4xl md:text-5xl mb-6">
          Your edge starts here.
        </h2>
        <p className="text-gray-500 max-w-md mx-auto mb-10 font-light">
          Join investors using Clarus AI to cut research time and invest with confidence.
        </p>
        <Link href="/signup">
          <button className="bg-white text-black rounded-xl px-8 py-3.5 font-medium hover:bg-gray-100 transition-colors text-sm">
            Create your free account →
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-900 px-6 md:px-12 py-6 flex items-center justify-between">
        <span className="font-display text-sm text-gray-700">
          Clarus<span className="text-green-400 italic">AI</span>
        </span>
        <span className="text-gray-700 text-xs font-mono-custom">
          For informational purposes only. Not financial advice.
        </span>
      </footer>
    </div>
  )
}