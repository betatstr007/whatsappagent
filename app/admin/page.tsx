'use client';

import { useState } from 'react';
import {
  TrendingUp,
  Users,
  DollarSign,
  AlertTriangle,
  Activity,
  UserCheck,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Star,
  Zap,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

// ── helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) =>
  n >= 10_000_000
    ? `PKR ${(n / 10_000_000).toFixed(1)} Cr`
    : n >= 100_000
    ? `PKR ${(n / 100_000).toFixed(1)}L`
    : `PKR ${n.toLocaleString('en-PK')}`;

// ── static data ───────────────────────────────────────────────────────────────
const statCards = [
  {
    label: 'Monthly Recurring Revenue',
    value: 'PKR 75,00,000',
    sub: '+23% MoM',
    trend: 'up',
    icon: DollarSign,
    color: 'from-green-500 to-emerald-600',
  },
  {
    label: 'Annual Run Rate',
    value: 'PKR 9 Crore',
    sub: 'PKR 9,00,00,000',
    trend: 'up',
    icon: TrendingUp,
    color: 'from-blue-500 to-blue-600',
  },
  {
    label: 'Total Active Clients',
    value: '847',
    sub: '+34 this month',
    trend: 'up',
    icon: Users,
    color: 'from-purple-500 to-violet-600',
  },
  {
    label: 'Trial Clients',
    value: '124',
    sub: '72% conversion rate',
    trend: 'up',
    icon: UserCheck,
    color: 'from-amber-500 to-orange-500',
  },
  {
    label: 'Active Agents',
    value: '32',
    sub: '8 Punjab cities',
    trend: 'up',
    icon: Activity,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    label: 'Churn Rate',
    value: '3.2%',
    sub: '-0.4% vs last month',
    trend: 'down',
    icon: ArrowDownRight,
    color: 'from-red-500 to-rose-600',
  },
];

const revenueByPlan = [
  { name: 'Starter', value: 15_00_000, color: '#6366f1' },
  { name: 'Basic', value: 41_25_000, color: '#10b981' },
  { name: 'Premium', value: 18_75_000, color: '#f59e0b' },
];

const mrrTrend = [
  { month: 'Aug', mrr: 2_200_000 },
  { month: 'Sep', mrr: 2_900_000 },
  { month: 'Oct', mrr: 3_600_000 },
  { month: 'Nov', mrr: 4_100_000 },
  { month: 'Dec', mrr: 4_800_000 },
  { month: 'Jan', mrr: 5_300_000 },
  { month: 'Feb', mrr: 5_900_000 },
  { month: 'Mar', mrr: 6_200_000 },
  { month: 'Apr', mrr: 6_600_000 },
  { month: 'May', mrr: 7_000_000 },
  { month: 'Jun', mrr: 6_500_000 },
  { month: 'Jul', mrr: 7_500_000 },
];

const recentSignups = [
  { biz: 'Zara Fashion Boutique', city: 'Lahore', plan: 'Premium', time: '4m ago', cat: '👗' },
  { biz: 'Al-Shifa Pharmacy', city: 'Faisalabad', plan: 'Basic', time: '12m ago', cat: '💊' },
  { biz: 'Gourmet Bakers', city: 'Rawalpindi', plan: 'Basic', time: '23m ago', cat: '🥐' },
  { biz: 'Prime Motors', city: 'Gujranwala', plan: 'Starter', time: '38m ago', cat: '🚗' },
  { biz: 'TechHub Solutions', city: 'Lahore', plan: 'Premium', time: '51m ago', cat: '💻' },
  { biz: 'Saeed Traders', city: 'Sialkot', plan: 'Starter', time: '1h ago', cat: '📦' },
  { biz: 'Royal Wedding Hall', city: 'Multan', plan: 'Basic', time: '1.3h ago', cat: '🎊' },
  { biz: 'Nisa Beauty Salon', city: 'Lahore', plan: 'Basic', time: '1.8h ago', cat: '💄' },
  { biz: 'Pak Steel Works', city: 'Gujranwala', plan: 'Basic', time: '2h ago', cat: '⚙️' },
  { biz: 'Modern Agri Store', city: 'Multan', plan: 'Starter', time: '2.4h ago', cat: '🌾' },
];

const agentLeaderboard = [
  { name: 'Ali Khan', city: 'Lahore', conversions: 34, mrr: 1_200_000, rating: 4.9 },
  { name: 'Usman Tariq', city: 'Faisalabad', conversions: 28, mrr: 980_000, rating: 4.7 },
  { name: 'Sara Malik', city: 'Rawalpindi', conversions: 24, mrr: 840_000, rating: 4.8 },
  { name: 'Bilal Ahmed', city: 'Gujranwala', conversions: 21, mrr: 720_000, rating: 4.6 },
  { name: 'Fatima Noor', city: 'Sialkot', conversions: 18, mrr: 630_000, rating: 4.5 },
];

const systemAlerts = [
  { type: 'error', msg: 'Al-Noor Pharmacy — payment failed (PKR 8,500)', time: '10m ago' },
  { type: 'warning', msg: '3 trial clients expiring today — Lahore, Multan, Sargodha', time: '25m ago' },
  { type: 'warning', msg: '7 clients with <30 msgs/week — churn risk', time: '1h ago' },
  { type: 'info', msg: 'Agent Usman Tariq hit monthly quota (28 conversions)', time: '2h ago' },
  { type: 'error', msg: 'M/S Khan Traders — payment failed (PKR 5,000)', time: '3h ago' },
  { type: 'warning', msg: 'New trial: Salman Furniture — needs onboarding', time: '4h ago' },
];

// Punjab city coordinates (simplified SVG viewBox 0 0 400 400)
const punjabCities = [
  { name: 'Lahore', x: 330, y: 200, active: true, clients: 312 },
  { name: 'Faisalabad', x: 210, y: 210, active: true, clients: 198 },
  { name: 'Rawalpindi', x: 235, y: 120, active: true, clients: 134 },
  { name: 'Gujranwala', x: 295, y: 170, active: true, clients: 87 },
  { name: 'Multan', x: 165, y: 310, active: true, clients: 76 },
  { name: 'Sialkot', x: 345, y: 150, active: true, clients: 54 },
  { name: 'Sargodha', x: 195, y: 170, active: false, clients: 0 },
  { name: 'Bahawalpur', x: 185, y: 360, active: false, clients: 0 },
  { name: 'Gujrat', x: 310, y: 145, active: false, clients: 0 },
  { name: 'Sheikhupura', x: 300, y: 185, active: false, clients: 0 },
  { name: 'Rahim Yar Khan', x: 200, y: 395, active: false, clients: 0 },
  { name: 'Jhang', x: 195, y: 235, active: false, clients: 0 },
  { name: 'Okara', x: 255, y: 270, active: false, clients: 0 },
];

const planBadge: Record<string, string> = {
  Starter: 'bg-indigo-900/60 text-indigo-300 border border-indigo-700/50',
  Basic: 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/50',
  Premium: 'bg-amber-900/60 text-amber-300 border border-amber-700/50',
};

const alertColor: Record<string, string> = {
  error: 'border-red-500/50 bg-red-950/30',
  warning: 'border-amber-500/50 bg-amber-950/30',
  info: 'border-blue-500/50 bg-blue-950/30',
};
const alertIcon: Record<string, string> = {
  error: 'bg-red-500',
  warning: 'bg-amber-500',
  info: 'bg-blue-500',
};

export default function AdminOverviewPage() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  return (
    <div className="p-6 space-y-6 min-h-full">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Command Center</h1>
          <p className="text-gray-400 text-sm mt-0.5">
            Real-time overview of ViralSpike Pakistan operations
          </p>
        </div>
        <div className="flex items-center gap-2 text-green-400 bg-green-950/40 border border-green-800/50 px-3 py-1.5 rounded-lg">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-xs font-semibold">LIVE</span>
        </div>
      </div>

      {/* ── Stat Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-all group"
            >
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-3`}>
                <Icon size={16} className="text-white" />
              </div>
              <p className="text-lg font-black text-white leading-none">{card.value}</p>
              <p className="text-[11px] text-gray-500 mt-1 leading-tight">{card.label}</p>
              <div
                className={`flex items-center gap-1 mt-2 text-[11px] font-semibold ${
                  card.trend === 'up' && card.label !== 'Churn Rate'
                    ? 'text-green-400'
                    : card.label === 'Churn Rate'
                    ? 'text-green-400'
                    : 'text-red-400'
                }`}
              >
                {card.trend === 'up' && card.label !== 'Churn Rate' ? (
                  <ArrowUpRight size={12} />
                ) : (
                  <ArrowDownRight size={12} />
                )}
                {card.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Row: MRR Chart + Punjab Map ──────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* MRR Trend */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white">MRR Growth Trend</h2>
            <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">Last 12 months</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={mrrTrend} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: '#6b7280', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${(v / 100_000).toFixed(0)}L`}
              />
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
                labelStyle={{ color: '#e5e7eb', fontWeight: 700 }}
                formatter={(v: any) => [`PKR ${(Number(v) / 100_000).toFixed(1)}L`, 'MRR']}
              />
              <Area
                type="monotone"
                dataKey="mrr"
                stroke="#10b981"
                strokeWidth={2.5}
                fill="url(#mrrGrad)"
                dot={{ fill: '#10b981', r: 3 }}
                activeDot={{ r: 5, fill: '#34d399' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Punjab Coverage Map */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white">Punjab Coverage Map</h2>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 text-green-400">
                <span className="w-2 h-2 bg-green-400 rounded-full" /> Active
              </span>
              <span className="flex items-center gap-1 text-gray-500">
                <span className="w-2 h-2 bg-gray-600 rounded-full" /> Pending
              </span>
            </div>
          </div>
          <div className="relative">
            <svg viewBox="0 0 420 430" className="w-full h-[220px]">
              {/* Punjab outline — simplified polygon */}
              <polygon
                points="120,60 260,30 390,80 410,180 380,270 340,350 280,420 180,420 100,380 60,290 40,180 80,100"
                fill="#1a2332"
                stroke="#2d4a6e"
                strokeWidth="2"
              />
              {/* City dots */}
              {punjabCities.map((city) => (
                <g key={city.name} onMouseEnter={() => setHoveredCity(city.name)} onMouseLeave={() => setHoveredCity(null)}>
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={city.active ? (hoveredCity === city.name ? 12 : 9) : 5}
                    fill={city.active ? '#10b981' : '#374151'}
                    opacity={city.active ? (hoveredCity === city.name ? 1 : 0.8) : 0.5}
                    className="cursor-pointer transition-all duration-150"
                  />
                  {city.active && (
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={14}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="1.5"
                      opacity={0.3}
                    />
                  )}
                  <text
                    x={city.x}
                    y={city.y + (city.active ? 22 : 14)}
                    textAnchor="middle"
                    fontSize={city.active ? 9 : 7}
                    fill={city.active ? '#d1fae5' : '#6b7280'}
                    fontWeight={city.active ? 700 : 400}
                  >
                    {city.name}
                  </text>
                  {city.active && hoveredCity === city.name && (
                    <text
                      x={city.x}
                      y={city.y - 16}
                      textAnchor="middle"
                      fontSize={8}
                      fill="#fbbf24"
                      fontWeight={700}
                    >
                      {city.clients} clients
                    </text>
                  )}
                </g>
              ))}
            </svg>
            {/* City legend */}
            <div className="mt-2 flex flex-wrap gap-2">
              {punjabCities.filter((c) => c.active).map((c) => (
                <span key={c.name} className="text-[10px] bg-green-950/50 border border-green-800/50 text-green-400 px-2 py-0.5 rounded-full">
                  {c.name} · {c.clients}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Row: Signup Feed + Revenue Pie + Agent Leaderboard ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Real-time signup feed */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white">Recent Signups</h2>
            <span className="flex items-center gap-1 text-[10px] text-green-400 font-semibold">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> LIVE
            </span>
          </div>
          <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
            {recentSignups.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 py-2 border-b border-gray-800/60 last:border-0"
              >
                <span className="text-xl">{s.cat}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{s.biz}</p>
                  <p className="text-[10px] text-gray-500 flex items-center gap-1">
                    <MapPin size={9} /> {s.city}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${planBadge[s.plan]}`}>
                    {s.plan}
                  </span>
                  <p className="text-[9px] text-gray-500 mt-1 flex items-center gap-0.5 justify-end">
                    <Clock size={8} /> {s.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by plan pie */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="font-bold text-white mb-4">Revenue by Plan</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={revenueByPlan}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {revenueByPlan.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
                formatter={(v: any) => [`PKR ${(Number(v) / 100_000).toFixed(2)}L`, '']}
              />
              <Legend
                formatter={(value) => <span className="text-xs text-gray-300">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {revenueByPlan.map((p) => (
              <div key={p.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                  <span className="text-gray-400">{p.name}</span>
                </div>
                <span className="font-semibold text-white">PKR {(p.value / 100_000).toFixed(2)}L</span>
              </div>
            ))}
          </div>
        </div>

        {/* Agent Leaderboard */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white">Agent Leaderboard</h2>
            <span className="text-[10px] text-gray-500">This month</span>
          </div>
          <div className="space-y-3">
            {agentLeaderboard.map((agent, i) => (
              <div key={agent.name} className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${
                    i === 0
                      ? 'bg-amber-400 text-black'
                      : i === 1
                      ? 'bg-gray-400 text-black'
                      : i === 2
                      ? 'bg-orange-700 text-white'
                      : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white">{agent.name}</p>
                  <p className="text-[10px] text-gray-500">{agent.city}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-green-400">{agent.conversions} conv.</p>
                  <div className="flex items-center gap-0.5 justify-end mt-0.5">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star
                        key={si}
                        size={9}
                        className={si < Math.floor(agent.rating) ? 'text-amber-400' : 'text-gray-700'}
                        fill={si < Math.floor(agent.rating) ? '#fbbf24' : 'none'}
                      />
                    ))}
                  </div>
                </div>
                {/* Progress bar */}
                <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden flex-shrink-0">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                    style={{ width: `${(agent.conversions / 34) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full text-center text-xs text-amber-400 hover:text-amber-300 flex items-center justify-center gap-1">
            View all agents <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* ── System Alerts ──────────────────────────────────────── */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-400" />
            <h2 className="font-bold text-white">System Alerts</h2>
          </div>
          <span className="text-[10px] bg-red-950/60 border border-red-800/50 text-red-400 px-2 py-0.5 rounded-full font-semibold">
            {systemAlerts.filter((a) => a.type === 'error').length} Critical
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {systemAlerts.map((alert, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 p-3 rounded-lg border ${alertColor[alert.type]}`}
            >
              <span className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${alertIcon[alert.type]}`} />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-200 leading-snug">{alert.msg}</p>
                <p className="text-[10px] text-gray-500 mt-1 flex items-center gap-1">
                  <Clock size={9} /> {alert.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
