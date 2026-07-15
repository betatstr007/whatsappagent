'use client';

import React from 'react';
import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col lg:flex-row">
      {/* ─── LEFT PANEL – Branding ─── */}
      <div className="relative lg:w-1/2 flex flex-col justify-center items-center px-10 py-16 overflow-hidden">
        {/* Background glow blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-900/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#22c55e 1px, transparent 1px), linear-gradient(90deg, #22c55e 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 max-w-md w-full text-center lg:text-left">
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-3 mb-10 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:shadow-green-500/50 transition-shadow">
              <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.849L.06 23.077a.75.75 0 00.921.921l5.228-1.472A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.98 0-3.83-.52-5.433-1.432l-.39-.228-4.042 1.138 1.138-4.042-.228-.39A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                ViralSpike
              </span>
              <span className="block text-[10px] text-zinc-500 tracking-widest uppercase font-medium -mt-1">
                WhatsApp Automation
              </span>
            </div>
          </Link>

          {/* Tagline */}
          <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
            Grow Your Business with{' '}
            <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              WhatsApp Marketing
            </span>
          </h1>
          <p className="text-zinc-400 text-base mb-12 leading-relaxed">
            Pakistan's #1 WhatsApp automation platform. Reach thousands of customers
            instantly, automate campaigns, and drive real sales — all from one dashboard.
          </p>

          {/* Feature bullets */}
          <ul className="space-y-5">
            {[
              {
                icon: (
                  <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: 'Blast Campaigns in Seconds',
                desc: 'Send personalised WhatsApp messages to unlimited contacts with one click.',
              },
              {
                icon: (
                  <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
                title: 'Real-Time Analytics Dashboard',
                desc: 'Track delivery rates, opens, and conversions with live reporting.',
              },
              {
                icon: (
                  <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ),
                title: 'Anti-Ban Technology Built-in',
                desc: 'Smart rate limiting and session rotation to keep your number safe.',
              },
            ].map((feat, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  {feat.icon}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{feat.title}</p>
                  <p className="text-zinc-500 text-xs mt-0.5 leading-relaxed">{feat.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Stats strip */}
          <div className="mt-14 flex items-center gap-8 lg:gap-12">
            {[
              { value: '2,500+', label: 'Active Businesses' },
              { value: '98%', label: 'Delivery Rate' },
              { value: '5M+', label: 'Messages/Month' },
            ].map((stat, i) => (
              <div key={i} className="text-center lg:text-left">
                <p className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-zinc-500 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── RIGHT PANEL – Auth Form ─── */}
      <div className="lg:w-1/2 flex flex-col justify-center items-center px-6 py-12 bg-[#0d0d0d] border-l border-zinc-800/60">
        {/* Subtle top glow for right panel */}
        <div className="absolute top-0 right-0 w-96 h-48 bg-green-500/5 rounded-full blur-3xl pointer-events-none hidden lg:block" />
        <div className="relative z-10 w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
