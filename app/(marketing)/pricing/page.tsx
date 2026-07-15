'use client'

import { useState } from 'react'
import Link from 'next/link'

// ─────────────────────────────────────────────
//  Types
// ─────────────────────────────────────────────

type BillingPeriod = 'monthly' | 'quarterly' | 'yearly'

// ─────────────────────────────────────────────
//  Pricing data
// ─────────────────────────────────────────────

const PRICES: Record<BillingPeriod, { starter: number; basic: number; premium: number }> = {
  monthly:   { starter: 5_000,  basic: 10_000,  premium: 20_000 },
  quarterly: { starter: 13_500, basic: 27_000,  premium: 54_000 },
  yearly:    { starter: 48_000, basic: 96_000,  premium: 192_000 },
}

const BILLING_LABELS: Record<BillingPeriod, string> = {
  monthly:   'Monthly',
  quarterly: 'Quarterly (Save 10%)',
  yearly:    'Yearly (Save 20%)',
}

const plans = [
  {
    key: 'starter' as const,
    name: 'Starter',
    tagline: 'Perfect for small businesses just getting started.',
    color: 'blue' as const,
    popular: false,
    features: [
      { label: '1 WhatsApp Number', included: true },
      { label: '5,000 Messages / month', included: true },
      { label: '1 Agent Seat', included: true },
      { label: 'Bulk Broadcast Campaigns', included: true },
      { label: 'Basic Analytics Dashboard', included: true },
      { label: 'WhatsApp Template Manager', included: true },
      { label: 'Contact Import (CSV)', included: true },
      { label: 'Email Support (48h)', included: true },
      { label: 'Chatbot Builder', included: false },
      { label: 'Drip / Sequence Campaigns', included: false },
      { label: 'Multi-Agent Team Inbox', included: false },
      { label: 'WhatsApp Catalog', included: false },
      { label: 'Click-to-WhatsApp Ads', included: false },
      { label: 'AI Template Generator', included: false },
      { label: 'Dedicated Account Manager', included: false },
      { label: 'API Access', included: false },
    ],
  },
  {
    key: 'basic' as const,
    name: 'Basic',
    tagline: 'For growing businesses that need automation & a team inbox.',
    color: 'green' as const,
    popular: true,
    features: [
      { label: '2 WhatsApp Numbers', included: true },
      { label: '25,000 Messages / month', included: true },
      { label: '5 Agent Seats', included: true },
      { label: 'Bulk Broadcast Campaigns', included: true },
      { label: 'Advanced Analytics + Reports', included: true },
      { label: 'WhatsApp Template Manager', included: true },
      { label: 'Contact Import (CSV + API)', included: true },
      { label: 'Priority WhatsApp Support', included: true },
      { label: 'Chatbot Builder (10 flows)', included: true },
      { label: 'Drip / Sequence Campaigns', included: true },
      { label: 'Multi-Agent Team Inbox', included: true },
      { label: 'WhatsApp Catalog', included: true },
      { label: 'Click-to-WhatsApp Ads', included: false },
      { label: 'AI Template Generator', included: false },
      { label: 'Dedicated Account Manager', included: false },
      { label: 'API Access', included: false },
    ],
  },
  {
    key: 'premium' as const,
    name: 'Premium',
    tagline: 'Full power for established businesses & agencies.',
    color: 'purple' as const,
    popular: false,
    features: [
      { label: '5 WhatsApp Numbers', included: true },
      { label: 'Unlimited Messages', included: true },
      { label: '20 Agent Seats', included: true },
      { label: 'Bulk Broadcast Campaigns', included: true },
      { label: 'Enterprise Analytics + BI Export', included: true },
      { label: 'WhatsApp Template Manager', included: true },
      { label: 'Contact Import (CSV + API + Webhooks)', included: true },
      { label: '24/7 Dedicated WhatsApp Support', included: true },
      { label: 'Chatbot Builder (Unlimited flows)', included: true },
      { label: 'Drip / Sequence Campaigns', included: true },
      { label: 'Multi-Agent Team Inbox', included: true },
      { label: 'WhatsApp Catalog', included: true },
      { label: 'Click-to-WhatsApp Ads', included: true },
      { label: 'AI Template Generator', included: true },
      { label: 'Dedicated Account Manager', included: true },
      { label: 'Full API Access', included: true },
    ],
  },
]

