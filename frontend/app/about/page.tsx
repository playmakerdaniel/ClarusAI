'use client'

export default function About() {
  const authors = [
    'Daniel Burrows',
    'Fuhei Feng',
    'Jeremy Tan',
    'Leah Rosenbaum',
    'YuPheng Xiong',
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="max-w-3xl mx-auto px-6 py-20 space-y-16">

        {/* Hero */}
        <div className="space-y-4">
          <p className="text-green-400 text-sm font-semibold uppercase tracking-widest">
            About
          </p>
          <h1 className="text-4xl font-bold tracking-tight">
            Clarus<span className="text-green-400">AI</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            A simple, intelligent stock research tool built for everyone — from first-time
            investors to seasoned traders. Browse the market, dig into the data, and let
            AI help you make sense of it all.
          </p>
        </div>

        {/* Summary */}
        <div className="border border-gray-800 rounded-2xl bg-white/[0.03] p-8 space-y-4">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
            What We Do
          </h2>
          <p className="text-gray-300 leading-relaxed">
            ClarusAI gives users the ability to browse the current stock market and leverage
            AI-generated summaries to better understand any stock. Whether you're deciding
            on your first investment or refining your portfolio strategy, our goal is to make
            that research faster and clearer.
          </p>
        </div>

        {/* Authors */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
            Authors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {authors.map((name) => (
              <div
                key={name}
                className="border border-gray-800 rounded-xl bg-white/[0.03] px-5 py-4 text-white font-medium"
              >
                {name}
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  )
}