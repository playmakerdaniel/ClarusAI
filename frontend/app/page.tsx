'use client'

import Link from "next/link";
import { useEffect, useState } from 'react'

export default function Home() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    fetch('https://129.146.36.195.sslip.io/api/hello/')
      .then(res => res.json())
      .then(data => setMessage(data.message))
  }, [])
  return (
    <div className="flex min-h-screen items-center justify-center space-y-1 bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="mb-0 text-2xl font-bold">Welcome to Clarus AI Stock Research Assistant!</h1>
        <h1 className="mt-0 text-md">There is a mass amount of information for investors to study when determining
          their next investment move. It becomes a burden to try to find all the information available and surmise the 
          most important aspects of each source. At Clarus AI we provide an analytical summary based on available data 
          about any stock searched by our users to help lift this burden. When you make an account this will allow you
          to customize your own dashboard and receive custumized analytical summaries based on your set experience and budget.
        </h1>
        <div className="flex justify-center w-full">
          <Link href="/login">
            <button className="bg-black block text-gray-300 hover:text-white transition-colors rounded-md p-6">Get Started</button>
          </Link>
        </div>
      </main>
    </div>
  );
}
