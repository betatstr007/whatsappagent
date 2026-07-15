'use client';

import { useState } from 'react';
import {
  Users,
  TrendingUp,
  DollarSign,
  Target,
  Trophy,
  Zap,
  Plus,
  Calendar,
  MessageCircle,
  ArrowUp,
  CheckCircle2,
  Clock,
  Lightbulb,
} from 'lucide-react';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const KPI_CARDS = [
  {
    label: 'Leads This Week',
    value: 12,
    target: 15,
    suffix: '',
    progress: 80,
    icon: Target,
    color: 'blue',
    delta: '+3 vs last week',
    deltaUp: true,
  },
  {
    label: 'Conversions This Month',
    value: 8,
    target: 12,
    suffix: '',
    progress: 67,
    icon: CheckCircle2,
    color: 'green',
    delta: '+2 vs last month',
    deltaUp: true,
  },
  {
    label: 'Active Clients (Portfolio)',
    value: 47,
    target: null,
    suffix: '',
    progress: null,
    icon: Users,
    color: 'purple',
    delta: '+5 this month',
    deltaUp: true,
  },
  {
    label: 'Commission This Month',
    value: '42,300',
    target: null,
    suffix: 'PKR',
    progress: null,
    icon: DollarSign,
    color: 'yellow',
    delta: '+PKR 7,200 vs last',
    deltaUp: true,
  },
];

const LEADERBOARD = [
  { rank: 1, name: 'Fatima Malik', city: 'Karachi', conversions: 18, commission: 89200, isMe: false },
  { rank: 2, name: 'Ali Hassan', city: 'Islamabad', conversions: 14, commission: 67400, isMe: false },
  { rank: 3, name: 'Usman Tariq', city: 'Lahore', conversions: 8, commission: 42300, isMe: true },
  { rank: 4, name: 'Sara Khan', city: 'Faisalabad', conversions: 7, commission: 36100, isMe: false },
  { rank: 5, name: 'Bilal Ahmed', city: 'Multan', conversions: 6, commission: 29800, isMe: false },
];

const RECENT_ACTIVITIES = [
  { icon: '✅', text: 'Converted ABC Restaurant to Starter Plan', time: '2 hours ago', color: 'text-green-400' },
  { icon: '📅', text: 'Demo scheduled with XYZ Clinic for tomorrow 3 PM', time: '5 hours ago', color: 'text-blue-400' },
  { icon: '🔥', text: 'New lead claimed: Hafeez Pharmacy, DHA Lahore', time: '1 day ago', color: 'text-orange-400' },
  { icon: '💬', text: 'Follow-up call completed with Fashion Boutique Gulberg', time: '1 day ago', color: 'text-purple-400' },
  { icon: '📋', text: 'Trial started for Royal Gym, Model Town', time: '2 days ago', color: 'text-cyan-400' },
  { icon: '💵', text: 'Residual commission received: PKR 2,340 from 4 clients', time: '3 days ago', color: 'text-yellow-400' },
];

const TIPS = [
  { emoji: '🍽️', category: 'Restaurants', tip: 'Best performing pitch this week: Menu Bot demo — show live QR-code ordering flow.' },
  { emoji: '🏥', category: 'Clinics', tip: 'Appointment reminder bot has 94% open rate — lead with this stat in your pitch.' },
  { emoji: '👗', category: 'Boutiques', tip: 'New Collection broadcast campaigns convert 3x better than manual posts.' },
];

// ─── Colour Helpers ───────────────────────────────────────────────────────────

const kpiColors: Record<string, string> = {
  blue: 'bg-blue-900/40 border-blue-700/50 text-blue-400',
  green: 'bg-green-900/40 border-green-700/50 text-green-400',
  purple: 'bg-purple-900/40 border-purple-700/50 text-purple-400',
  yellow: 'bg-yellow-900/40 border-yellow-700/50 text-yellow-400',
};

const progressColors: Record<string, string> = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  purple: 'bg-purple-500',
  yellow: 'bg-yellow-500',
};

const rankEmoji: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

// ─── Component ────────────────────────────────────────────────────────────────

