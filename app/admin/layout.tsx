'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  DollarSign,
  Handshake,
  TrendingUp,
  LogOut,
  Menu,
  X,
  Zap,
  Shield,
  Bell,
  ChevronRight,
} from 'lucide-react';

const navItems = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'All Clients', href: '/admin/clients', icon: Users },
  { label: 'Revenue', href: '/admin/revenue', icon: DollarSign },
  { label: 'Agents', href: '/admin/agents', icon: Handshake },
  { label: 'Projections', href: '/admin/projections', icon: TrendingUp },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-16'
        } flex flex-col bg-gray-900 border-r border-gray-800 transition-all duration-300 z-30 flex-shrink-0`}
      >
        {/* Logo / Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800 min-h-[64px]">
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap size={16} className="text-white" />
              </div>
              <div>
                <span className="font-black text-white text-base tracking-tight">ViralSpike</span>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[9px] font-bold bg-amber-500 text-black px-1.5 py-0.5 rounded tracking-widest uppercase leading-none">
                    ADMIN
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center mx-auto">
              <Zap size={16} className="text-white" />
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-white transition-colors p-1 rounded hover:bg-gray-800"
          >
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Admin Badge Banner */}
        {sidebarOpen && (
          <div className="mx-3 mt-3 px-3 py-2 bg-gradient-to-r from-red-900/60 to-orange-900/60 border border-red-700/50 rounded-lg">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-red-400" />
              <div>
                <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest">Super Admin</p>
                <p className="text-[10px] text-gray-400">Full system access</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group relative ${
                  active
                    ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/10 text-amber-400 border border-amber-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon
                  size={18}
                  className={`flex-shrink-0 ${active ? 'text-amber-400' : 'text-gray-500 group-hover:text-white'}`}
                />
                {sidebarOpen && (
                  <>
                    <span className="font-medium text-sm flex-1">{item.label}</span>
                    {active && <ChevronRight size={14} className="text-amber-400" />}
                  </>
                )}
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-amber-400 rounded-r" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom: Admin Info + Logout */}
        <div className="border-t border-gray-800 p-3 space-y-2">
          {sidebarOpen && (
            <div className="flex items-center gap-2 px-2 py-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-black">SA</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">Super Admin</p>
                <p className="text-[10px] text-amber-400 font-medium">admin@viralspike.pk</p>
              </div>
            </div>
          )}
          <button
            onClick={() => router.push('/')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-950/30 transition-all group ${
              !sidebarOpen ? 'justify-center' : ''
            }`}
          >
            <LogOut size={16} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 px-3 py-1.5 rounded-lg">
              <Shield size={14} className="text-white" />
              <span className="text-xs font-bold text-white tracking-widest uppercase">ADMIN PANEL</span>
            </div>
            <span className="text-gray-500 text-sm">ViralSpike Super Admin Console</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
              >
                <Bell size={18} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-12 w-72 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-700">
                    <p className="text-sm font-semibold text-white">System Alerts</p>
                  </div>
                  {[
                    { msg: '3 trials expiring today', type: 'warning' },
                    { msg: 'New signup: Zara Boutique, Lahore', type: 'success' },
                    { msg: 'Failed payment: Al-Noor Pharmacy', type: 'error' },
                    { msg: 'Agent Ali Khan hit 10 conversions', type: 'info' },
                  ].map((n, i) => (
                    <div key={i} className="px-4 py-3 border-b border-gray-700/50 hover:bg-gray-700/50 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            n.type === 'error'
                              ? 'bg-red-500'
                              : n.type === 'warning'
                              ? 'bg-amber-500'
                              : n.type === 'success'
                              ? 'bg-green-500'
                              : 'bg-blue-500'
                          }`}
                        />
                        <p className="text-xs text-gray-300">{n.msg}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Current time */}
            <div className="text-right hidden sm:block">
              <p className="text-xs text-gray-400">Live Dashboard</p>
              <p className="text-xs font-mono text-green-400">● Connected</p>
            </div>

            {/* Avatar */}
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-black">SA</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-950">
          {children}
        </main>
      </div>
    </div>
  );
}
