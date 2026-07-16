import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Users, CreditCard, Settings, LogOut, Menu } from 'lucide-react';

export default function AgencyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900/50 backdrop-blur-md border-r border-gray-800 flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="text-green-500">Viral</span>Spike
          </h2>
          <p className="text-xs text-gray-400 mt-1">Agency Portal</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/agency" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors">
            <LayoutDashboard size={20} />
            <span>Overview</span>
          </Link>
          <Link href="/agency/clients" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors">
            <Users size={20} />
            <span>Sub-Accounts</span>
          </Link>
          <Link href="/agency/credits" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors">
            <CreditCard size={20} />
            <span>Buy Credits</span>
          </Link>
          <Link href="/agency/settings" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors">
            <Settings size={20} />
            <span>White-Label</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button className="flex w-full items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 border-b border-gray-800 bg-gray-900/30 backdrop-blur-sm md:hidden">
            <div className="font-bold text-lg">Agency Portal</div>
            <button className="p-2 bg-gray-800 rounded-lg"><Menu size={20}/></button>
        </header>
        <div className="flex-1 overflow-auto p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
