'use client';

import { useState } from 'react';
import Link from 'next/link';

const stats = [
  {
    icon: '💬',
    label: 'Messages Sent Today',
    value: '12,847',
    change: '+8.2%',
    up: true,
    color: 'from-[#25D366]/20 to-[#128C7E]/10',
    iconBg: 'bg-[#25D366]/15',
  },
  {
    icon: '👥',
    label: 'Active Contacts',
    value: '3,421',
    change: '+3.1%',
    up: true,
    color: 'from-[#3B82F6]/20 to-[#3B82F6]/5',
    iconBg: 'bg-[#3B82F6]/15',
  },
  {
    icon: '📣',
    label: 'Campaigns Running',
    value: '5',
    change: '-1',
    up: false,
    color: 'from-[#F59E0B]/20 to-[#F59E0B]/5',
    iconBg: 'bg-[#F59E0B]/15',
  },
  {
    icon: '🤖',
    label: 'Bot Sessions Today',
    value: '234',
    change: '+12.5%',
    up: true,
    color: 'from-[#8B5CF6]/20 to-[#8B5CF6]/5',
    iconBg: 'bg-[#8B5CF6]/15',
  },
];

const campaigns = [
  { name: 'Eid Special Offer', status: 'sent', sent: 2400, delivered: 2280, read: 1920, cta: 384 },
  { name: 'New Product Launch', status: 'sent', sent: 1800, delivered: 1710, read: 1350, cta: 270 },
  { name: 'Summer Sale 2026', status: 'running', sent: 800, delivered: 780, read: 560, cta: 112 },
  { name: 'Follow Up Drip #3', status: 'scheduled', sent: 0, delivered: 0, read: 0, cta: 0 },
  { name: 'VIP Loyalty Reward', status: 'draft', sent: 0, delivered: 0, read: 0, cta: 0 },
];

const activityFeed = [
  { icon: '📣', text: 'Campaign "Eid Special Offer" sent to 2,400 contacts', time: '5 min ago', color: 'bg-[#25D366]/10 text-[#25D366]' },
  { icon: '👤', text: 'New lead: Fatima Malik from Lahore opted in', time: '12 min ago', color: 'bg-[#3B82F6]/10 text-[#3B82F6]' },
  { icon: '🤖', text: 'Bot handled 23 new conversations automatically', time: '34 min ago', color: 'bg-[#8B5CF6]/10 text-[#8B5CF6]' },
  { icon: '👥', text: '47 contacts imported via CSV (Karachi batch)', time: '1 hr ago', color: 'bg-[#F59E0B]/10 text-[#F59E0B]' },
  { icon: '📣', text: 'Campaign "Ramzan Deals" reached 89% read rate', time: '2 hr ago', color: 'bg-[#25D366]/10 text-[#25D366]' },
  { icon: '💬', text: 'Ali Hassan replied in Team Inbox (Hot Lead)', time: '3 hr ago', color: 'bg-[#EC4899]/10 text-[#EC4899]' },
  { icon: '🤖', text: 'Chatbot escalated 3 conversations to human agent', time: '4 hr ago', color: 'bg-[#8B5CF6]/10 text-[#8B5CF6]' },
  { icon: '👤', text: 'Contact Usman Tariq added via WhatsApp link', time: '5 hr ago', color: 'bg-[#3B82F6]/10 text-[#3B82F6]' },
];

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    sent: 'bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20',
    running: 'bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20',
    scheduled: 'bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/20',
    draft: 'bg-white/5 text-gray-400 border border-white/10',
    failed: 'bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20',
  };
  return map[status] ?? map.draft;
};

