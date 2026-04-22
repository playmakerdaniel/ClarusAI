'use client';

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpRoute() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name, username, password }),
    });

    if (res.ok) {
      const data = await res.json();
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      router.push("/dashboard");
    } else {
      const err = await res.json();
      const firstMsg = Object.values(err)?.[0];
      setError(Array.isArray(firstMsg) ? firstMsg[0] : String(firstMsg) || "Registration failed. Please try again.");
      setLoading(false);
    }
  };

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
        .delay-1 { animation-delay: 0.05s; opacity: 0; }
        .delay-2 { animation-delay: 0.15s; opacity: 0; }
        .delay-3 { animation-delay: 0.20s; opacity: 0; }
        .delay-4 { animation-delay: 0.25s; opacity: 0; }
        .delay-5 { animation-delay: 0.30s; opacity: 0; }
        .delay-6 { animation-delay: 0.35s; opacity: 0; }
        .delay-7 { animation-delay: 0.40s; opacity: 0; }

        .input-field {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid #1f1f1f;
          border-radius: 12px;
          padding: 12px 16px;
          color: #fff;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          box-sizing: border-box;
        }
        .input-field::placeholder { color: #444; }
        .input-field:focus {
          border-color: #2d2d2d;
          background: rgba(255,255,255,0.05);
        }

        .submit-btn {
          width: 100%;
          background: #fff;
          color: #000;
          border: none;
          border-radius: 12px;
          padding: 13px;
          font-size: 14px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: background 0.2s, opacity 0.2s;
        }
        .submit-btn:hover:not(:disabled) { background: #e8e8e8; }
        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .grid-bg {
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }
        .glow {
          position: fixed;
          top: -200px;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(74,222,128,0.04) 0%, transparent 70%);
          pointer-events: none;
        }

        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
      `}</style>

      <div className="grid-bg" />
      <div className="glow" />

      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>

          {/* Logo */}
          <div className="fade-up delay-1" style={{ marginBottom: '40px', textAlign: 'center' }}>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <span className="font-display" style={{ fontSize: '24px', color: '#fff' }}>
                Clarus<span style={{ color: '#4ade80', fontStyle: 'italic' }}>AI</span>
              </span>
            </Link>
          </div>

          {/* Card */}
          <div
            className="fade-up delay-2"
            style={{
              border: '1px solid #1a1a1a',
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.02)',
              padding: '32px',
            }}
          >
            <div style={{ marginBottom: '28px' }}>
              <p className="font-mono-custom" style={{ color: '#4ade80', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '10px' }}>
                Get started
              </p>
              <h1 className="font-display" style={{ color: '#fff', fontSize: '28px', margin: 0 }}>
                Create your account
              </h1>
            </div>

            {error && (
              <div
                className="font-mono-custom"
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  color: '#f87171',
                  fontSize: '12px',
                  marginBottom: '20px',
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

              {/* Name + Username side by side */}
              <div className="two-col fade-up delay-3">
                <div>
                  <label style={{ display: 'block', color: '#555', fontSize: '12px', marginBottom: '8px', fontFamily: 'DM Mono, monospace', letterSpacing: '0.05em' }}>
                    NAME
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#555', fontSize: '12px', marginBottom: '8px', fontFamily: 'DM Mono, monospace', letterSpacing: '0.05em' }}>
                    USERNAME
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="janedoe"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="fade-up delay-4">
                <label style={{ display: 'block', color: '#555', fontSize: '12px', marginBottom: '8px', fontFamily: 'DM Mono, monospace', letterSpacing: '0.05em' }}>
                  EMAIL
                </label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="fade-up delay-5">
                <label style={{ display: 'block', color: '#555', fontSize: '12px', marginBottom: '8px', fontFamily: 'DM Mono, monospace', letterSpacing: '0.05em' }}>
                  PASSWORD
                </label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="fade-up delay-6" style={{ paddingTop: '4px' }}>
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? 'Creating account...' : 'Create account →'}
                </button>
              </div>
            </form>
          </div>

          {/* Footnote */}
          <div className="fade-up delay-7" style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link href="/login" style={{ color: '#555', fontSize: '13px', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
              Already have an account? Sign in
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}