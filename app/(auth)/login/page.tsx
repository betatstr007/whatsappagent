'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// ─── Test credentials ───────────────────────────────────────────────────────
const TEST_USERS: Record<string, { password: string; role: string; redirect: string }> = {
  'admin@viralspike.com': {
    password: 'demo123',
    role: 'admin',
    redirect: '/admin',
  },
  'agent@viralspike.com': {
    password: 'demo123',
    role: 'agent',
    redirect: '/agent',
  },
  'client@test.com': {
    password: 'demo123',
    role: 'client',
    redirect: '/dashboard',
  },
};

// ─── EyeIcon helper ─────────────────────────────────────────────────────────
function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );
}

// ─── Input component ────────────────────────────────────────────────────────
function InputField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  rightElement,
  autoComplete,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  rightElement?: React.ReactNode;
  autoComplete?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-300">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border text-white placeholder-zinc-600 text-sm outline-none transition-all focus:ring-2 focus:ring-green-500/40 focus:border-green-500 ${
            error ? 'border-red-500/70' : 'border-zinc-800 hover:border-zinc-700'
          } ${rightElement ? 'pr-11' : ''}`}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>
        )}
      </div>
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

// ─── Main Login Page ─────────────────────────────────────────────────────────
export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [showPass, setShowPass]   = useState(false);
  const [remember, setRemember]   = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  // ── Validation ──────────────────────────────────────────────────────────
  function validate() {
    const errs: { email?: string; password?: string } = {};
    if (!email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email address.';
    if (!password) errs.password = 'Password is required.';
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  // ── Submit ───────────────────────────────────────────────────────────────
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!validate()) return;

    setLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 1400));

    const user = TEST_USERS[email.toLowerCase()];
    if (!user || user.password !== password) {
      setError('Invalid email or password. Check the test credentials below.');
      setLoading(false);
      return;
    }

    // Store role
    localStorage.setItem('vs_role', user.role);
    localStorage.setItem('vs_email', email.toLowerCase());
    if (remember) localStorage.setItem('vs_remember', '1');

    router.push(user.redirect);
  }

  // ── Google mock ──────────────────────────────────────────────────────────
  function handleGoogle() {
    alert('Google OAuth is not connected in demo mode.\nUse the test credentials below to log in.');
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="text-center lg:text-left">
        <div className="flex items-center justify-center lg:justify-start gap-2.5 mb-6">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.849L.06 23.077a.75.75 0 00.921.921l5.228-1.472A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.98 0-3.83-.52-5.433-1.432l-.39-.228-4.042 1.138 1.138-4.042-.228-.39A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
            ViralSpike
          </span>
        </div>
        <h2 className="text-2xl font-bold text-white">Welcome Back 👋</h2>
        <p className="text-zinc-500 text-sm mt-1">Sign in to your ViralSpike account</p>
      </div>

      {/* Global Error */}
      {error && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30">
          <svg className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleLogin} className="space-y-5" noValidate>
        <InputField
          label="Email Address"
          id="email"
          type="email"
          value={email}
          onChange={(v) => { setEmail(v); setFieldErrors((p) => ({ ...p, email: undefined })); setError(''); }}
          placeholder="you@example.com"
          error={fieldErrors.email}
          autoComplete="email"
        />

        <InputField
          label="Password"
          id="password"
          type={showPass ? 'text' : 'password'}
          value={password}
          onChange={(v) => { setPassword(v); setFieldErrors((p) => ({ ...p, password: undefined })); setError(''); }}
          placeholder="Enter your password"
          error={fieldErrors.password}
          autoComplete="current-password"
          rightElement={
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5"
              aria-label={showPass ? 'Hide password' : 'Show password'}
            >
              <EyeIcon open={showPass} />
            </button>
          }
        />

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2.5 cursor-pointer select-none group">
            <div className="relative">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-4 h-4 rounded border border-zinc-700 bg-zinc-900 peer-checked:bg-green-500 peer-checked:border-green-500 flex items-center justify-center transition-colors">
                {remember && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">Remember me</span>
          </label>
          <Link href="/forgot-password" className="text-sm text-green-400 hover:text-green-300 transition-colors hover:underline">
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-sm hover:from-green-400 hover:to-emerald-500 focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Signing in…
            </>
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-zinc-800" />
        <span className="text-xs text-zinc-600 whitespace-nowrap">Or continue with</span>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>

      {/* Google */}
      <button
        type="button"
        onClick={handleGoogle}
        className="w-full py-3 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-700 text-white text-sm font-medium flex items-center justify-center gap-3 transition-all group"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        <span className="group-hover:text-zinc-100 transition-colors">Continue with Google</span>
      </button>

      {/* Register link */}
      <p className="text-center text-sm text-zinc-500">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-green-400 hover:text-green-300 font-medium hover:underline transition-colors">
          Create one free
        </Link>
      </p>

      {/* Test credentials */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 space-y-2.5">
        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Demo Credentials
        </p>
        {[
          { email: 'admin@viralspike.com', role: 'Admin', badge: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
          { email: 'agent@viralspike.com', role: 'Agent', badge: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
          { email: 'client@test.com', role: 'Client', badge: 'bg-green-500/20 text-green-400 border-green-500/30' },
        ].map((cred) => (
          <button
            key={cred.email}
            type="button"
            onClick={() => { setEmail(cred.email); setPassword('demo123'); setError(''); setFieldErrors({}); }}
            className="w-full flex items-center justify-between p-2.5 rounded-lg bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all group"
          >
            <div className="text-left">
              <p className="text-xs font-mono text-zinc-300 group-hover:text-white transition-colors">{cred.email}</p>
              <p className="text-[10px] text-zinc-600 mt-0.5">Password: <span className="text-zinc-500 font-mono">demo123</span></p>
            </div>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cred.badge}`}>
              {cred.role}
            </span>
          </button>
        ))}
        <p className="text-[10px] text-zinc-600 text-center">Click any row to auto-fill credentials</p>
      </div>
    </div>
  );
}