export default function DashboardPage() {
  const [quickActionHover, setQuickActionHover] = useState<number | null>(null);

  const quickActions = [
    { icon: '📣', label: '+ New Campaign', href: '/dashboard/campaigns', color: '#25D366' },
    { icon: '👥', label: '+ Add Contact', href: '/dashboard/contacts', color: '#3B82F6' },
    { icon: '🤖', label: 'Edit Chatbot', href: '/dashboard/chatbot', color: '#8B5CF6' },
    { icon: '📊', label: 'View Reports', href: '/dashboard/analytics', color: '#F59E0B' },
  ];

  return (
    <div className="p-5 space-y-6 max-w-[1400px] mx-auto">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0D1A14] via-[#0F1F18] to-[#0D1117] border border-[#25D366]/15 p-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(37,211,102,0.08)_0%,transparent_60%)]" />
        <div className="relative flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-white font-heading">
              Good morning, Ahmad Store! 👋
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Your campaigns are performing <span className="text-[#25D366] font-semibold">8.2% better</span> than yesterday. Keep it up!
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20">
              <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
              <span className="text-[#25D366] text-sm font-semibold">WhatsApp Live</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.color} border border-white/8 p-5 card-hover`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${stat.iconBg} flex items-center justify-center text-lg`}>
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.up ? 'bg-[#25D366]/10 text-[#25D366]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>
                {stat.up ? '↑' : '↓'} {stat.change}
              </span>
            </div>
            <div className="text-2xl font-black text-white font-heading">{stat.value}</div>
            <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Campaign Performance Table */}
        <div className="xl:col-span-2 bg-[#141A26] border border-white/8 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h3 className="font-bold text-white text-sm font-heading">Recent Campaign Performance</h3>
            <Link href="/dashboard/campaigns" className="text-xs text-[#25D366] hover:underline font-medium">
              View All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Campaign', 'Status', 'Sent', 'Delivered', 'Read', 'CTA Clicks'].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/3 transition-colors">
                    <td className="px-5 py-3.5 text-white font-medium text-sm">{c.name}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusBadge(c.status)}`}>
                        {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-300 tabular-nums">{c.sent.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-gray-300 tabular-nums">
                      {c.delivered > 0 ? (
                        <span className="text-[#25D366]">{((c.delivered / c.sent) * 100).toFixed(0)}%</span>
                      ) : '—'}
                    </td>
                    <td className="px-5 py-3.5 tabular-nums">
                      {c.read > 0 ? (
                        <span className="text-[#3B82F6]">{((c.read / c.sent) * 100).toFixed(0)}%</span>
                      ) : '—'}
                    </td>
                    <td className="px-5 py-3.5 tabular-nums">
                      {c.cta > 0 ? (
                        <span className="text-[#F59E0B]">{c.cta.toLocaleString()}</span>
                      ) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[#141A26] border border-white/8 rounded-2xl p-5">
          <h3 className="font-bold text-white text-sm font-heading mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {quickActions.map((action, i) => (
              <Link
                key={i}
                href={action.href}
                onMouseEnter={() => setQuickActionHover(i)}
                onMouseLeave={() => setQuickActionHover(null)}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/3 hover:bg-white/7 border border-white/5 hover:border-white/15 transition-all group"
              >
                <span className="text-xl">{action.icon}</span>
                <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors flex-1">
                  {action.label}
                </span>
                <svg
                  className={`w-4 h-4 transition-all ${quickActionHover === i ? 'translate-x-1 opacity-100' : 'opacity-30'}`}
                  style={{ color: action.color }}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>

          {/* ROI Widget */}
          <div className="mt-5 p-4 rounded-xl bg-gradient-to-br from-[#25D366]/10 to-[#128C7E]/5 border border-[#25D366]/15">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">💰</span>
              <span className="text-xs font-bold text-[#25D366] uppercase tracking-wide">ROI This Month</span>
            </div>
            <div className="text-xl font-black text-white font-heading">₨ 45,000 saved</div>
            <p className="text-xs text-gray-400 mt-1">vs traditional SMS/print marketing costs</p>
            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
              <span className="text-gray-500">Traditional: ₨ 58,000</span>
              <span className="text-[#25D366] font-bold">ViralSpike: ₨ 13,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="xl:col-span-2 bg-[#141A26] border border-white/8 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h3 className="font-bold text-white text-sm font-heading">Activity Feed</h3>
            <span className="text-xs text-gray-500">Last 24 hours</span>
          </div>
          <div className="divide-y divide-white/5">
            {activityFeed.map((item, i) => (
              <div key={i} className="flex items-start gap-4 px-5 py-3.5 hover:bg-white/3 transition-colors">
                <div className={`w-8 h-8 rounded-xl ${item.color} flex items-center justify-center text-sm flex-shrink-0`}>
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-300 leading-snug">{item.text}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Number Status */}
        <div className="space-y-4">
          <div className="bg-[#141A26] border border-white/8 rounded-2xl p-5">
            <h3 className="font-bold text-white text-sm font-heading mb-4">WhatsApp Number</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center text-2xl">
                    📱
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#25D366] border-2 border-[#141A26] animate-pulse" />
                </div>
                <div>
                  <div className="text-white font-bold text-base">+92 300 1234567</div>
                  <div className="text-xs text-gray-500">Ahmad Store Official</div>
                </div>
              </div>

              <div className="space-y-2.5">
                {[
                  { label: 'Connection Status', value: 'Active', color: 'text-[#25D366]' },
                  { label: 'Meta Verification', value: '✓ Verified', color: 'text-[#3B82F6]' },
                  { label: 'Quality Rating', value: '🟢 High', color: 'text-white' },
                  { label: 'Daily Limit', value: '10,000 msgs', color: 'text-gray-300' },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{row.label}</span>
                    <span className={`text-xs font-semibold ${row.color}`}>{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-500">Daily usage</span>
                  <span className="text-xs text-gray-400">12,847 / 10,000</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[95%] bg-gradient-to-r from-[#128C7E] to-[#25D366] rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Mini ROI banner */}
          <div className="bg-gradient-to-br from-[#1a1040] to-[#0f1a2e] border border-[#8B5CF6]/20 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span>⚡</span>
              <span className="text-xs font-bold text-[#8B5CF6] uppercase tracking-wider">Pro Tip</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Upgrade to <span className="text-white font-semibold">Growth plan</span> to unlock unlimited campaigns & AI chatbots.
            </p>
            <Link
              href="/dashboard/billing"
              className="mt-3 w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-[#8B5CF6] text-white text-xs font-bold hover:bg-[#7C3AED] transition-colors"
            >
              Upgrade Now →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
