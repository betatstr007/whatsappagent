'use client';

import { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  BarChart2,
  Zap,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// ── Data ──────────────────────────────────────────────────────────────────────
const mrrMonthly = [
  { month: 'Aug-24', newMRR: 850000, expansionMRR: 120000, churnMRR: -95000, totalMRR: 2200000 },
  { month: 'Sep-24', newMRR: 920000, expansionMRR: 140000, churnMRR: -110000, totalMRR: 2900000 },
  { month: 'Oct-24', newMRR: 1050000, expansionMRR: 165000, churnMRR: -125000, totalMRR: 3600000 },
  { month: 'Nov-24', newMRR: 980000, expansionMRR: 175000, churnMRR: -130000, totalMRR: 4100000 },
  { month: 'Dec-24', newMRR: 1100000, expansionMRR: 185000, churnMRR: -145000, totalMRR: 4800000 },
  { month: 'Jan-25', newMRR: 1200000, expansionMRR: 195000, churnMRR: -155000, totalMRR: 5300000 },
  { month: 'Feb-25', newMRR: 980000, expansionMRR: 180000, churnMRR: -140000, totalMRR: 5900000 },
  { month: 'Mar-25', newMRR: 870000, expansionMRR: 190000, churnMRR: -160000, totalMRR: 6200000 },
  { month: 'Apr-25', newMRR: 1050000, expansionMRR: 200000, churnMRR: -175000, totalMRR: 6600000 },
  { month: 'May-25', newMRR: 1150000, expansionMRR: 210000, churnMRR: -185000, totalMRR: 7000000 },
  { month: 'Jun-25', newMRR: 750000, expansionMRR: 195000, churnMRR: -280000, totalMRR: 6500000 },
  { month: 'Jul-25', newMRR: 1300000, expansionMRR: 220000, churnMRR: -195000, totalMRR: 7500000 },
];

const revenueByPlan = [
  { name: 'Starter (PKR 5k)', value: 15_00_000, pct: 20, color: '#6366f1' },
  { name: 'Basic (PKR 10k)', value: 41_25_000, pct: 55, color: '#10b981' },
  { name: 'Premium (PKR 20k)', value: 18_75_000, pct: 25, color: '#f59e0b' },
];

const revenueByCity = [
  { city: 'Lahore', mrr: 3_120_000 },
  { city: 'Faisalabad', mrr: 1_980_000 },
  { city: 'Rawalpindi', mrr: 1_340_000 },
  { city: 'Gujranwala', mrr: 870_000 },
  { city: 'Multan', mrr: 760_000 },
  { city: 'Sialkot', mrr: 540_000 },
  { city: 'Sargodha', mrr: 320_000 },
  { city: 'Bahawalpur', mrr: 190_000 },
];

const revenueByCategory = [
  { cat: 'Retail / Fashion', mrr: 1_800_000 },
  { cat: 'Food & Beverage', mrr: 1_200_000 },
  { cat: 'Healthcare / Pharma', mrr: 980_000 },
  { cat: 'Electronics', mrr: 870_000 },
  { cat: 'Real Estate', mrr: 760_000 },
  { cat: 'Education', mrr: 650_000 },
  { cat: 'Automotive', mrr: 580_000 },
  { cat: 'Textile / Leather', mrr: 540_000 },
  { cat: 'Logistics', mrr: 420_000 },
  { cat: 'Agriculture', mrr: 380_000 },
];

const agentCommissions = [
  { agent: 'Ali Khan', city: 'Lahore', clients: 34, mrr: 1_200_000, commission: 240_000, rate: '20%' },
  { agent: 'Usman Tariq', city: 'Faisalabad', clients: 28, mrr: 980_000, commission: 196_000, rate: '20%' },
  { agent: 'Sara Malik', city: 'Rawalpindi', clients: 24, mrr: 840_000, commission: 168_000, rate: '20%' },
  { agent: 'Bilal Ahmed', city: 'Gujranwala', clients: 21, mrr: 720_000, commission: 144_000, rate: '20%' },
  { agent: 'Fatima Noor', city: 'Sialkot', clients: 18, mrr: 630_000, commission: 126_000, rate: '20%' },
  { agent: 'Hassan Raza', city: 'Sargodha', clients: 12, mrr: 420_000, commission: 84_000, rate: '20%' },
  { agent: 'Zaid Hussain', city: 'Multan', clients: 9, mrr: 315_000, commission: 63_000, rate: '20%' },
  { agent: 'Nadia Khan', city: 'Bahawalpur', clients: 6, mrr: 210_000, commission: 42_000, rate: '20%' },
];

const periods = ['This Month', 'Last 3 Months', 'Last 6 Months', 'This Year'];

const heroMetrics = [
  { label: 'Current MRR', value: 'PKR 75,00,000', sub: 'PKR 75 Lakh', icon: DollarSign, color: 'from-green-500 to-emerald-600', trend: null },
  { label: 'MRR Growth', value: '+PKR 8,50,000', sub: 'vs last month', icon: TrendingUp, color: 'from-blue-500 to-blue-600', trend: 'up' },
  { label: 'ARR Run Rate', value: 'PKR 9 Crore', sub: 'PKR 9,00,00,000', icon: BarChart2, color: 'from-purple-500 to-violet-600', trend: 'up' },
  { label: 'CAC', value: 'PKR 2,800', sub: 'Cost to acquire', icon: Target, color: 'from-orange-500 to-red-500', trend: null },
  { label: 'LTV', value: 'PKR 96,000', sub: 'Avg lifetime value', icon: Users, color: 'from-teal-500 to-cyan-600', trend: 'up' },
  { label: 'LTV:CAC Ratio', value: '34 : 1', sub: 'Excellent (>3 = good)', icon: Zap, color: 'from-amber-500 to-yellow-500', trend: 'up' },
];

const CustomBarLabel = ({ x, y, width, value }: { x?: number; y?: number; width?: number; value?: number }) => {
  if (!value) return null;
  return (
    <text x={(x ?? 0) + (width ?? 0) / 2} y={(y ?? 0) - 4} fill="#9ca3af" textAnchor="middle" fontSize={10} fontWeight={600}>
      PKR {((value ?? 0) / 100_000).toFixed(1)}L
    </text>
  );
};

export default function AdminRevenuePage() {
  const [period, setPeriod] = useState('This Month');

  const totalCommission = agentCommissions.reduce((s, a) => s + a.commission, 0);
  const totalAgentMRR = agentCommissions.reduce((s, a) => s + a.mrr, 0);
  const projectedNextMonth = Math.round(7_500_000 * 1.12);

  return (
    <div className="p-6 space-y-6">
      {/* Title + Period Selector */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Revenue & Financial Dashboard</h1>
          <p className="text-gray-400 text-sm mt-0.5">Comprehensive financial analytics for ViralSpike Pakistan</p>
        </div>
        <div className="flex bg-gray-900 border border-gray-800 rounded-xl p-1 gap-1">
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                period === p ? 'bg-amber-500 text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* ── Hero Metrics ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {heroMetrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-all">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${m.color} flex items-center justify-center mb-3`}>
                <Icon size={16} className="text-white" />
              </div>
              <p className="text-base font-black text-white leading-tight">{m.value}</p>
              <p className="text-[10px] text-gray-500 mt-1 leading-tight">{m.label}</p>
              <p className="text-[10px] text-gray-600 mt-0.5">{m.sub}</p>
              {m.trend && (
                <div className="flex items-center gap-0.5 mt-1.5 text-green-400 text-[11px] font-semibold">
                  <ArrowUpRight size={11} /> Growing
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── CHART 1: MRR Growth Area ─────────────────────────── */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-white">MRR Growth — 12 Months</h2>
            <p className="text-xs text-gray-500 mt-0.5">Monthly Recurring Revenue trajectory</p>
          </div>
          <div className="flex items-center gap-2 text-green-400 text-xs font-semibold bg-green-950/40 border border-green-800/50 px-3 py-1 rounded-lg">
            <ArrowUpRight size={13} /> +241% YoY
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={mrrMonthly} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="mrrAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 100_000).toFixed(0)}L`}
            />
            <Tooltip
              contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
              labelStyle={{ color: '#e5e7eb', fontWeight: 700 }}
              formatter={(v: any) => [`PKR ${(Number(v) / 100_000).toFixed(2)}L`, 'MRR']}
            />
            <Area
              type="monotone"
              dataKey="totalMRR"
              name="Total MRR"
              stroke="#10b981"
              strokeWidth={2.5}
              fill="url(#mrrAreaGrad)"
              dot={{ fill: '#10b981', r: 3 }}
              activeDot={{ r: 5, fill: '#34d399' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ── CHART 2: Stacked Bar — New / Expansion / Churned ─── */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-white">MRR Movement — New vs Expansion vs Churn</h2>
            <p className="text-xs text-gray-500 mt-0.5">Monthly waterfall breakdown</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-green-500" />New MRR</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-blue-500" />Expansion</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-red-500" />Churn</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={mrrMonthly} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 100_000).toFixed(0)}L`}
            />
            <Tooltip
              contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
              labelStyle={{ color: '#e5e7eb', fontWeight: 700 }}
              formatter={(v: any, name: any) => [`PKR ${Math.abs(Number(v) / 100_000).toFixed(2)}L`, name]}
            />
            <Bar dataKey="newMRR" name="New MRR" fill="#10b981" radius={[2, 2, 0, 0]} stackId="a" />
            <Bar dataKey="expansionMRR" name="Expansion MRR" fill="#3b82f6" radius={[2, 2, 0, 0]} stackId="a" />
            <Bar dataKey="churnMRR" name="Churned MRR" fill="#ef4444" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Row: Pie + City Bar ───────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* CHART 3: Revenue by Plan Pie */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="font-bold text-white mb-4">Revenue by Plan Tier</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={revenueByPlan}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                label={({ payload }: any) => `${payload.pct}%`}
                labelLine={false}
              >
                {revenueByPlan.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
                formatter={(v: any) => [`PKR ${(Number(v) / 100_000).toFixed(2)}L`, '']}
              />
              <Legend formatter={(value) => <span className="text-xs text-gray-300">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2.5 mt-2">
            {revenueByPlan.map((p) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">{p.name}</span>
                    <span className="text-white font-bold">PKR {(p.value / 100_000).toFixed(2)}L ({p.pct}%)</span>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${p.pct}%`, background: p.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CHART 4: Revenue by City */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="font-bold text-white mb-4">Revenue by Punjab City (Top 8)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={revenueByCity}
              layout="vertical"
              margin={{ top: 0, right: 60, left: 10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" horizontal={false} />
              <XAxis
                type="number"
                tick={{ fill: '#6b7280', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${(v / 100_000).toFixed(0)}L`}
              />
              <YAxis
                type="category"
                dataKey="city"
                tick={{ fill: '#d1d5db', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={80}
              />
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
                formatter={(v: any) => [`PKR ${(Number(v) / 100_000).toFixed(2)}L`, 'MRR']}
              />
              <Bar dataKey="mrr" fill="#6366f1" radius={[0, 4, 4, 0]}>
                {revenueByCity.map((_, i) => (
                  <Cell
                    key={i}
                    fill={i === 0 ? '#f59e0b' : i === 1 ? '#10b981' : i === 2 ? '#6366f1' : '#4b5563'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Revenue by Category (Horizontal Bar) ───────────── */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h2 className="font-bold text-white mb-4">Revenue by Business Category</h2>
        <div className="space-y-3">
          {revenueByCategory.map((cat, i) => {
            const pct = (cat.mrr / revenueByCategory[0].mrr) * 100;
            return (
              <div key={cat.cat} className="flex items-center gap-3">
                <span className="w-4 text-xs text-gray-500 text-right flex-shrink-0">{i + 1}</span>
                <span className="text-xs text-gray-300 w-36 flex-shrink-0">{cat.cat}</span>
                <div className="flex-1 h-5 bg-gray-800 rounded overflow-hidden">
                  <div
                    className="h-full rounded bg-gradient-to-r from-emerald-600 to-green-400 flex items-center pl-2 transition-all"
                    style={{ width: `${pct}%` }}
                  >
                    {pct > 30 && (
                      <span className="text-[9px] text-white font-bold">PKR {(cat.mrr / 100_000).toFixed(1)}L</span>
                    )}
                  </div>
                </div>
                <span className="text-xs font-bold text-green-400 w-20 text-right flex-shrink-0">
                  PKR {(cat.mrr / 100_000).toFixed(1)}L
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Agent Commission Table ──────────────────────────── */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-white">Agent Commission Summary</h2>
          <div className="text-right">
            <p className="text-xs text-gray-500">Total Commissions This Month</p>
            <p className="text-lg font-black text-amber-400">PKR {(totalCommission / 100_000).toFixed(2)}L</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                {['Agent', 'City', 'Clients', 'MRR Generated', 'Rate', 'Commission Earned'].map((h) => (
                  <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {agentCommissions.map((a, i) => (
                <tr key={a.agent} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${i === 0 ? 'bg-amber-400 text-black' : i === 1 ? 'bg-gray-400 text-black' : 'bg-gray-700 text-gray-300'}`}>
                        {i + 1}
                      </div>
                      <span className="font-semibold text-white">{a.agent}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{a.city}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-white">{a.clients}</span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-green-400">
                    PKR {(a.mrr / 100_000).toFixed(2)}L
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-blue-900/50 text-blue-300 border border-blue-700/50 px-2 py-0.5 rounded font-bold">{a.rate}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-black text-amber-400">PKR {a.commission.toLocaleString()}</span>
                  </td>
                </tr>
              ))}
              {/* Total row */}
              <tr className="bg-gray-800/50">
                <td className="px-4 py-3 font-black text-white" colSpan={2}>TOTAL</td>
                <td className="px-4 py-3 font-black text-white">{agentCommissions.reduce((s, a) => s + a.clients, 0)}</td>
                <td className="px-4 py-3 font-black text-green-400">PKR {(totalAgentMRR / 100_000).toFixed(2)}L</td>
                <td className="px-4 py-3" />
                <td className="px-4 py-3 font-black text-amber-400">PKR {(totalCommission / 100_000).toFixed(2)}L</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Next Month Projection ───────────────────────────── */}
      <div className="bg-gradient-to-r from-green-950/60 to-emerald-950/40 border border-green-800/50 rounded-xl p-5">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="font-bold text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-green-400" /> Projected Next Month MRR
            </h2>
            <p className="text-xs text-gray-400 mt-1">Based on current pipeline, conversion rate, and churn</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black text-green-400">PKR {(projectedNextMonth / 100_000).toFixed(2)}L</p>
            <div className="flex items-center gap-1 justify-end mt-1 text-green-400 text-sm font-semibold">
              <ArrowUpRight size={14} /> +12% projected growth
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {[
            { label: 'Expected New Clients', value: '~42', color: 'text-blue-400' },
            { label: 'Projected Churn', value: '~27', color: 'text-red-400' },
            { label: 'Pipeline Value', value: 'PKR 4.2L', color: 'text-amber-400' },
          ].map((s) => (
            <div key={s.label} className="bg-black/20 rounded-lg p-3 text-center">
              <p className={`text-lg font-black ${s.color}`}>{s.value}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
