import Link from 'next/link'

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-dark)' }}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-green flex items-center justify-center">
              <span className="text-black font-bold text-sm">VS</span>
            </div>
            <span className="font-bold text-xl" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              ViralSpike <span className="text-green-400">Labs</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">
              Pricing
            </Link>
            <Link href="#cases" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">
              Case Studies
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="btn-primary text-sm">
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      <div className="pt-16">{children}</div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-green flex items-center justify-center">
                <span className="text-black font-bold text-sm">VS</span>
              </div>
              <span className="font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                ViralSpike
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              Pakistan&apos;s #1 WhatsApp Business API platform. Serving 50+ cities across Punjab.
            </p>
            <p className="text-gray-600 text-xs mt-4">
              © 2026 ViralSpike Labs Pvt. Ltd.
              <br />
              SECP Registered · FBR NTN Active
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Product</h4>
            {['Features', 'Pricing', 'Case Studies', 'Changelog', 'API Docs'].map((l) => (
              <div key={l} className="text-gray-500 text-sm mb-2 hover:text-gray-300 cursor-pointer">
                {l}
              </div>
            ))}
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Company</h4>
            {['About Us', 'Careers', 'Blog', 'Press', 'Contact'].map((l) => (
              <div key={l} className="text-gray-500 text-sm mb-2 hover:text-gray-300 cursor-pointer">
                {l}
              </div>
            ))}
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Support (Pakistan)</h4>
            <div className="text-gray-500 text-sm mb-2">📱 WhatsApp: +92-300-VIRAL-SPIKE</div>
            <div className="text-gray-500 text-sm mb-2">📧 hello@viralspike.com.pk</div>
            <div className="text-gray-500 text-sm mb-2">🕐 Mon-Sat, 9am-9pm PKT</div>
            <div className="text-gray-500 text-sm">🏢 Lahore, Punjab, Pakistan</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
