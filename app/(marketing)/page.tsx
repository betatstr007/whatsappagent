import Link from 'next/link'

// ─────────────────────────────────────────────
//  Static data
// ─────────────────────────────────────────────

const stats = [
  { value: '1,200+', label: 'Businesses Served' },
  { value: '50+', label: 'Punjab Cities' },
  { value: '8.5M+', label: 'Messages Sent' },
  { value: 'Rs. 2M+', label: 'Paid to Affiliates' },
]

const features = [
  {
    icon: '📣',
    title: 'Urdu AI Copywriter',
    desc: 'Generate highly engaging WhatsApp broadcast messages in Roman Urdu and Native Urdu with our built-in AI to maximize conversions.',
  },
  {
    icon: '🤖',
    title: 'Visual Chatbot Builder',
    desc: 'Drag-and-drop chatbot flows — no coding required. Handle FAQs, bookings, and leads 24/7 automatically.',
  },
  {
    icon: '👥',
    title: 'Team Inbox (Multi-Agent)',
    desc: 'Assign chats to agents, add internal notes, and manage all customer conversations from one shared inbox.',
  },
  {
    icon: '💧',
    title: 'Drip Campaigns',
    desc: 'Nurture leads with automated message sequences triggered by customer actions and time delays.',
  },
  {
    icon: '📊',
    title: 'Smart Analytics',
    desc: 'Real-time delivery, open-rate, and conversion dashboards. Know exactly what\'s working for your business.',
  },
  {
    icon: '🎯',
    title: 'Click-to-WhatsApp Ads',
    desc: 'Connect your Facebook & Instagram ads directly to WhatsApp to capture warm leads instantly.',
  },
  {
    icon: '📋',
    title: 'Contact CRM',
    desc: 'Store customer profiles, purchase history, and custom tags. Segment your audience for laser-targeted campaigns.',
  },
  {
    icon: '🤖',
    title: 'Conversational AI Bots',
    desc: 'Go beyond basic keywords. Connect GPT-4o or Claude to generate dynamic, human-like responses (Better than Landbot).',
  },
  {
    icon: '🛒',
    title: '1-Click Shopify Sync',
    desc: 'Instantly integrate your e-commerce store to send automated order tracking and abandoned cart recovery on WhatsApp.',
  },
  {
    icon: '👨‍💻',
    title: 'Developer API & Webhooks',
    desc: 'Build custom workflows with our robust APIs and Webhooks. Complete flexibility for enterprise needs (Better than Twilio).',
  },
  {
    icon: '🤝',
    title: 'White-Label Agency Portal',
    desc: 'Digital Marketers: Don\'t build your own software! Buy credits wholesale, create sub-accounts, and resell ViralSpike to your clients under your own brand.',
  },
]

const steps = [
  {
    num: '01',
    title: 'Connect your WhatsApp Number',
    desc: '1-minute setup via the Meta Business Manager. We guide you through every step — even if you\'re not technical.',
    time: '~1 min setup',
  },
  {
    num: '02',
    title: 'Build your Chatbot',
    desc: 'Use our drag-and-drop flow builder to create automated replies, menus, and lead capture forms — no code.',
    time: 'Drag & drop',
  },
  {
    num: '03',
    title: 'Launch & Grow',
    desc: 'Send bulk campaigns, track open rates, watch your leads and revenue climb. We\'re with you every step.',
    time: 'Instant results',
  },
]

const categories = [
  { icon: '🍔', name: 'Restaurants', use: 'Menu on WhatsApp, daily specials, online orders & delivery tracking.' },
  { icon: '🏥', name: 'Medical Clinics', use: 'Appointment booking, prescription reminders & patient follow-ups.' },
  { icon: '🏠', name: 'Real Estate', use: 'Send property listings, arrange site visits & qualify leads instantly.' },
  { icon: '👗', name: 'Retail / Boutiques', use: 'New arrivals, flash sale alerts & personalised shopping assistant.' },
  { icon: '📚', name: 'Education', use: 'Enrolment campaigns, fee reminders & parent-teacher communication.' },
  { icon: '🚗', name: 'Auto Dealers', use: 'Share car inventory, book test drives & send finance offers.' },
  { icon: '✈️', name: 'Travel Agents', use: 'Tour packages, visa updates, and real-time itinerary sharing.' },
  { icon: '💰', name: 'Financial Services', use: 'Loan offers, policy renewals, and KYC document collection.' },
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '5,000',
    popular: false,
    features: ['1 WhatsApp Number', '5,000 Messages/mo', '1 Agent Seat', 'Bulk Campaigns', 'Basic Analytics', 'Email Support'],
  },
  {
    name: 'Basic',
    price: '10,000',
    popular: true,
    features: ['2 WhatsApp Numbers', '25,000 Messages/mo', '5 Agent Seats', 'Chatbot Builder', 'Drip Campaigns', 'Priority WhatsApp Support'],
  },
  {
    name: 'Premium',
    price: '20,000',
    popular: false,
    features: ['5 WhatsApp Numbers', 'Unlimited Messages', '20 Agent Seats', 'AI Templates', 'CRM + Catalog', 'Dedicated Account Manager'],
  },
]

