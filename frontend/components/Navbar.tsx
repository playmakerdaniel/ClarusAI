'use client'

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const Navbar = () => {
  const pathname = usePathname()
  const router = useRouter()
  const [email, setEmail] = useState<string | null>(null)

  const isAuthPage = pathname?.startsWith('/dashboard') || pathname?.startsWith('/stocks')

  useEffect(() => {
    if (!isAuthPage) return
    try {
      const access = localStorage.getItem('access')
      if (!access) return
      const payload = JSON.parse(atob(access.split('.')[1]))
      setEmail(payload.email ?? null)
    } catch {}
  }, [isAuthPage])

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    router.push('/login')
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');
        .font-display { font-family: 'DM Serif Display', serif; }
        .font-body { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <nav className="font-body fixed top-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b border-gray-900 bg-black/90 backdrop-blur-sm">
        {/* Logo */}
        <Link href="/" className="font-display text-xl text-white tracking-tight hover:opacity-80 transition-opacity">
          Clarus<span className="text-green-400 italic">AI</span>
        </Link>

        {/* Nav links */}
        {isAuthPage ? (
          // Dashboard / stock pages: show email + logout
          <div className="flex items-center gap-4 pr-2">
            {email && (
              <span className="text-gray-500 text-sm hidden sm:block">{email}</span>
            )}
            <button
              onClick={handleLogout}
              className="text-sm text-gray-500 hover:text-white border border-gray-800 hover:border-gray-600 rounded-lg px-3 py-1.5 transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          // Public pages: show About / Login / Sign up
          <ul className="flex items-center gap-6">
            <li>
              <Link href="/about" className="text-sm text-gray-400 hover:text-white transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
                Login
              </Link>
            </li>
            <li>
              <Link href="/signup">
                <button className="text-sm bg-white text-black rounded-lg px-4 py-2 font-medium hover:bg-gray-100 transition-colors">
                  Sign up
                </button>
              </Link>
            </li>
          </ul>
        )}
      </nav>

      {/* Spacer so page content doesn't hide under fixed nav */}
      <div className="h-[65px]" />
    </>
  )
}

export default Navbar