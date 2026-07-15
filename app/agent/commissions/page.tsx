'use client';

import { useState } from 'react';
import {
  DollarSign,
  Calendar,
  TrendingUp,
  CheckCircle2,
  Clock,
  Gift,
  ChevronDown,
  ChevronUp,
  Award,
  Info,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MONTHLY_CHART = [
  { month: 'Feb', amount: 18400 },
  { month: 'Mar', amount: 24700 },
  { month: 'Apr', amount: 31200 },
  { month: 'May', amount: 28900 },
  { month: 'Jun', amount: 37600 },
  { month: 'Jul', amount: 42300 },
];

const COMMISSION_ROWS = [
  { client: 'ABC Restaurant', plan: 'Growth – PKR 4,999', type: 'New', amount: 999, date: '2026-07-12', status: 'Paid' },
  { client: 'Pearl Wedding Hall', plan: 'Enterprise – PKR 14,999', type: 'New', amount: 2999, date: '2026-07-10', status: 'Paid' },
  { client: 'Sunrise Clinic', plan: 'Business – PKR 9,999', type: 'Residual', amount: 499, date: '2026-07-01', status: 'Paid' },
  { client: 'Fashion Boutique Gulberg', plan: 'Starter – PKR 3,499', type: 'Residual', amount: 174, date: '2026-07-01', status: 'Paid' },
  { client: 'Royal Gym (Trial)', plan: 'Growth – PKR 4,999', type: 'New', amount: 999, date: '2026-07-14', status: 'Pending' },
  { client: 'Tech Point (Trial)', plan: 'Pro – PKR 7,999', type: 'New', amount: 1599, date: '2026-07-13', status: 'Pending' },
  { client: 'Hafeez Pharmacy', plan: 'Growth – PKR 4,999', type: 'New', amount: 999, date: '2026-07-09', status: 'Paid' },
  { client: 'Al-Shifa Clinic', plan: 'Business – PKR 9,999', type: 'Residual', amount: 499, date: '2026-06-30', status: 'Paid' },
  { client: 'City Motors', plan: 'Pro – PKR 7,999', type: 'New', amount: 1599, date: '2026-06-28', status: 'Paid' },
  { client: 'ZK Real Estate', plan: 'Enterprise – PKR 14,999', type: 'Residual', amount: 749, date: '2026-06-25', status: 'Paid' },
  { client: 'Mumtaz Catering (Trial)', plan: 'Pro – PKR 7,999', type: 'New', amount: 1599, date: '2026-07-15', status: 'Pending' },
  { client: 'Gems Academy', plan: 'Growth – PKR 4,999', type: 'New', amount: 999, date: '2026-07-08', status: 'Paid' },
  { client: 'Healthy Bites Café', plan: 'Growth – PKR 4,999', type: 'Residual', amount: 249, date: '2026-07-01', status: 'Paid' },
  { client: 'Royal Sweets', plan: 'Starter – PKR 2,999', type: 'Residual', amount: 149, date: '2026-07-01', status: 'Paid' },
  { client: 'Express Laundry', plan: 'Starter – PKR 2,999', type: 'New', amount: 599, date: '2026-07-06', status: 'Paid' },
];

const HERO = {
  totalEarned: 186400,
  thisMonth: 42300,
  pending: 4197,
  lastPayout: '2026-07-01',
  nextPayout: '2026-08-01',
  bonusConversions: 8,
  bonusTarget: 10,
};

// ─── Custom tooltip ────────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-xs">
        <p className="text-gray-400 mb-0.5">{label}</p>
        <p className="font-bold text-white">PKR {payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function CommissionsPage() {
  const [showStructure, setShowStructure] = useState(true);

  const bonusProgress = (HERO.bonusConversions / HERO.bonusTarget) * 100;
  const pendingCount = COMMISSION_ROWS.filter((r) => r.status === 'Pending').length;
  const paidCount = COMMISSION_ROWS.filter((r) => r.status === 'Paid').length;

  return (
    <div className="p-4 sm:p-6 space-y-6">

      {/* ── Hero Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Earned to Date', value: `PKR ${HERO.totalEarned.toLocaleString()}`, icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-900/20 border-yellow-700/40' },
          { label: 'Earned This Month', value: `PKR ${HERO.thisMonth.toLocaleString()}`, icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-900/20 border-green-700/40' },
          { label: 'Pending Clearance', value: `PKR ${HERO.pending.toLocaleString()}`, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-900/20 border-amber-700/40' },
          { label: 'Last Payout Date', value: HERO.lastPayout, icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-900/20 border-blue-700/40' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className={`rounded-2xl border p-4 ${item.bg}`}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                <Icon size={16} className={item.color} />
              </div>
              <p className={`font-black text-base sm:text-lg text-white`}>{item.value}</p>
            </div>
          );
        })}
      </div>

      {/* ── Commission Structure ── */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <button
          onClick={() => setShowStructure(!showStructure)}
          className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-800/50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Info size={16} className="text-blue-400" />
            <h2 className="font-bold text-white">Commission Structure</h2>
          </div>
          {showStructure ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
        </button>

        {showStructure && (
          <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: '💵', title: '20% First Month', desc: '20% of first month subscription per new conversion', color: 'border-green-700/50 bg-green-900/20' },
              { icon: '🔄', title: '5% Monthly Residual', desc: '5% residual commission for each retained active client', color: 'border-blue-700/50 bg-blue-900/20' },
              { icon: '🎯', title: 'PKR 10,000 Bonus', desc: 'Flat bonus for every 10 conversions in a month', color: 'border-purple-700/50 bg-purple-900/20' },
              { icon: '🏆', title: 'PKR 25,000 Target Bonus', desc: 'Hit your monthly conversion target to earn this bonus', color: 'border-yellow-700/50 bg-yellow-900/20' },
            ].map((item) => (
              <div key={item.title} className={`flex items-start gap-3 rounded-xl border p-3 ${item.color}`}>
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="font-semibold text-white text-sm">{item.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                </div>
                <CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Chart + Bonus tracker ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Bar chart */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white">Monthly Commissions</h2>
            <span className="text-xs text-gray-500">Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_CHART} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: '#6b7280', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                {MONTHLY_CHART.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={index === MONTHLY_CHART.length - 1 ? '#16a34a' : '#374151'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bonus Tracker + Payout */}
        <div className="space-y-4">
          {/* Bonus tracker */}
          <div className="bg-gray-900 border border-purple-700/40 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Gift size={16} className="text-purple-400" />
              <h2 className="font-bold text-white text-sm">PKR 10,000 Bonus Tracker</h2>
            </div>
            <div className="text-center mb-3">
              <p className="text-4xl font-black text-white">{HERO.bonusConversions}</p>
              <p className="text-xs text-gray-500">of {HERO.bonusTarget} conversions needed</p>
            </div>
            <div className="h-3 bg-gray-800 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full transition-all"
                style={{ width: `${bonusProgress}%` }}
              />
            </div>
            <p className="text-xs text-center text-gray-400">
              {HERO.bonusTarget - HERO.bonusConversions} more conversions to unlock bonus! 🎁
            </p>
          </div>

          {/* Payout calendar */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={16} className="text-blue-400" />
              <h2 className="font-bold text-white text-sm">Payout Calendar</h2>
            </div>
            <div className="space-y-3">
              <div className="bg-green-900/20 border border-green-700/40 rounded-xl px-3 py-2.5">
                <p className="text-xs text-gray-400 mb-0.5">Last Payout Received</p>
                <p className="text-white font-bold text-sm">{HERO.lastPayout}</p>
                <p className="text-xs text-green-400">PKR {HERO.thisMonth.toLocaleString()} cleared</p>
              </div>
              <div className="bg-blue-900/20 border border-blue-700/40 rounded-xl px-3 py-2.5">
                <p className="text-xs text-gray-400 mb-0.5">Next Payout Due</p>
                <p className="text-white font-bold text-sm">{HERO.nextPayout}</p>
                <p className="text-xs text-blue-400">PKR {HERO.pending.toLocaleString()} pending</p>
              </div>
              <p className="text-xs text-center text-gray-600">Payouts processed every 1st of the month</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Breakdown Table ── */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <h2 className="font-bold text-white">Commission Breakdown</h2>
          <div className="flex gap-2 text-xs">
            <span className="bg-green-900/40 border border-green-700/40 text-green-400 px-2 py-1 rounded-full">{paidCount} Paid</span>
            <span className="bg-amber-900/40 border border-amber-700/40 text-amber-400 px-2 py-1 rounded-full">{pendingCount} Pending</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left px-5 py-3 text-xs text-gray-500 font-semibold uppercase tracking-wider">Client</th>
                <th className="text-left px-4 py-3 text-xs text-gray-500 font-semibold uppercase tracking-wider">Plan</th>
                <th className="text-left px-4 py-3 text-xs text-gray-500 font-semibold uppercase tracking-wider">Type</th>
                <th className="text-right px-4 py-3 text-xs text-gray-500 font-semibold uppercase tracking-wider">Amount</th>
                <th className="text-left px-4 py-3 text-xs text-gray-500 font-semibold uppercase tracking-wider">Date</th>
                <th className="text-center px-4 py-3 text-xs text-gray-500 font-semibold uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {COMMISSION_ROWS.map((row, i) => (
                <tr key={i} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-5 py-3">
                    <p className="font-medium text-white text-xs">{row.client}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-gray-400 text-xs">{row.plan}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      row.type === 'New'
                        ? 'bg-green-900/50 text-green-400 border border-green-700/40'
                        : 'bg-blue-900/50 text-blue-400 border border-blue-700/40'
                    }`}>
                      {row.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="font-bold text-white text-xs">PKR {row.amount.toLocaleString()}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-gray-500 text-xs">{row.date}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      row.status === 'Paid'
                        ? 'bg-green-900/50 text-green-400'
                        : 'bg-amber-900/50 text-amber-400'
                    }`}>
                      {row.status === 'Paid' ? '✅ Paid' : '⏳ Pending'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-gray-700 bg-gray-800/40">
                <td colSpan={3} className="px-5 py-3 text-xs font-bold text-gray-300">Total (this view)</td>
                <td className="px-4 py-3 text-right text-xs font-black text-white">
                  PKR {COMMISSION_ROWS.reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

    </div>
  );
}