const caseStudies = [
  {
    logo: '🍽️',
    company: 'Gourmet Bites',
    city: 'Lahore',
    category: 'Restaurant',
    metric: 'Rs. 180K',
    metricLabel: 'Saved / month',
    detail: 'Moved from Foodpanda to direct WhatsApp orders and eliminated 30% platform commissions across 6 outlets.',
    before: '30% commission lost to apps',
    after: 'Direct orders via WhatsApp',
  },
  {
    logo: '🏥',
    company: 'MedPlus Clinic',
    city: 'Faisalabad',
    category: 'Healthcare',
    metric: '70%',
    metricLabel: 'Fewer Calls',
    detail: 'Automated appointment booking and prescription reminders freed up 4 staff members for patient care.',
    before: '200+ daily phone calls',
    after: 'Chatbot handles bookings 24/7',
  },
  {
    logo: '🏢',
    company: 'Elite Properties',
    city: 'Lahore DHA',
    category: 'Real Estate',
    metric: '3×',
    metricLabel: 'Faster Response',
    detail: 'Instant automated property package delivery reduced lead response time from 4 hours to under 5 minutes.',
    before: '4-hour average response time',
    after: 'Under 5 min with automation',
  },
]

const trustBadges = [
  '✅ Official Meta Business Partner',
  '🏢 500+ Businesses',
  '🇵🇰 PKR Pricing',
  '📍 Lahore Support',
]

// ─────────────────────────────────────────────
//  Phone Mockup Component
// ─────────────────────────────────────────────

