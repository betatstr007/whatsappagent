import { TrendingUp, Users, MousePointerClick, DollarSign, Copy } from 'lucide-react';

export default function AffiliateDashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-1">Welcome back, Creator! Here's how your links are performing.</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 p-1 rounded-xl flex items-center gap-2">
          <span className="px-4 py-2 text-sm text-gray-400 bg-gray-950 rounded-lg font-mono border border-gray-800">
            viralspike.com/ref/creator123
          </span>
          <button className="p-2 bg-green-500 text-gray-950 rounded-lg hover:bg-green-400 transition flex items-center gap-2 font-medium">
            <Copy size={18} />
            <span>Copy</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Clicks', value: '1,248', trend: '+12%', icon: MousePointerClick, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Signups', value: '342', trend: '+5.4%', icon: Users, color: 'text-purple-400', bg: 'bg-purple-500/10' },
          { label: 'Conversions', value: '89', trend: '+18%', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10' },
          { label: 'PKR Commissions', value: 'Rs 124,500', trend: '+24%', icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                <h3 className="text-3xl font-bold text-white mt-2">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon size={24} className={stat.color} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-400 font-medium">{stat.trend}</span>
              <span className="text-gray-500 ml-2">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section (Placeholder for glassmorphism layout) */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm h-96 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Performance Overview</h2>
          <select className="bg-gray-950 border border-gray-800 text-gray-300 rounded-lg px-4 py-2 outline-none">
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
        </div>
        <div className="flex-1 flex items-end gap-2">
          {/* Mock bars for the chart */}
          {Array.from({ length: 30 }).map((_, i) => (
            <div 
              key={i} 
              className="flex-1 bg-gradient-to-t from-green-500/20 to-green-400/50 rounded-t-sm hover:from-green-500/40 hover:to-green-400 transition-all duration-300 relative group"
              style={{ height: `${Math.random() * 80 + 20}%` }}
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                +{Math.floor(Math.random() * 1000)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