const comparisonFeatures = [
  { feature: 'WhatsApp Numbers', starter: '1', basic: '2', premium: '5' },
  { feature: 'Messages per Month', starter: '5,000', basic: '25,000', premium: 'Unlimited' },
  { feature: 'Agent Seats', starter: '1', basic: '5', premium: '20' },
  { feature: 'Bulk Campaigns', starter: '✓', basic: '✓', premium: '✓' },
  { feature: 'Chatbot Builder', starter: '✗', basic: '10 flows', premium: 'Unlimited' },
  { feature: 'Drip Campaigns', starter: '✗', basic: '✓', premium: '✓' },
  { feature: 'Team Inbox', starter: '✗', basic: '✓', premium: '✓' },
  { feature: 'WhatsApp Catalog', starter: '✗', basic: '✓', premium: '✓' },
  { feature: 'Click-to-WhatsApp Ads', starter: '✗', basic: '✗', premium: '✓' },
  { feature: 'AI Template Generator', starter: '✗', basic: '✗', premium: '✓' },
  { feature: 'Analytics', starter: 'Basic', basic: 'Advanced', premium: 'Enterprise' },
  { feature: 'API Access', starter: '✗', basic: '✗', premium: '✓' },
  { feature: 'Dedicated Account Manager', starter: '✗', basic: '✗', premium: '✓' },
  { feature: 'Support', starter: 'Email (48h)', basic: 'Priority WhatsApp', premium: '24/7 Dedicated' },
  { feature: 'Contact Imports', starter: 'CSV', basic: 'CSV + API', premium: 'CSV + API + Webhooks' },
]

const paymentMethods = [
  {
    name: 'EasyPaisa',
    icon: '📱',
    color: '#00A651',
    desc: 'Pay instantly via EasyPaisa app or over-the-counter. No bank account required.',
    badge: 'Most Popular',
  },
  {
    name: 'JazzCash',
    icon: '💳',
    color: '#E40F1A',
    desc: 'Fast & secure payments via JazzCash mobile wallet or QR code scan.',
    badge: '',
  },
  {
    name: 'Bank Transfer',
    icon: '🏦',
    color: '#0E4680',
    desc: 'Direct bank transfer to our Bank Alfalah account. Invoice provided.',
    badge: 'For Business Accounts',
  },
  {
    name: 'SadaBiz Card',
    icon: '🔷',
    color: '#1D6FB8',
    desc: 'Pay with your SadaPay or SadaBiz business debit card — free of charge.',
    badge: '',
  },
]

const faqs = [
  {
    q: 'Do I need a Meta Business account to use ViralSpike?',
    a: 'Yes, you need a Meta (Facebook) Business account to connect the official WhatsApp Business API. Don\'t worry — we guide you through the entire setup process, which takes about 10-15 minutes. Our team in Lahore is available via WhatsApp to assist you at every step.',
  },
  {
    q: 'Is this the official WhatsApp Business API or a grey-market tool?',
    a: 'ViralSpike is an Official Meta Business Partner. We use only the official WhatsApp Business API (Cloud API via Meta). This means your account is 100% safe, compliant, and you\'ll never get banned. We do NOT use unofficial or grey-market methods.',
  },
  {
    q: 'What is a WhatsApp message template and how does it work?',
    a: 'Message templates are pre-approved formats you must use to initiate a conversation with a customer. Once a customer replies, you can send free-form messages for 24 hours. Templates are approved by Meta within 1-24 hours. Our AI Template Generator helps you create high-converting templates in Urdu & English.',
  },
  {
    q: 'Can I use my existing WhatsApp number?',
    a: 'Yes! You can connect your existing WhatsApp Business number to ViralSpike. However, the number cannot simultaneously be used in the regular WhatsApp app — it must be dedicated to the API. We recommend using a separate number, which costs Rs. 300-500/month on any network.',
  },
  {
    q: 'What happens after my 7-day free trial ends?',
    a: 'After your trial, you\'ll be prompted to choose a plan and make your first payment via EasyPaisa, JazzCash, or Bank Transfer. Your chatbot flows and campaigns are saved — nothing is deleted. If you don\'t upgrade, your account is paused (not deleted) for 30 days.',
  },
  {
    q: 'Are there additional charges beyond the monthly plan fee?',
    a: 'Meta charges conversation fees for WhatsApp API usage (approx Rs. 2-8 per conversation depending on type — marketing, utility, or service). These are Meta\'s charges, not ViralSpike\'s. Your ViralSpike subscription fee is fixed. We show you a transparent cost calculator in the dashboard before you send any campaign.',
  },
]

// ─────────────────────────────────────────────
//  Helper: format PKR
// ─────────────────────────────────────────────

function formatPKR(n: number): string {
  return n.toLocaleString('en-PK')
}

