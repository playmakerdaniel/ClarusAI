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
  { label: 'S&P 500', val: '5,234', chg: '+0.84%', up: true  },
  { label: 'NASDAQ',  val: '16,340', chg: '+1.12%', up: true  },
  { label: 'DOW',     val: '38,790', chg: '−0.21%', up: false },
  { label: 'VIX',     val: '14.32',  chg: '−1.05%', up: null  },
]

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loadingUser, setLoadingUser] = useState(true)

  // Auth guard + fetch user info
  useEffect(() => {
    const access = localStorage.getItem('access')
    if (!access) {
      router.push('/login')
      return
    }

    try {
      const payload = JSON.parse(atob(access.split('.')[1]))
      const userId = payload.user_id

      fetch(`https://129.146.36.195.sslip.io/api/users/${userId}/`, {
        headers: { Authorization: `Bearer ${access}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data) setUser(data)
        })
        .catch(() => {})
        .finally(() => setLoadingUser(false))
    } catch {
      setLoadingUser(false)
    }
  }, [router])

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  if (loadingUser) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-gray-500 text-sm tracking-widest uppercase animate-pulse">
          Loading…
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Nav is handled globally by Navbar.tsx */}

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-10">

        {/* Greeting */}
        <div>
          <p className="text-gray-500 text-sm mb-1">
            {greeting()},{' '}
            <span className="text-white">{user?.name ?? 'Investor'}</span>
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Your Dashboard</h1>
        </div>

        {/* Market Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MARKET.map((m) => (
            <div
              key={m.label}
              className="border border-gray-800 rounded-xl bg-white/[0.02] p-3"
            >
              <div className="font-mono text-gray-600 text-[10px] uppercase tracking-widest mb-1.5">
                {m.label}
              </div>
              <div className="font-mono font-semibold text-sm">{m.val}</div>
              <div
                className={`font-mono text-xs mt-0.5 ${
                  m.up === true
                    ? 'text-green-400'
                    : m.up === false
                    ? 'text-red-400'
                    : 'text-gray-500'
                }`}
              >
                {m.chg}
              </div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="border border-gray-800 rounded-2xl bg-white/[0.03] p-6">
          <h2 className="font-mono text-[10px] text-gray-600 uppercase tracking-widest mb-4">
            Search Stocks
          </h2>
          <StockSearch
            onSelect={(stock) => router.push(`/stocks/${stock.symbol.toLowerCase()}`)}
          />
        </div>

        {/* Popular Stocks */}
        <div>
          <h2 className="font-mono text-[10px] text-gray-600 uppercase tracking-widest mb-4">
            Popular Stocks
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {WATCHLIST_SYMBOLS.map((sym) => (
              <Link
                key={sym}
                href={`/stocks/${sym.toLowerCase()}`}
                className="border border-gray-800 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] hover:border-gray-700 transition-all p-4 flex flex-col items-center justify-center gap-1 group"
              >
                <span className="font-bold text-white group-hover:text-green-400 transition-colors">
                  {sym}
                </span>
                <span className="text-gray-600 text-xs">View →</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="border border-gray-800 rounded-2xl bg-white/[0.03] p-5 col-span-1 sm:col-span-2">
            <h3 className="text-sm text-gray-500 mb-2">What would you like to do?</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Search for any stock ticker to get a full breakdown — financials,
              analyst ratings, moving averages, and an AI-generated summary.
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl bg-white/[0.03] p-5 flex flex-col justify-between">
            <div className="font-mono text-[10px] text-gray-600 uppercase tracking-widest mb-3">
              Account
            </div>
            <div>
              {/* Active badge */}
              <div className="inline-flex items-center gap-1.5 bg-green-400/[0.08] border border-green-400/20 rounded-md px-2 py-1 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-[10px] text-green-400 tracking-wider uppercase">Active</span>
              </div>
              <div className="text-white font-semibold">{user?.name}</div>
              <div className="text-gray-500 text-sm">{user?.email}</div>
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}