function PhoneMockup() {
  return (
    <div className="relative animate-float" style={{ animationDuration: '4s' }}>
      {/* Glow behind phone */}
      <div
        className="absolute inset-0 rounded-[44px] blur-3xl opacity-30"
        style={{ background: 'radial-gradient(ellipse, #25D366 0%, transparent 70%)' }}
      />
      {/* Phone shell */}
      <div
        className="relative w-64 bg-[#111B21] rounded-[44px] overflow-hidden shadow-2xl"
        style={{
          border: '10px solid #1E293B',
          boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
        }}
      >
        {/* Status bar */}
        <div className="bg-[#1F2C34] px-4 pt-3 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-xs font-bold text-black">
              VS
            </div>
            <div>
              <p className="text-white text-xs font-semibold leading-none">ViralSpike Bot</p>
              <p className="text-green-400 text-[10px] mt-0.5">online</p>
            </div>
          </div>
          <div className="flex gap-2 text-gray-400 text-xs">
            <span>📞</span>
            <span>⋮</span>
          </div>
        </div>

        {/* Chat area */}
        <div
          className="px-3 py-3 space-y-2 min-h-[320px]"
          style={{
            background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.02\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") #0B141A',
          }}
        >
          {/* Date separator */}
          <div className="text-center">
            <span className="bg-[#182229] text-gray-400 text-[10px] px-3 py-1 rounded-full">TODAY</span>
          </div>

          {/* Received bubble */}
          <div className="flex justify-start">
            <div
              className="bg-[#202C33] text-white text-xs px-3 py-2 rounded-t-2xl rounded-br-2xl rounded-bl-sm max-w-[80%]"
              style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
            >
              <p>🙏 Assalam o Alaikum! Welcome to ViralSpike. How can I help you today?</p>
              <p className="text-gray-400 text-[9px] text-right mt-1">9:41 AM</p>
            </div>
          </div>

          {/* Sent bubble */}
          <div className="flex justify-end">
            <div
              className="text-white text-xs px-3 py-2 rounded-t-2xl rounded-bl-2xl rounded-br-sm max-w-[80%]"
              style={{
                background: '#005C4B',
                boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
              }}
            >
              <p>I want to know about pricing</p>
              <p className="text-green-300 text-[9px] text-right mt-1">9:42 AM ✓✓</p>
            </div>
          </div>

          {/* Received with quick replies */}
          <div className="flex justify-start">
            <div
              className="bg-[#202C33] text-white text-xs px-3 py-2 rounded-t-2xl rounded-br-2xl rounded-bl-sm max-w-[85%]"
              style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
            >
              <p>📦 Our plans start from just <span className="text-green-400 font-semibold">Rs. 5,000/month</span>. Choose your plan:</p>
              <p className="text-gray-400 text-[9px] text-right mt-1">9:42 AM</p>
            </div>
          </div>

          {/* Quick reply buttons */}
          <div className="flex flex-col gap-1 pl-1">
            {['1️⃣ Starter – Rs.5,000', '2️⃣ Basic – Rs.10,000', '3️⃣ Premium – Rs.20,000'].map((btn) => (
              <button
                key={btn}
                className="text-left text-[10px] text-green-400 border border-green-400/30 bg-green-400/5 rounded-lg px-2 py-1.5 hover:bg-green-400/10 transition-colors"
              >
                {btn}
              </button>
            ))}
          </div>

          {/* Sent choice */}
          <div className="flex justify-end">
            <div
              className="text-white text-xs px-3 py-2 rounded-t-2xl rounded-bl-2xl rounded-br-sm max-w-[80%]"
              style={{
                background: '#005C4B',
                boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
              }}
            >
              <p>2️⃣ Basic – Rs.10,000</p>
              <p className="text-green-300 text-[9px] text-right mt-1">9:43 AM ✓✓</p>
            </div>
          </div>

          {/* Received confirmation */}
          <div className="flex justify-start">
            <div
              className="bg-[#202C33] text-white text-xs px-3 py-2 rounded-t-2xl rounded-br-2xl rounded-bl-sm max-w-[85%]"
              style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
            >
              <p>✅ Great choice! Starting your <span className="text-green-400 font-semibold">7-day free trial</span> now...</p>
              <p className="text-gray-400 text-[9px] text-right mt-1">9:43 AM</p>
            </div>
          </div>
        </div>

        {/* Input bar */}
        <div className="bg-[#1F2C34] px-3 py-2 flex items-center gap-2">
          <div className="flex-1 bg-[#2A3942] rounded-full px-3 py-1.5 text-gray-500 text-[10px]">
            Type a message
          </div>
          <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center text-xs">
            🎤
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
//  Main Page
// ─────────────────────────────────────────────

export default function HomePage() {
  return (
    <main>
      {/* ────── HERO ────── */}
      <section
        className="relative overflow-hidden min-h-screen flex items-center"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(37,211,102,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(18,140,126,0.1) 0%, transparent 50%), var(--bg-dark)',
        }}
      >
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div className="animate-fade-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
                <span className="status-dot status-active" />
                <span className="text-green-400 text-sm font-semibold">
                  Official Meta Business Partner 🇵🇰
                </span>
              </div>

              <h1
                className="text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6"
                style={{ fontFamily: 'Plus Jakarta Sans' }}
              >
                <span className="gradient-text">Pakistan&apos;s #1</span>
                <br />
                WhatsApp Automation
                <br />
                Platform
              </h1>

              <p className="text-gray-400 text-xl leading-relaxed mb-10 max-w-lg">
                Grow your Punjab business with intelligent WhatsApp chatbots, bulk campaigns, and
                a shared team inbox — priced in <span className="text-white font-semibold">PKR</span>,
                supported in <span className="text-white font-semibold">Lahore</span>.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  href="/register"
                  className="btn-primary text-base px-8 py-4 rounded-xl font-bold inline-block"
                >
                  🚀 Start Free Trial
                </Link>
                <Link
                  href="/agency"
                  className="btn-secondary text-base px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2"
                >
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">
                    🏢
                  </span>
                  White-Label Reseller Portal
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-3">
                {trustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="text-xs text-gray-400 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Phone mockup */}
            <div className="flex justify-center lg:justify-end">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ────── STATS BAR ────── */}
      <section className="py-8 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-4xl font-extrabold text-white mb-1"
                  style={{ fontFamily: 'Plus Jakarta Sans' }}
                >
                  {s.value}
                </div>
                <div className="text-gray-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────── FEATURES GRID ────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-green inline-block mb-4">Everything You Need</div>
            <h2
              className="text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              Powerful features, built for
              <span className="text-green-400"> Pakistan</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Every tool your business needs to automate WhatsApp marketing, sales, and support — all in one platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="glass card-hover rounded-2xl p-6 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl gradient-green flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                  {f.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────── HOW IT WORKS ────── */}
      <section className="py-24 px-6" style={{ background: 'rgba(20,26,38,0.3)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-blue inline-block mb-4">Get Started in Minutes</div>
            <h2
              className="text-4xl font-extrabold text-white"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              How it Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connector line – desktop only */}
            <div className="hidden md:block absolute top-14 left-[calc(33%-20px)] right-[calc(33%-20px)] h-px bg-gradient-to-r from-green-500/20 via-green-500/60 to-green-500/20" />

            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                <div className="glass rounded-2xl p-8 text-center h-full">
                  {/* Numbered circle */}
                  <div className="w-14 h-14 rounded-full gradient-green flex items-center justify-center text-black font-extrabold text-lg mx-auto mb-4 animate-pulse-green">
                    {step.num}
                  </div>

                  {/* Arrow between steps */}
                  {i < steps.length - 1 && (
                    <div className="md:hidden text-green-400 text-3xl my-2">↓</div>
                  )}

                  <div className="badge-green inline-block mb-3">{step.time}</div>
                  <h3 className="text-white font-bold text-xl mb-3" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────── BUSINESS CATEGORIES ────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-amber inline-block mb-4">Every Punjab Business</div>
            <h2
              className="text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              Built for Every Punjab Business
            </h2>
            <p className="text-gray-400 text-lg">
              From Lahore to Multan — WhatsApp automation that fits your industry.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="glass glass-hover card-hover rounded-2xl p-6 cursor-pointer group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform inline-block">
                  {cat.icon}
                </div>
                <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                  {cat.name}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">{cat.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────── PRICING PREVIEW ────── */}
      <section className="py-24 px-6" style={{ background: 'rgba(20,26,38,0.3)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-green inline-block mb-4">Transparent Pricing</div>
            <h2
              className="text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              Simple Pricing in <span className="text-green-400">PKR</span>
            </h2>
            <p className="text-gray-400 text-lg">
              No hidden USD charges. Pay in Pakistani Rupees via EasyPaisa, JazzCash, or Bank Transfer.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 card-hover ${
                  plan.popular
                    ? 'gradient-green text-black'
                    : 'glass'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-black text-green-400 text-xs font-bold px-4 py-1 rounded-full border border-green-400/30">
                      ⭐ MOST POPULAR
                    </span>
                  </div>
                )}

                <h3
                  className={`font-bold text-2xl mb-1 ${plan.popular ? 'text-black' : 'text-white'}`}
                  style={{ fontFamily: 'Plus Jakarta Sans' }}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span
                    className={`text-4xl font-extrabold ${plan.popular ? 'text-black' : 'text-white'}`}
                    style={{ fontFamily: 'Plus Jakarta Sans' }}
                  >
                    Rs. {plan.price}
                  </span>
                  <span className={`text-sm ${plan.popular ? 'text-black/70' : 'text-gray-400'}`}>/mo</span>
                </div>

                <ul className="space-y-2 mb-8">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`text-sm flex items-center gap-2 ${plan.popular ? 'text-black/80' : 'text-gray-300'}`}
                    >
                      <span className={plan.popular ? 'text-black' : 'text-green-400'}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/pricing"
                  className={`block text-center font-bold py-3 rounded-xl transition-all ${
                    plan.popular
                      ? 'bg-black text-green-400 hover:bg-gray-900'
                      : 'btn-primary'
                  }`}
                >
                  Get Started →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/pricing" className="text-green-400 hover:text-green-300 text-sm font-semibold transition-colors">
              View full pricing & comparison table →
            </Link>
          </div>
        </div>
      </section>

      {/* ────── CASE STUDIES ────── */}
      <section id="cases" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-green inline-block mb-4">Real Results</div>
            <h2
              className="text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: 'Plus Jakarta Sans' }}
            >
              Businesses Growing Across <span className="text-green-400">Punjab</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Real companies. Real numbers. Real WhatsApp automation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((cs) => (
              <div key={cs.company} className="glass card-hover rounded-2xl overflow-hidden">
                {/* Card header */}
                <div className="p-6 border-b border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl gradient-green flex items-center justify-center text-2xl">
                      {cs.logo}
                    </div>
                    <div>
                      <h3 className="text-white font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                        {cs.company}
                      </h3>
                      <p className="text-gray-500 text-xs">
                        {cs.city} · {cs.category}
                      </p>
                    </div>
                  </div>

                  {/* Metric highlight */}
                  <div className="bg-green-400/10 border border-green-400/20 rounded-xl p-4 text-center">
                    <div
                      className="text-4xl font-extrabold text-green-400"
                      style={{ fontFamily: 'Plus Jakarta Sans' }}
                    >
                      {cs.metric}
                    </div>
                    <div className="text-green-300 text-sm">{cs.metricLabel}</div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">{cs.detail}</p>

                  {/* Before / After */}
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="text-red-400 text-xs mt-0.5">✗</span>
                      <span className="text-gray-500 text-xs">{cs.before}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-400 text-xs mt-0.5">✓</span>
                      <span className="text-gray-300 text-xs">{cs.after}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────── TESTIMONIALS STRIP ────── */}
      <section className="py-12 px-6 overflow-hidden" style={{ background: 'rgba(20,26,38,0.4)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                text: '"ViralSpike ne hamari restaurant ki sales 40% barha di sirf 2 months mein. Bohot zabardast platform hai!"',
                name: 'Ahmad Raza',
                role: 'Owner, Spice Garden Lahore',
                stars: 5,
              },
              {
                text: '"Appointment booking ab bilkul automatic hai. Hamare patients ko reminders bhi milte hain WhatsApp pe automatically."',
                name: 'Dr. Sana Malik',
                role: 'MedPlus Clinic, Faisalabad',
                stars: 5,
              },
              {
                text: '"Property listings WhatsApp pe share karna ab 10x faster hai. Lead response time pehle 4 ghante tha, ab 5 minute."',
                name: 'Usman Tariq',
                role: 'Elite Properties, DHA Lahore',
                stars: 5,
              },
            ].map((t) => (
              <div key={t.name} className="glass rounded-2xl p-6">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">{t.text}</p>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────── CTA BANNER ────── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg, rgba(18,140,126,0.6) 0%, rgba(37,211,102,0.4) 50%, rgba(7,94,84,0.6) 100%)',
              border: '1px solid rgba(37,211,102,0.3)',
            }}
          >
            {/* Background glow blobs */}
            <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-green-400/10 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-green-600/10 blur-3xl" />

            <div className="relative z-10">
              <div className="badge-green inline-block mb-6">7 Days Free Trial</div>
              <h2
                className="text-4xl md:text-5xl font-extrabold text-white mb-4"
                style={{ fontFamily: 'Plus Jakarta Sans' }}
              >
                Ready to Grow?
                <br />
                <span className="text-green-400">Start with 7 Days Free</span>
              </h2>
              <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
                No credit card required. No USD charges. Full access to all features for 7 days —
                in PKR, with Lahore support.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-400 transition-colors w-full"
                />
                <Link
                  href="/register"
                  className="bg-green-400 text-black font-bold px-6 py-3 rounded-xl hover:bg-green-300 transition-all whitespace-nowrap text-sm"
                >
                  Start Free Trial →
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-6 text-white/60 text-sm">
                <span>📱 WhatsApp Onboarding</span>
                <span>🔒 No Credit Card</span>
                <span>🇵🇰 PKR Only</span>
                <span>📍 Lahore Support</span>
              </div>

              {/* WhatsApp CTA */}
              <div className="mt-6">
                <a
                  href="https://wa.me/923001234567?text=Hi%2C%20I%20want%20to%20start%20a%20free%20trial%20of%20ViralSpike"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-black font-bold px-6 py-3 rounded-xl hover:bg-[#20BD5A] transition-all"
                >
                  <span className="text-lg">💬</span>
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