// ─────────────────────────────────────────────
//  Punjab Market Calculator
// ─────────────────────────────────────────────

function PunjabCalculator() {
  const [clients, setClients] = useState(200)
  const [avgOrderValue, setAvgOrderValue] = useState(2000)
  const [conversionRate, setConversionRate] = useState(15)

  const monthlyRevenue = Math.round((clients * avgOrderValue * conversionRate) / 100)
  const traditionalCost = Math.round(clients * 150) // Rs.150 per lead via traditional ads
  const viralSpikeCost = 10_000 // Basic plan
  const saving = Math.max(0, traditionalCost - viralSpikeCost)
  const roi = viralSpikeCost > 0 ? Math.round((saving / viralSpikeCost) * 100) : 0

  return (
    <div className="glass rounded-3xl p-8 md:p-12">
      <div className="text-center mb-10">
        <div className="badge-amber inline-block mb-4">📊 Punjab Market Calculator</div>
        <h3 className="text-3xl font-extrabold text-white mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Calculate Your ROI
        </h3>
        <p className="text-gray-400">
          See how much you can save vs. traditional digital marketing in Punjab.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Inputs */}
        <div className="space-y-7">
          <div>
            <label className="block text-white text-sm font-semibold mb-3">
              Expected Monthly WhatsApp Contacts
              <span className="ml-2 text-green-400 font-bold">{clients.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min={50}
              max={5000}
              step={50}
              value={clients}
              onChange={(e) => setClients(Number(e.target.value))}
              className="w-full accent-green-400 cursor-pointer"
            />
            <div className="flex justify-between text-gray-500 text-xs mt-1">
              <span>50</span>
              <span>5,000</span>
            </div>
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-3">
              Average Order / Service Value (PKR)
              <span className="ml-2 text-green-400 font-bold">Rs. {avgOrderValue.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min={500}
              max={50_000}
              step={500}
              value={avgOrderValue}
              onChange={(e) => setAvgOrderValue(Number(e.target.value))}
              className="w-full accent-green-400 cursor-pointer"
            />
            <div className="flex justify-between text-gray-500 text-xs mt-1">
              <span>Rs. 500</span>
              <span>Rs. 50,000</span>
            </div>
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-3">
              Conversion Rate
              <span className="ml-2 text-green-400 font-bold">{conversionRate}%</span>
            </label>
            <input
              type="range"
              min={1}
              max={50}
              step={1}
              value={conversionRate}
              onChange={(e) => setConversionRate(Number(e.target.value))}
              className="w-full accent-green-400 cursor-pointer"
            />
            <div className="flex justify-between text-gray-500 text-xs mt-1">
              <span>1%</span>
              <span>50%</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div
            className="rounded-2xl p-5 border border-green-400/20"
            style={{ background: 'rgba(37,211,102,0.08)' }}
          >
            <p className="text-gray-400 text-sm mb-1">Projected Monthly Revenue</p>
            <p
              className="text-4xl font-extrabold text-green-400"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              Rs. {formatPKR(monthlyRevenue)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass rounded-xl p-4">
              <p className="text-gray-500 text-xs mb-1">Traditional Ads Cost</p>
              <p className="text-2xl font-bold text-red-400" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Rs. {formatPKR(traditionalCost)}
              </p>
              <p className="text-gray-600 text-xs">~Rs.150/lead via Facebook Ads</p>
            </div>
            <div className="glass rounded-xl p-4">
              <p className="text-gray-500 text-xs mb-1">ViralSpike (Basic)</p>
              <p className="text-2xl font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Rs. {formatPKR(viralSpikeCost)}
              </p>
              <p className="text-gray-600 text-xs">Flat monthly fee</p>
            </div>
          </div>

          <div
            className="rounded-2xl p-5 border border-amber-400/20"
            style={{ background: 'rgba(245,158,11,0.08)' }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Monthly Saving</p>
                <p
                  className="text-3xl font-extrabold text-amber-400"
                  style={{ fontFamily: 'Plus Jakarta Sans' }}
                >
                  Rs. {formatPKR(saving)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm mb-1">ROI</p>
                <p
                  className="text-3xl font-extrabold text-amber-400"
                  style={{ fontFamily: 'Plus Jakarta Sans' }}
                >
                  {roi}%
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/register"
            className="btn-primary block text-center w-full py-3 rounded-xl font-bold"
          >
            🚀 Start Saving Now — Free Trial
          </Link>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
//  FAQ Item
// ─────────────────────────────────────────────

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-white/3 transition-colors"
      >
        <span className="text-white font-semibold text-sm">{q}</span>
        <span
          className={`text-green-400 text-xl flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
        >
          +
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 border-t border-white/5">
          <p className="text-gray-400 text-sm leading-relaxed pt-4">{a}</p>
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
//  Main Page
// ─────────────────────────────────────────────

export default function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>('monthly')

  const prices = PRICES[billing]

  const planPrices = {
    starter: prices.starter,
    basic: prices.basic,
    premium: prices.premium,
  }

  return (
    <main className="min-h-screen" style={{ background: 'var(--bg-dark)' }}>
      {/* ────── PAGE HEADER ────── */}
      <section
        className="py-24 px-6 text-center relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% -5%, rgba(37,211,102,0.15) 0%, transparent 60%), var(--bg-dark)',
        }}
      >
        <div className="badge-green inline-block mb-6">Transparent Pricing</div>
        <h1
          className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
          style={{ fontFamily: 'Plus Jakarta Sans' }}
        >
          Simple, Transparent
          <br />
          Pricing in{' '}
          <span className="gradient-text">PKR</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-4">
          No hidden USD charges. No surprise invoices. Pick a plan, pay in Pakistani Rupees — and grow.
        </p>
        <p className="text-green-400 text-sm font-semibold">
          ✓ 7-day free trial on all plans · ✓ Cancel anytime · ✓ Local payment methods
        </p>
      </section>

      {/* ────── BILLING TOGGLE ────── */}
      <section className="px-6 -mt-4 mb-10">
        <div className="flex justify-center">
          <div className="glass rounded-2xl p-2 flex gap-2">
            {(['monthly', 'quarterly', 'yearly'] as BillingPeriod[]).map((period) => (
              <button
                key={period}
                onClick={() => setBilling(period)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  billing === period
                    ? 'gradient-green text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {BILLING_LABELS[period]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ────── PRICING CARDS ────── */}
      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const price = planPrices[plan.key]
            const perMonth =
              billing === 'quarterly'
                ? Math.round(price / 3)
                : billing === 'yearly'
                ? Math.round(price / 12)
                : price

            return (
              <div
                key={plan.key}
                className={`relative rounded-3xl overflow-hidden card-hover ${
                  plan.popular
                    ? 'ring-2 ring-green-400'
                    : 'glass'
                }`}
                style={
                  plan.popular
                    ? {
                        background:
                          'linear-gradient(145deg, rgba(18,140,126,0.2) 0%, rgba(37,211,102,0.1) 100%)',
                        border: '1px solid rgba(37,211,102,0.3)',
                      }
                    : {}
                }
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 h-1 gradient-green" />
                )}

                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-green-400 text-black text-xs font-bold px-4 py-1 rounded-full">
                      ⭐ MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Plan header */}
                  <div className="mb-6">
                    <h2
                      className="text-2xl font-extrabold text-white mb-1"
                      style={{ fontFamily: 'Plus Jakarta Sans' }}
                    >
                      {plan.name}
                    </h2>
                    <p className="text-gray-400 text-sm">{plan.tagline}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-2">
                    <div className="flex items-baseline gap-1">
                      <span className="text-gray-400 text-sm">Rs.</span>
                      <span
                        className="text-5xl font-extrabold text-white"
                        style={{ fontFamily: 'Plus Jakarta Sans' }}
                      >
                        {formatPKR(price)}
                      </span>
                    </div>
                    <p className="text-gray-500 text-xs mt-1">
                      {billing !== 'monthly' && (
                        <>Rs. {formatPKR(perMonth)}/mo · </>
                      )}
                      billed {billing}
                    </p>
                  </div>

                  {/* Savings badge */}
                  {billing === 'quarterly' && (
                    <div className="badge-amber inline-block mb-4">Save 10% vs monthly</div>
                  )}
                  {billing === 'yearly' && (
                    <div className="badge-green inline-block mb-4">Save 20% vs monthly</div>
                  )}

                  {/* CTA */}
                  <Link
                    href="/register"
                    className={`block text-center font-bold py-3.5 rounded-xl transition-all mb-8 ${
                      plan.popular
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }`}
                  >
                    {plan.popular ? '🚀 Start Free Trial' : 'Get Started'}
                  </Link>

                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((f) => (
                      <div key={f.label} className="flex items-center gap-3">
                        <span
                          className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                            f.included
                              ? 'bg-green-400/15 text-green-400'
                              : 'bg-white/5 text-gray-600'
                          }`}
                        >
                          {f.included ? '✓' : '✗'}
                        </span>
                        <span
                          className={`text-sm ${f.included ? 'text-gray-300' : 'text-gray-600'}`}
                        >
                          {f.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ────── COMPARISON TABLE ────── */}
      <section className="px-6 py-16" style={{ background: 'rgba(20,26,38,0.4)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-extrabold text-white mb-3"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              Full Feature Comparison
            </h2>
            <p className="text-gray-400">Every feature across all plans at a glance.</p>
          </div>

          <div className="glass rounded-3xl overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-4 bg-white/5 border-b border-white/5">
              <div className="px-6 py-4 text-gray-400 text-sm font-semibold">Feature</div>
              <div className="px-4 py-4 text-center text-white text-sm font-bold border-l border-white/5">
                Starter
              </div>
              <div
                className="px-4 py-4 text-center text-green-400 text-sm font-bold border-l border-white/5"
                style={{ background: 'rgba(37,211,102,0.05)' }}
              >
                Basic ⭐
              </div>
              <div className="px-4 py-4 text-center text-white text-sm font-bold border-l border-white/5">
                Premium
              </div>
            </div>

            {/* Table rows */}
            {comparisonFeatures.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-4 border-b border-white/5 ${
                  i % 2 === 0 ? '' : 'bg-white/[0.02]'
                }`}
              >
                <div className="px-6 py-4 text-gray-300 text-sm">{row.feature}</div>
                {([row.starter, row.basic, row.premium] as string[]).map((val, vi) => (
                  <div
                    key={vi}
                    className={`px-4 py-4 text-center text-sm border-l border-white/5 ${
                      vi === 1 ? 'font-semibold' : ''
                    } ${
                      val === '✓'
                        ? vi === 1
                          ? 'text-green-400'
                          : 'text-green-300'
                        : val === '✗'
                        ? 'text-gray-600'
                        : vi === 1
                        ? 'text-green-300'
                        : 'text-gray-300'
                    }`}
                    style={vi === 1 ? { background: 'rgba(37,211,102,0.03)' } : {}}
                  >
                    {val}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────── LOCAL PAYMENT METHODS ────── */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="badge-green inline-block mb-4">🇵🇰 Made for Pakistan</div>
            <h2
              className="text-3xl font-extrabold text-white mb-3"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              Pay Your Way — Local Methods
            </h2>
            <p className="text-gray-400">
              No international card needed. Pay in PKR using your preferred method.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {paymentMethods.map((pm) => (
              <div key={pm.name} className="glass glass-hover rounded-2xl p-6 text-center card-hover">
                <div className="text-4xl mb-3">{pm.icon}</div>
                <h3 className="text-white font-bold mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                  {pm.name}
                </h3>
                {pm.badge && (
                  <div className="badge-green inline-block mb-2">{pm.badge}</div>
                )}
                <p className="text-gray-500 text-xs leading-relaxed">{pm.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 glass rounded-2xl p-5 text-center">
            <p className="text-gray-400 text-sm">
              💬 Need help with payment? Our team is available on{' '}
              <a
                href="https://wa.me/923001234567"
                className="text-green-400 hover:text-green-300 font-semibold"
              >
                WhatsApp
              </a>{' '}
              · Mon–Sat, 9am–9pm PKT
            </p>
          </div>
        </div>
      </section>

      {/* ────── PUNJAB MARKET CALCULATOR ────── */}
      <section className="px-6 py-16" style={{ background: 'rgba(20,26,38,0.4)' }}>
        <div className="max-w-5xl mx-auto">
          <PunjabCalculator />
        </div>
      </section>

      {/* ────── FAQ ────── */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-extrabold text-white mb-3"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400">
              Have a question? Our Lahore-based team is just a WhatsApp away.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-400 text-sm mb-4">
              Still have questions? We&apos;re happy to help.
            </p>
            <a
              href="https://wa.me/923001234567?text=Hi%2C%20I%20have%20a%20question%20about%20ViralSpike%20pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-black font-bold px-6 py-3 rounded-xl hover:bg-[#20BD5A] transition-all"
            >
              <span>💬</span>
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ────── BOTTOM CTA ────── */}
      <section className="px-6 py-20" style={{ background: 'rgba(20,26,38,0.4)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-4xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Plus Jakarta Sans' }}
          >
            Start your{' '}
            <span className="text-green-400">7-day free trial</span> today
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            No credit card. No USD. Cancel anytime. Full access to all features.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="btn-primary px-10 py-4 text-base rounded-xl font-bold"
            >
              🚀 Start Free Trial
            </Link>
            <Link
              href="/"
              className="btn-secondary px-10 py-4 text-base rounded-xl font-bold"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
