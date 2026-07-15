'use client';

import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Eye,
  MessageCircle,
  PauseCircle,
  Ban,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  MapPin,
  Calendar,
  Activity,
  DollarSign,
  Users,
  TrendingUp,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

// ── Types ─────────────────────────────────────────────────────────────────────
interface Client {
  id: number;
  biz: string;
  cat: string;
  catIcon: string;
  city: string;
  plan: 'Starter' | 'Basic' | 'Premium';
  mrr: number;
  agent: string;
  joined: string;
  lastActive: string;
  status: 'Active' | 'Trial' | 'Suspended' | 'Churned';
  contacts: number;
  campaigns: number;
  sessions: number;
  msgs30d: number[];
}

// ── Mock data ─────────────────────────────────────────────────────────────────
const mockClients: Client[] = [
  { id: 1, biz: 'Zara Fashion Boutique', cat: 'Retail', catIcon: '👗', city: 'Lahore', plan: 'Premium', mrr: 20000, agent: 'Ali Khan', joined: '2025-03-12', lastActive: '2h ago', status: 'Active', contacts: 4200, campaigns: 14, sessions: 1820, msgs30d: [120,140,180,160,200,190,230,210,250,260,240,280,300,290,310,320,305,315,330,345,360,350,370,380,390,400,410,420,440,450] },
  { id: 2, biz: 'Al-Shifa Pharmacy', cat: 'Healthcare', catIcon: '💊', city: 'Faisalabad', plan: 'Basic', mrr: 10000, agent: 'Usman Tariq', joined: '2025-05-01', lastActive: '30m ago', status: 'Active', contacts: 2100, campaigns: 8, sessions: 940, msgs30d: [80,90,100,95,110,120,115,130,125,140,135,150,145,160,155,165,160,170,165,175,180,185,190,195,200,205,210,215,220,225] },
  { id: 3, biz: 'Gourmet Bakers', cat: 'Food & Bev', catIcon: '🥐', city: 'Rawalpindi', plan: 'Basic', mrr: 10000, agent: 'Sara Malik', joined: '2025-04-20', lastActive: '1h ago', status: 'Active', contacts: 1800, campaigns: 6, sessions: 720, msgs30d: [60,70,65,80,75,90,85,95,100,105,110,115,120,115,125,130,125,135,140,145,150,145,155,160,165,170,165,175,180,185] },
  { id: 4, biz: 'Prime Motors', cat: 'Automotive', catIcon: '🚗', city: 'Gujranwala', plan: 'Starter', mrr: 5000, agent: 'Bilal Ahmed', joined: '2025-06-10', lastActive: '3h ago', status: 'Active', contacts: 890, campaigns: 3, sessions: 310, msgs30d: [30,35,40,38,45,43,50,48,55,52,58,56,62,60,65,63,68,66,70,72,75,73,78,76,80,82,85,83,88,90] },
  { id: 5, biz: 'TechHub Solutions', cat: 'IT Services', catIcon: '💻', city: 'Lahore', plan: 'Premium', mrr: 20000, agent: 'Ali Khan', joined: '2025-02-28', lastActive: '45m ago', status: 'Active', contacts: 5100, campaigns: 18, sessions: 2400, msgs30d: [200,220,240,260,280,300,290,310,330,350,340,360,380,370,390,410,400,420,440,430,450,470,460,480,500,490,510,530,520,540] },
  { id: 6, biz: 'Saeed Traders', cat: 'Wholesale', catIcon: '📦', city: 'Sialkot', plan: 'Starter', mrr: 5000, agent: 'Fatima Noor', joined: '2025-07-01', lastActive: '5h ago', status: 'Trial', contacts: 340, campaigns: 1, sessions: 120, msgs30d: [10,15,18,20,22,25,28,30,32,35,38,40,42,45,48,50,48,52,55,58,60,58,62,65,68,70,68,72,75,78] },
  { id: 7, biz: 'Royal Wedding Hall', cat: 'Events', catIcon: '🎊', city: 'Multan', plan: 'Basic', mrr: 10000, agent: 'Usman Tariq', joined: '2025-04-05', lastActive: '2d ago', status: 'Active', contacts: 2800, campaigns: 10, sessions: 1100, msgs30d: [100,110,120,115,125,130,125,135,140,145,150,145,155,160,155,165,170,165,175,180,175,185,190,185,195,200,195,205,210,205] },
  { id: 8, biz: 'Nisa Beauty Salon', cat: 'Beauty', catIcon: '💄', city: 'Lahore', plan: 'Basic', mrr: 10000, agent: 'Ali Khan', joined: '2025-05-15', lastActive: '3h ago', status: 'Active', contacts: 1600, campaigns: 7, sessions: 680, msgs30d: [70,75,80,78,85,82,90,88,95,92,98,96,102,100,105,103,108,106,112,110,115,113,118,116,120,118,122,120,125,123] },
  { id: 9, biz: 'Pak Steel Works', cat: 'Manufacturing', catIcon: '⚙️', city: 'Gujranwala', plan: 'Basic', mrr: 10000, agent: 'Bilal Ahmed', joined: '2025-03-30', lastActive: '1d ago', status: 'Active', contacts: 920, campaigns: 4, sessions: 380, msgs30d: [40,45,48,52,55,58,60,62,65,68,70,72,75,78,80,82,85,88,90,92,95,98,100,102,105,108,110,112,115,118] },
  { id: 10, biz: 'Modern Agri Store', cat: 'Agriculture', catIcon: '🌾', city: 'Multan', plan: 'Starter', mrr: 5000, agent: 'Usman Tariq', joined: '2025-06-22', lastActive: '6h ago', status: 'Trial', contacts: 280, campaigns: 1, sessions: 90, msgs30d: [8,10,12,15,18,20,22,25,28,30,28,32,35,38,40,38,42,45,48,50,48,52,55,58,60,58,62,65,68,70] },
  { id: 11, biz: 'Al-Noor Pharmacy', cat: 'Healthcare', catIcon: '💊', city: 'Lahore', plan: 'Basic', mrr: 0, agent: 'Ali Khan', joined: '2025-01-15', lastActive: '5d ago', status: 'Suspended', contacts: 3100, campaigns: 9, sessions: 1300, msgs30d: [120,115,110,105,100,95,90,85,80,75,70,65,60,55,50,45,40,35,30,25,20,15,10,5,0,0,0,0,0,0] },
  { id: 12, biz: 'Khan Furniture', cat: 'Furniture', catIcon: '🪑', city: 'Sargodha', plan: 'Starter', mrr: 5000, agent: 'Hassan Raza', joined: '2025-06-01', lastActive: '4h ago', status: 'Trial', contacts: 420, campaigns: 2, sessions: 160, msgs30d: [20,22,25,28,30,32,35,38,40,42,45,48,50,52,55,58,60,58,62,65,68,70,68,72,75,78,80,78,82,85] },
  { id: 13, biz: 'City Electronics', cat: 'Electronics', catIcon: '📱', city: 'Faisalabad', plan: 'Premium', mrr: 20000, agent: 'Usman Tariq', joined: '2025-02-10', lastActive: '1h ago', status: 'Active', contacts: 6200, campaigns: 21, sessions: 2900, msgs30d: [250,270,290,310,330,350,340,360,380,400,390,410,430,420,440,460,450,470,490,480,500,520,510,530,550,540,560,580,570,590] },
  { id: 14, biz: 'Sunrise Restaurant', cat: 'Food & Bev', catIcon: '🍛', city: 'Rawalpindi', plan: 'Basic', mrr: 10000, agent: 'Sara Malik', joined: '2025-04-18', lastActive: '2h ago', status: 'Active', contacts: 2400, campaigns: 9, sessions: 980, msgs30d: [90,95,100,105,110,115,120,115,125,130,125,135,140,135,145,150,145,155,160,155,165,170,165,175,180,175,185,190,185,195] },
  { id: 15, biz: 'Green Valley Farm', cat: 'Agriculture', catIcon: '🌱', city: 'Multan', plan: 'Starter', mrr: 5000, agent: 'Usman Tariq', joined: '2025-05-28', lastActive: '8h ago', status: 'Active', contacts: 560, campaigns: 2, sessions: 210, msgs30d: [25,28,30,32,35,38,40,42,45,48,50,52,55,58,60,62,65,68,70,72,75,78,80,82,85,88,90,92,95,98] },
  { id: 16, biz: 'Diamond Jewellers', cat: 'Jewellery', catIcon: '💎', city: 'Lahore', plan: 'Premium', mrr: 20000, agent: 'Ali Khan', joined: '2025-01-20', lastActive: '3h ago', status: 'Active', contacts: 4800, campaigns: 16, sessions: 2100, msgs30d: [180,190,200,210,220,230,240,250,260,270,280,290,300,290,310,320,310,330,340,330,350,360,350,370,380,370,390,400,390,410] },
  { id: 17, biz: 'Bismillah Textiles', cat: 'Textile', catIcon: '🧵', city: 'Sialkot', plan: 'Basic', mrr: 10000, agent: 'Fatima Noor', joined: '2025-03-05', lastActive: '5h ago', status: 'Active', contacts: 1900, campaigns: 7, sessions: 780, msgs30d: [75,80,85,90,95,100,95,105,110,105,115,120,115,125,130,125,135,140,135,145,150,145,155,160,155,165,170,165,175,180] },
  { id: 18, biz: 'FastLane Courier', cat: 'Logistics', catIcon: '🚚', city: 'Lahore', plan: 'Basic', mrr: 10000, agent: 'Ali Khan', joined: '2025-04-25', lastActive: '1h ago', status: 'Active', contacts: 3300, campaigns: 11, sessions: 1450, msgs30d: [130,140,150,145,160,155,165,170,165,175,180,175,185,190,185,195,200,195,205,210,205,215,220,215,225,230,225,235,240,235] },
  { id: 19, biz: 'Punjab Agro Supplies', cat: 'Agriculture', catIcon: '🚜', city: 'Bahawalpur', plan: 'Starter', mrr: 0, agent: 'Zaid Hussain', joined: '2025-02-14', lastActive: '12d ago', status: 'Churned', contacts: 720, campaigns: 3, sessions: 280, msgs30d: [50,45,40,35,30,25,20,15,10,8,6,5,4,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0] },
  { id: 20, biz: 'Royal Leather Crafts', cat: 'Leather', catIcon: '👜', city: 'Sialkot', plan: 'Premium', mrr: 20000, agent: 'Fatima Noor', joined: '2025-01-05', lastActive: '2h ago', status: 'Active', contacts: 5400, campaigns: 19, sessions: 2600, msgs30d: [220,240,260,280,300,320,310,330,350,370,360,380,400,390,410,430,420,440,460,450,470,490,480,500,520,510,530,550,540,560] },
];

