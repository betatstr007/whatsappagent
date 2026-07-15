'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  { icon: '📊', label: 'Overview', href: '/dashboard' },
  { icon: '📣', label: 'Campaigns', href: '/dashboard/campaigns' },
  { icon: '🤖', label: 'Chatbot Builder', href: '/dashboard/chatbot' },
  { icon: '💬', label: 'Team Inbox', href: '/dashboard/inbox' },
  { icon: '👥', label: 'Contacts', href: '/dashboard/contacts' },
  { icon: '📈', label: 'Analytics', href: '/dashboard/analytics' },
  { icon: '💳', label: 'Billing', href: '/dashboard/billing' },
];

const pageTitles: Record<string, string> = {
  '/dashboard': 'Overview',
  '/dashboard/campaigns': 'Bulk Campaigns',
  '/dashboard/chatbot': 'Chatbot Builder',
  '/dashboard/inbox': 'Team Inbox',
  '/dashboard/contacts': 'Contacts',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/billing': 'Billing & Subscription',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const currentTitle = pageTitles[pathname] ?? 'Dashboard';

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="flex h-screen bg-[#0B0F17] text-white overflow-hidden">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ─── SIDEBAR ─────────────────────────────────────────────── */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-60 z-50 flex flex-col
          bg-[#0D1117] border-r border-white/5
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#25D366] to-[#128C7E] flex items-center justify-center shadow-lg shadow-green-500/20">
            <span className="text-black font-black text-sm">VS</span>
          </div>
          <div>
            <div className="font-black text-white text-base leading-none font-heading">ViralSpike</div>
            <div className="text-[10px] text-[#25D366] font-semibold tracking-wider uppercase mt-0.5">WhatsApp SaaS</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-hide">
          {navItems.map((item) => {
            const isActive =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-200 group relative
                  ${
                    isActive
                      ? 'bg-[#25D366]/10 text-[#25D366] border-r-2 border-[#25D366]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <span className="text-base w-5 text-center flex-shrink-0">{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-[#25D366] rounded-l-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom User Section */}
        <div className="p-3 border-t border-white/5">
          {/* Plan badge */}
          <div className="mb-3 px-3 py-2 rounded-xl bg-[#25D366]/5 border border-[#25D366]/10">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-gray-400 font-medium">Current Plan</span>
              <span className="text-[10px] font-bold text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 rounded-full border border-[#25D366]/20">
                BASIC
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-1">
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-3/5 bg-gradient-to-r from-[#128C7E] to-[#25D366] rounded-full" />
              </div>
              <span className="text-[10px] text-gray-500">3,421/5,000</span>
            </div>
          </div>

          {/* User info */}
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              AS
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white truncate">Ahmad Store</div>
              <div className="text-[10px] text-gray-500 truncate">PKR 10,000/mo</div>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="w-7 h-7 rounded-lg bg-white/5 hover:bg-red-500/20 flex items-center justify-center transition-colors group-hover:opacity-100 opacity-60"
            >
              <svg className="w-3.5 h-3.5 text-gray-400 hover:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      {/* ─── MAIN CONTENT ────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-5 py-3.5 bg-[#0D1117]/80 backdrop-blur-sm border-b border-white/5 flex-shrink-0 z-30">
          <div className="flex items-center gap-4">
            {/* Hamburger */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <h1 className="text-lg font-bold text-white font-heading">{currentTitle}</h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                {new Date().toLocaleDateString('en-PK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* WhatsApp Status */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#25D366]/5 border border-[#25D366]/10">
              <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span className="text-xs text-[#25D366] font-medium">+92 300 1234567</span>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center transition-colors relative"
              >
                <svg className="w-4.5 h-4.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#25D366] border border-[#0D1117]" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-12 w-72 bg-[#141A26] border border-white/8 rounded-2xl shadow-2xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">Notifications</span>
                    <span className="text-xs text-[#25D366] cursor-pointer hover:underline">Mark all read</span>
                  </div>
                  {[
                    { icon: '📣', text: 'Campaign "Eid Special" sent to 2,400 contacts', time: '5m ago', unread: true },
                    { icon: '🤖', text: 'Bot handled 47 new conversations', time: '1h ago', unread: true },
                    { icon: '👥', text: '12 new contacts added via CSV import', time: '3h ago', unread: false },
                    { icon: '💳', text: 'Invoice PKR 10,000 due in 3 days', time: '1d ago', unread: false },
                  ].map((n, i) => (
                    <div key={i} className={`flex items-start gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors ${n.unread ? 'bg-[#25D366]/3' : ''}`}>
                      <span className="text-lg flex-shrink-0">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-300 leading-snug">{n.text}</p>
                        <p className="text-[10px] text-gray-500 mt-1">{n.time}</p>
                      </div>
                      {n.unread && <div className="w-2 h-2 rounded-full bg-[#25D366] mt-1 flex-shrink-0" />}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upgrade Button */}
            <Link
              href="/dashboard/billing"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#128C7E] to-[#25D366] text-black font-bold text-sm hover:shadow-lg hover:shadow-green-500/25 transition-all hover:-translate-y-0.5"
            >
              <span>⚡</span>
              <span>Upgrade</span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-[#0B0F17]">
          {children}
        </main>
      </div>
    </div>
  );
}
