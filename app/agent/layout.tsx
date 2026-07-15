'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Target,
  DollarSign,
  ClipboardList,
  BookOpen,
  Menu,
  X,
  Trophy,
  ChevronRight,
  Bell,
  LogOut,
  Star,
} from 'lucide-react';

const navItems = [
  { label: 'My Dashboard', href: '/agent', icon: Home },
  { label: 'Lead Pipeline', href: '/agent/leads', icon: Target },
  { label: 'Commissions', href: '/agent/commissions', icon: DollarSign },
  { label: 'Onboarding', href: '/agent/onboarding', icon: ClipboardList },
  { label: 'Resources', href: '/agent/resources', icon: BookOpen },
];

const AGENT = {
  name: 'Usman Tariq',
  city: 'Lahore',
  tier: 'Gold',
  rank: 3,
  totalAgents: 32,
  avatar: 'UT',
};

const tierColors: Record<string, string> = {
  Bronze: 'bg-orange-800 text-orange-200',
  Silver: 'bg-slate-600 text-slate-100',
  Gold: 'bg-yellow-600 text-yellow-100',
  Platinum: 'bg-cyan-700 text-cyan-100',
};

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/agent') return pathname === '/agent';
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 w-64 bg-gray-900 border-r border-gray-800
          flex flex-col transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-sm">VS</span>
            </div>
            <span className="font-bold text-white text-lg">ViralSpike</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Agent profile mini card */}
        <div className="mx-3 mt-4 mb-2 bg-gray-800 rounded-xl p-3 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
              {AGENT.avatar}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm text-white truncate">{AGENT.name}</p>
              <p className="text-xs text-gray-400 truncate">📍 {AGENT.city}</p>
            </div>
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${tierColors[AGENT.tier]}`}>
              ⭐ {AGENT.tier}
            </span>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Trophy size={12} className="text-yellow-400" />
              <span className="text-yellow-400 font-semibold">#{AGENT.rank}</span>
              <span>of {AGENT.totalAgents}</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-150 group
                  ${active
                    ? 'bg-green-600 text-white shadow-lg shadow-green-900/40'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }
                `}
              >
                <Icon size={18} className={active ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'} />
                <span className="flex-1">{item.label}</span>
                {active && <ChevronRight size={14} />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="px-3 pb-4 pt-2 border-t border-gray-800 space-y-1">
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:bg-gray-800 hover:text-white transition-all">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
          <p className="text-center text-xs text-gray-600 mt-2">Agent Portal v2.4</p>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header */}
        <header className="bg-gray-900 border-b border-gray-800 px-4 sm:px-6 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {/* Hamburger for mobile */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white p-1 rounded-md"
            >
              <Menu size={22} />
            </button>

            {/* Breadcrumb page title */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Sales Agent Portal</p>
              <h1 className="text-white font-bold text-lg leading-tight">
                {navItems.find((n) => isActive(n.href))?.label ?? 'Dashboard'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Rank badge */}
            <div className="hidden sm:flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-full px-3 py-1.5">
              <Trophy size={14} className="text-yellow-400" />
              <span className="text-xs font-semibold text-yellow-400">#{AGENT.rank}</span>
              <span className="text-xs text-gray-400">of {AGENT.totalAgents} this month</span>
            </div>

            {/* City */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400">
              <span>📍</span>
              <span className="font-medium text-gray-300">{AGENT.city}</span>
            </div>

            {/* Tier badge */}
            <span className={`hidden sm:inline text-xs font-bold px-2.5 py-1 rounded-full ${tierColors[AGENT.tier]}`}>
              <Star size={10} className="inline mr-1" />
              {AGENT.tier}
            </span>

            {/* Notifications */}
            <button className="relative text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-gray-800 transition-colors">
              <Bell size={18} />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-green-500 rounded-full" />
            </button>

            {/* Avatar */}
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center font-bold text-xs cursor-pointer">
              {AGENT.avatar}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-gray-950">
          {children}
        </main>
      </div>
    </div>
  );
}