export default function AgentHomePage() {
  const [tipIndex, setTipIndex] = useState(0);

  const conversionProgress = 67; // 8 of 12
  const projectedCommission = Math.round((42300 / 15) * 30); // rough monthly projection

  return (
    <div className="p-4 sm:p-6 space-y-6">

      {/* ── Motivational Banner ── */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-900 via-green-800 to-emerald-900 border border-green-700/60 rounded-2xl px-5 py-4 flex items-center justify-between">
        <div>
          <p className="text-green-300 text-xs font-semibold uppercase tracking-widest mb-1">Monthly Bonus Alert</p>
          <p className="text-white font-bold text-lg">You're PKR 15,000 away from the next bonus tier! 🚀</p>
          <p className="text-green-200/70 text-sm mt-0.5">Convert 4 more clients this month to unlock PKR 25,000 bonus</p>
        </div>
        <div className="hidden sm:flex w-16 h-16 bg-green-600/40 rounded-full items-center justify-center text-3xl shrink-0">
          🏆
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-green-500/10 rounded-full" />
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {KPI_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={`rounded-xl border p-4 ${kpiColors[card.color]}`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{card.label}</p>
                  <p className="text-2xl font-black text-white mt-1">
                    {card.suffix === 'PKR' && <span className="text-sm font-semibold text-gray-400 mr-1">PKR</span>}
                    {card.value}
                  </p>
                  {card.target && (
                    <p className="text-xs text-gray-500 mt-0.5">Target: {card.target}</p>
                  )}
                </div>
                <div className={`p-2 rounded-lg ${kpiColors[card.color]} border`}>
                  <Icon size={18} />
                </div>
              </div>

              {card.progress !== null && (
                <div className="mb-2">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Progress</span>
                    <span className="font-semibold">{card.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${progressColors[card.color]}`}
                      style={{ width: `${card.progress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center gap-1 text-xs">
                {card.deltaUp ? (
                  <ArrowUp size={12} className="text-green-400" />
                ) : null}
                <span className={card.deltaUp ? 'text-green-400' : 'text-red-400'}>{card.delta}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Monthly Target Progress ── */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-white text-base">Monthly Conversion Target</h2>
            <p className="text-gray-400 text-sm">8 of 12 conversions completed</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-white">{conversionProgress}%</p>
            <p className="text-xs text-gray-500">to target</p>
          </div>
        </div>

        <div className="h-4 bg-gray-800 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-r from-green-600 to-green-400 rounded-full transition-all"
            style={{ width: `${conversionProgress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>0</span>
          <span className="text-green-400 font-semibold">■ 8 done</span>
          <span className="text-gray-600">● 4 remaining</span>
          <span>12</span>
        </div>

        {/* Projection */}
        <div className="mt-4 flex items-center gap-3 bg-gray-800/60 rounded-xl px-4 py-3">
          <TrendingUp size={18} className="text-cyan-400 shrink-0" />
          <div>
            <p className="text-xs text-gray-400">At current pace, projected monthly commission:</p>
            <p className="text-white font-bold text-lg">
              PKR {projectedCommission.toLocaleString()}
              <span className="text-xs font-normal text-gray-500 ml-2">/ month</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Two-column: Leaderboard + Activity ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Team Leaderboard */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={18} className="text-yellow-400" />
            <h2 className="font-bold text-white">Team Leaderboard</h2>
            <span className="text-xs text-gray-500 ml-auto">July 2026</span>
          </div>

          <div className="space-y-2">
            {LEADERBOARD.map((agent) => (
              <div
                key={agent.rank}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                  agent.isMe
                    ? 'bg-green-900/40 border border-green-700/60 ring-1 ring-green-600/30'
                    : 'bg-gray-800/50 border border-transparent hover:border-gray-700'
                }`}
              >
                <span className="text-lg w-8 text-center">
                  {rankEmoji[agent.rank] ?? `#${agent.rank}`}
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-sm truncate ${agent.isMe ? 'text-green-300' : 'text-white'}`}>
                    {agent.name}
                    {agent.isMe && <span className="ml-2 text-xs bg-green-700 text-green-100 px-1.5 py-0.5 rounded-full">You</span>}
                  </p>
                  <p className="text-xs text-gray-500">📍 {agent.city}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-white">{agent.conversions} <span className="text-gray-500 font-normal">conv</span></p>
                  <p className="text-xs text-gray-400">PKR {agent.commission.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={18} className="text-blue-400" />
            <h2 className="font-bold text-white">Recent Activity</h2>
          </div>

          <div className="space-y-3">
            {RECENT_ACTIVITIES.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-sm shrink-0">
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${activity.color}`}>{activity.text}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
        <h2 className="font-bold text-white mb-4">⚡ Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-green-900/30">
            <Plus size={16} />
            Add Lead
          </button>
          <button className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm">
            <Calendar size={16} />
            Schedule Demo
          </button>
          <button className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm">
            <MessageCircle size={16} />
            Message Support
          </button>
          <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm border border-gray-700">
            <Zap size={16} className="text-yellow-400" />
            Start Onboarding
          </button>
        </div>
      </div>

      {/* ── Tips Card ── */}
      <div className="bg-gray-900 border border-amber-700/40 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb size={18} className="text-amber-400" />
          <h2 className="font-bold text-white">Sales Tip of the Day</h2>
          <div className="ml-auto flex gap-1">
            {TIPS.map((_, i) => (
              <button
                key={i}
                onClick={() => setTipIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === tipIndex ? 'bg-amber-400' : 'bg-gray-700'}`}
              />
            ))}
          </div>
        </div>

        <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl px-4 py-3">
          <div className="flex items-start gap-3">
            <span className="text-2xl">{TIPS[tipIndex].emoji}</span>
            <div>
              <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">{TIPS[tipIndex].category}</p>
              <p className="text-white text-sm leading-relaxed">{TIPS[tipIndex].tip}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
