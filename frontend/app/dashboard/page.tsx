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
      {/* Nav is now handled globally by Navbar.tsx */}

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-10">
        {/* Greeting */}
        <div>
          <p className="text-gray-500 text-sm mb-1">
            {greeting()},{' '}
            <span className="text-white">{user?.name ?? 'Investor'}</span>
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Your Dashboard</h1>
        </div>

        {/* Search */}
        <div className="border border-gray-800 rounded-2xl bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Search Stocks
          </h2>
          <StockSearch
            onSelect={(stock) => router.push(`/stocks/${stock.symbol.toLowerCase()}`)}
          />
        </div>

        {/* Watchlist Quick Links */}
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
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

        {/* Quick Stats / Call to Action */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="border border-gray-800 rounded-2xl bg-white/[0.03] p-5 col-span-1 sm:col-span-2">
            <h3 className="text-sm text-gray-500 mb-2">What would you like to do?</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Search for any stock ticker to get a full breakdown — financials,
              analyst ratings, moving averages, and an AI-generated summary.
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl bg-white/[0.03] p-5 flex flex-col justify-between">
            <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">
              Account
            </div>
            <div>
              <div className="text-white font-semibold">{user?.name}</div>
              <div className="text-gray-500 text-sm">{user?.email}</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}