"use client";

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { MessageSquare, Users, TrendingUp, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const messageData = [
  { name: 'Mon', sent: 4000, delivered: 3800, read: 2400 },
  { name: 'Tue', sent: 3000, delivered: 2900, read: 1398 },
  { name: 'Wed', sent: 2000, delivered: 1950, read: 9800 },
  { name: 'Thu', sent: 2780, delivered: 2600, read: 3908 },
  { name: 'Fri', sent: 1890, delivered: 1800, read: 4800 },
  { name: 'Sat', sent: 2390, delivered: 2300, read: 3800 },
  { name: 'Sun', sent: 3490, delivered: 3400, read: 4300 },
];

const conversionData = [
  { name: 'Week 1', rate: 12 },
  { name: 'Week 2', rate: 15 },
  { name: 'Week 3', rate: 18 },
  { name: 'Week 4', rate: 22 },
];

export default function AnalyticsPage() {
  const StatCard = ({ title, value, change, isPositive, icon: Icon }: any) => (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon className="w-16 h-16 text-[#25D366]" />
      </div>
      <div className="relative z-10">
        <h3 className="text-gray-400 text-sm font-medium mb-2 flex items-center gap-2">
          {title}
        </h3>
        <div className="flex items-baseline gap-3 mb-2">
          <span className="text-3xl font-bold text-white">{value}</span>
          <span className={`flex items-center text-sm font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
            {change}
          </span>
        </div>
        <p className="text-xs text-gray-500">vs. previous period</p>
      </div>
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto text-gray-100">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Analytics Dashboard</h1>
        <p className="text-gray-400">Track your WhatsApp campaign performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Messages Sent" value="24.8k" change="+12.5%" isPositive={true} icon={MessageSquare} />
        <StatCard title="Active Contacts" value="8,240" change="+5.2%" isPositive={true} icon={Users} />
        <StatCard title="Engagement Rate" value="68.4%" change="-2.1%" isPositive={false} icon={Activity} />
        <StatCard title="Conversion Rate" value="14.2%" change="+18.4%" isPositive={true} icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 lg:col-span-2 shadow-sm shadow-black/50">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-white">Message Delivery Trends</h2>
            <select className="bg-gray-950 border border-gray-700 text-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-[#25D366]">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={messageData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#25D366" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#25D366" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRead" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} tickMargin={10} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} tickMargin={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '0.5rem', color: '#f3f4f6' }}
                  itemStyle={{ color: '#f3f4f6' }}
                />
                <Area type="monotone" dataKey="sent" stroke="#25D366" strokeWidth={2} fillOpacity={1} fill="url(#colorSent)" />
                <Area type="monotone" dataKey="read" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorRead)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-sm shadow-black/50">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white">Conversion Rate</h2>
            <p className="text-sm text-gray-400">Weekly performance</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#1f2937' }}
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '0.5rem' }}
                />
                <Bar dataKey="rate" fill="#25D366" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-green-400 mb-1">On track for the month</h4>
                <p className="text-xs text-green-300/80">Conversions are up 18% compared to last week. Keep up the good work!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
