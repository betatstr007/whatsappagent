import React from 'react';
import { Users, Bot, Coins, ArrowUpRight } from 'lucide-react';

export default function AgencyOverview() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold text-white">Agency Overview</h1>
        <p className="text-gray-400 mt-2">Monitor your clients, bots, and reseller metrics.</p>
      </header>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl shadow-lg relative overflow-hidden group hover:border-green-500/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Users size={64} />
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
              <Users size={24} />
            </div>
            <h3 className="text-lg font-medium text-gray-300">Total Clients</h3>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-bold text-white">42</span>
            <span className="flex items-center text-sm text-green-400 mb-1">
              <ArrowUpRight size={16} /> +12%
            </span>
          </div>
        </div>

        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl shadow-lg relative overflow-hidden group hover:border-green-500/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Bot size={64} />
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
              <Bot size={24} />
            </div>
            <h3 className="text-lg font-medium text-gray-300">Active Bots</h3>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-bold text-white">156</span>
            <span className="flex items-center text-sm text-green-400 mb-1">
              <ArrowUpRight size={16} /> +8%
            </span>
          </div>
        </div>

        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl shadow-lg relative overflow-hidden group hover:border-green-500/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Coins size={64} />
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-500/10 text-green-400 rounded-xl">
              <Coins size={24} />
            </div>
            <h3 className="text-lg font-medium text-gray-300">Wholesale Credits</h3>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-bold text-white">2.4M</span>
            <span className="flex items-center text-sm text-red-400 mb-1">
               -100k
            </span>
          </div>
        </div>
      </div>

      {/* Placeholder Chart */}
      <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Reseller Revenue</h3>
            <select className="bg-gray-800 border border-gray-700 text-gray-300 rounded-lg px-3 py-1.5 outline-none focus:border-green-500">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
            </select>
        </div>
        <div className="h-64 flex items-end justify-between gap-2 border-l border-b border-gray-700 pb-2 pl-2">
            {/* Mock bars */}
            {[40, 60, 30, 80, 50, 90, 70, 100, 85, 65, 45, 75].map((h, i) => (
                <div key={i} className="w-full bg-gradient-to-t from-green-600/50 to-green-400/80 rounded-t-sm hover:from-green-500 hover:to-green-300 transition-all cursor-pointer relative group" style={{ height: `${h}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        ${h * 10}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