const planBadge: Record<string, string> = {
  Starter: 'bg-indigo-900/60 text-indigo-300 border border-indigo-700/50',
  Basic: 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/50',
  Premium: 'bg-amber-900/60 text-amber-300 border border-amber-700/50',
};
const statusBadge: Record<string, string> = {
  Active: 'bg-green-900/60 text-green-300 border border-green-700/50',
  Trial: 'bg-blue-900/60 text-blue-300 border border-blue-700/50',
  Suspended: 'bg-red-900/60 text-red-300 border border-red-700/50',
  Churned: 'bg-gray-800 text-gray-500 border border-gray-700',
};

const punjabCities = ['All Cities', 'Lahore', 'Faisalabad', 'Rawalpindi', 'Gujranwala', 'Multan', 'Sialkot', 'Sargodha', 'Bahawalpur', 'Gujrat'];
const plans = ['All Plans', 'Starter', 'Basic', 'Premium'];
const statuses = ['All Status', 'Active', 'Trial', 'Suspended', 'Churned'];
const agents = ['All Agents', 'Ali Khan', 'Usman Tariq', 'Sara Malik', 'Bilal Ahmed', 'Fatima Noor', 'Hassan Raza', 'Zaid Hussain'];

const PAGE_SIZE = 10;

export default function AdminClientsPage() {
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('All Cities');
  const [planFilter, setPlanFilter] = useState('All Plans');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [agentFilter, setAgentFilter] = useState('All Agents');
  const [page, setPage] = useState(1);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // ── Summary stats ──
  const total = mockClients.length;
  const active = mockClients.filter((c) => c.status === 'Active').length;
  const trial = mockClients.filter((c) => c.status === 'Trial').length;
  const suspended = mockClients.filter((c) => c.status === 'Suspended').length;
  const churned = mockClients.filter((c) => c.status === 'Churned').length;

  // ── Filters ──
  const filtered = mockClients.filter((c) => {
    const q = search.toLowerCase();
    if (q && !c.biz.toLowerCase().includes(q) && !c.city.toLowerCase().includes(q)) return false;
    if (cityFilter !== 'All Cities' && c.city !== cityFilter) return false;
    if (planFilter !== 'All Plans' && c.plan !== planFilter) return false;
    if (statusFilter !== 'All Status' && c.status !== statusFilter) return false;
    if (agentFilter !== 'All Agents' && c.agent !== agentFilter) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ── CSV export ──
  const exportCSV = () => {
    const header = 'ID,Business,Category,City,Plan,MRR,Agent,Joined,Status\n';
    const rows = filtered.map((c) => `${c.id},"${c.biz}",${c.cat},${c.city},${c.plan},${c.mrr},${c.agent},${c.joined},${c.status}`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'viralspike-clients.csv';
    a.click();
  };

  // ── Sparkline data ──
  const sparkData = (nums: number[]) => nums.map((v, i) => ({ d: i, v }));

  return (
    <div className="p-6 space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Client Management</h1>
          <p className="text-gray-400 text-sm mt-0.5">All ViralSpike clients across Punjab</p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
        >
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: 'Total', value: total, color: 'text-white' },
          { label: 'Active', value: active, color: 'text-green-400' },
          { label: 'Trial', value: trial, color: 'text-blue-400' },
          { label: 'Suspended', value: suspended, color: 'text-red-400' },
          { label: 'Churned', value: churned, color: 'text-gray-500' },
        ].map((s) => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[200px] bg-gray-800 border border-gray-700 rounded-lg px-3 py-2">
            <Search size={15} className="text-gray-400 flex-shrink-0" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search business or city…"
              className="bg-transparent text-sm text-white placeholder-gray-500 outline-none flex-1"
            />
          </div>
          {[
            { value: cityFilter, setter: setCityFilter, options: punjabCities },
            { value: planFilter, setter: setPlanFilter, options: plans },
            { value: statusFilter, setter: setStatusFilter, options: statuses },
            { value: agentFilter, setter: setAgentFilter, options: agents },
          ].map((f, i) => (
            <select
              key={i}
              value={f.value}
              onChange={(e) => { f.setter(e.target.value); setPage(1); }}
              className="bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-lg px-3 py-2 outline-none cursor-pointer hover:border-gray-600 transition-colors"
            >
              {f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ))}
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <Filter size={14} /> {filtered.length} results
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 bg-gray-800/50">
                {['Business', 'City', 'Plan', 'MRR', 'Agent', 'Joined', 'Last Active', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.map((client) => (
                <tr
                  key={client.id}
                  className="border-b border-gray-800/60 hover:bg-gray-800/40 cursor-pointer transition-colors group"
                  onClick={() => setSelectedClient(client)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{client.catIcon}</span>
                      <div>
                        <p className="font-semibold text-white text-sm">{client.biz}</p>
                        <p className="text-[10px] text-gray-500">{client.cat}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-gray-300 text-xs whitespace-nowrap">
                      <MapPin size={10} className="text-gray-500" /> {client.city}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${planBadge[client.plan]}`}>
                      {client.plan}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-green-400 whitespace-nowrap">
                      {client.mrr > 0 ? `PKR ${client.mrr.toLocaleString()}` : '—'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-300 text-xs whitespace-nowrap">{client.agent}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">{client.joined}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">{client.lastActive}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${statusBadge[client.status]}`}>
                      {client.status}
                    </span>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setSelectedClient(client)} className="p-1.5 rounded hover:bg-blue-900/50 text-blue-400 transition-colors" title="View">
                        <Eye size={13} />
                      </button>
                      <button className="p-1.5 rounded hover:bg-green-900/50 text-green-400 transition-colors" title="Message">
                        <MessageCircle size={13} />
                      </button>
                      <button className="p-1.5 rounded hover:bg-amber-900/50 text-amber-400 transition-colors" title="Pause">
                        <PauseCircle size={13} />
                      </button>
                      <button className="p-1.5 rounded hover:bg-red-900/50 text-red-400 transition-colors" title="Suspend">
                        <Ban size={13} />
                      </button>
                      <button className="p-1.5 rounded hover:bg-red-900/70 text-red-600 transition-colors" title="Delete">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-800">
          <p className="text-xs text-gray-500">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} clients
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded hover:bg-gray-800 disabled:opacity-30 text-gray-400 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded text-xs font-semibold transition-colors ${
                  p === page ? 'bg-amber-500 text-black' : 'text-gray-400 hover:bg-gray-800'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded hover:bg-gray-800 disabled:opacity-30 text-gray-400 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Client Detail Modal ─────────────────────────────────── */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedClient.catIcon}</span>
                <div>
                  <h2 className="text-lg font-black text-white">{selectedClient.biz}</h2>
                  <p className="text-sm text-gray-400 flex items-center gap-1">
                    <MapPin size={12} /> {selectedClient.city} · {selectedClient.cat}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold border ${statusBadge[selectedClient.status]}`}>
                  {selectedClient.status}
                </span>
                <button onClick={() => setSelectedClient(null)} className="text-gray-400 hover:text-white p-1 rounded hover:bg-gray-800 transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: DollarSign, label: 'Monthly MRR', value: selectedClient.mrr > 0 ? `PKR ${selectedClient.mrr.toLocaleString()}` : 'N/A', color: 'text-green-400' },
                  { icon: Users, label: 'Contacts', value: selectedClient.contacts.toLocaleString(), color: 'text-blue-400' },
                  { icon: Activity, label: 'Campaigns', value: selectedClient.campaigns, color: 'text-purple-400' },
                  { icon: TrendingUp, label: 'Bot Sessions', value: selectedClient.sessions.toLocaleString(), color: 'text-amber-400' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="bg-gray-800 rounded-xl p-3 text-center">
                      <Icon size={16} className={`${item.color} mx-auto mb-1`} />
                      <p className={`text-lg font-black ${item.color}`}>{item.value}</p>
                      <p className="text-[10px] text-gray-500">{item.label}</p>
                    </div>
                  );
                })}
              </div>

              {/* Message Volume Sparkline */}
              <div>
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <Activity size={14} className="text-green-400" /> 30-Day Message Volume
                </h3>
                <div className="bg-gray-800 rounded-xl p-4">
                  <ResponsiveContainer width="100%" height={120}>
                    <AreaChart data={sparkData(selectedClient.msgs30d)} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="d" hide />
                      <YAxis tick={{ fill: '#6b7280', fontSize: 9 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8, fontSize: 11 }}
                        formatter={(v: any) => [v, 'Messages']}
                        labelFormatter={(d) => `Day ${d + 1}`}
                      />
                      <Area type="monotone" dataKey="v" stroke="#10b981" strokeWidth={2} fill="url(#sparkGrad)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Business Details */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-3">
                  <h3 className="font-bold text-white">Business Info</h3>
                  {[
                    { label: 'Plan', value: selectedClient.plan },
                    { label: 'Agent', value: selectedClient.agent },
                    { label: 'Joined', value: selectedClient.joined },
                    { label: 'Last Active', value: selectedClient.lastActive },
                  ].map((r) => (
                    <div key={r.label} className="flex justify-between">
                      <span className="text-gray-500">{r.label}</span>
                      <span className="text-gray-200 font-medium">{r.value}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-white">Billing History</h3>
                  {[
                    { month: 'July 2025', status: 'Paid', amount: selectedClient.mrr },
                    { month: 'June 2025', status: 'Paid', amount: selectedClient.mrr },
                    { month: 'May 2025', status: selectedClient.status === 'Suspended' ? 'Failed' : 'Paid', amount: selectedClient.mrr },
                    { month: 'Apr 2025', status: 'Paid', amount: selectedClient.mrr },
                  ].map((b) => (
                    <div key={b.month} className="flex justify-between items-center">
                      <span className="text-gray-500 text-xs">{b.month}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${b.status === 'Paid' ? 'bg-green-900/60 text-green-400' : 'bg-red-900/60 text-red-400'}`}>
                          {b.status}
                        </span>
                        <span className="text-xs text-gray-300 font-medium">
                          {b.amount > 0 ? `PKR ${b.amount.toLocaleString()}` : '—'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2 border-t border-gray-800">
                <button className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all">
                  <MessageCircle size={14} /> Send Message
                </button>
                <button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all">
                  <PauseCircle size={14} /> Pause Account
                </button>
                <button className="flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all">
                  <Ban size={14} /> Suspend
                </button>
                <button
                  onClick={() => setSelectedClient(null)}
                  className="ml-auto flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
