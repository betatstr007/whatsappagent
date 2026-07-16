'use client';

import { useState } from 'react';

type CampaignStatus = 'sent' | 'scheduled' | 'draft' | 'failed' | 'running';

interface Campaign {
  id: number;
  name: string;
  type: string;
  status: CampaignStatus;
  audience: number;
  sent: number;
  delivered: number;
  read: number;
  cta: number;
  date: string;
}

const mockCampaigns: Campaign[] = [
  { id: 1, name: 'Eid Special Offer 2026', type: 'Promotional', status: 'sent', audience: 2400, sent: 2400, delivered: 2280, read: 1920, cta: 384, date: '2026-07-10' },
  { id: 2, name: 'New Product Launch - Summer', type: 'Product Launch', status: 'sent', audience: 1800, sent: 1800, delivered: 1710, read: 1350, cta: 270, date: '2026-07-08' },
  { id: 3, name: 'Summer Sale 2026', type: 'Promotional', status: 'running', audience: 3000, sent: 800, delivered: 780, read: 560, cta: 112, date: '2026-07-14' },
  { id: 4, name: 'Weekly Newsletter #12', type: 'Newsletter', status: 'scheduled', audience: 1200, sent: 0, delivered: 0, read: 0, cta: 0, date: '2026-07-18' },
  { id: 5, name: 'VIP Loyalty Reward', type: 'Loyalty', status: 'draft', audience: 450, sent: 0, delivered: 0, read: 0, cta: 0, date: '—' },
  { id: 6, name: 'Ramzan Deals Drip', type: 'Drip', status: 'sent', audience: 3200, sent: 3200, delivered: 3040, read: 2560, cta: 640, date: '2026-07-05' },
  { id: 7, name: 'Follow Up Sequence #3', type: 'Drip', status: 'running', audience: 600, sent: 200, delivered: 196, read: 150, cta: 30, date: '2026-07-12' },
  { id: 8, name: 'Karachi Launch Event', type: 'Event', status: 'sent', audience: 800, sent: 800, delivered: 720, read: 640, cta: 160, date: '2026-07-01' },
  { id: 9, name: 'Abandoned Cart Reminder', type: 'Drip', status: 'running', audience: 250, sent: 100, delivered: 98, read: 85, cta: 42, date: '2026-07-13' },
  { id: 10, name: 'Flash Sale 24hr', type: 'Promotional', status: 'failed', audience: 1500, sent: 230, delivered: 0, read: 0, cta: 0, date: '2026-07-09' },
  { id: 11, name: 'Product Catalog October', type: 'Product Launch', status: 'scheduled', audience: 2800, sent: 0, delivered: 0, read: 0, cta: 0, date: '2026-07-20' },
  { id: 12, name: 'Re-engagement Drip', type: 'Drip', status: 'draft', audience: 900, sent: 0, delivered: 0, read: 0, cta: 0, date: '—' },
];

const STATUS_FILTERS = ['All', 'Running', 'Scheduled', 'Sent', 'Draft', 'Failed'] as const;
type FilterType = typeof STATUS_FILTERS[number];

const statusStyles: Record<CampaignStatus, string> = {
  sent: 'bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20',
  running: 'bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20',
  scheduled: 'bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/20',
  draft: 'bg-white/5 text-gray-400 border border-white/10',
  failed: 'bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20',
};

const statusDot: Record<CampaignStatus, string> = {
  sent: 'bg-[#25D366]',
  running: 'bg-[#3B82F6] animate-pulse',
  scheduled: 'bg-[#F59E0B]',
  draft: 'bg-gray-500',
  failed: 'bg-[#EF4444]',
};

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs tabular-nums text-gray-300">{value}%</span>
    </div>
  );
}

interface ModalProps {
  onClose: () => void;
}

function NewCampaignModal({ onClose }: ModalProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    template: '',
    segment: 'all',
    scheduleDate: '',
    scheduleTime: '',
  });

  const templates = [
    { id: 'promo', label: '🎉 Promotional Offer', preview: 'Assalam O Alaikum {{1}}! We have an exclusive offer just for you...' },
    { id: 'product', label: '🛍️ Product Launch', preview: 'Introducing our newest product {{1}}! Be the first to get it...' },
    { id: 'reminder', label: '⏰ Reminder', preview: 'Dear {{1}}, this is a friendly reminder about your appointment...' },
    { id: 'drip', label: '💧 Drip Sequence', preview: 'Hello {{1}}! Here\'s Part 2 of your guide...' },
  ];

  const segments = [
    { id: 'all', label: 'All Contacts (3,421)' },
    { id: 'active', label: 'Active This Week (987)' },
    { id: 'lahore', label: 'Lahore Contacts (1,200)' },
    { id: 'karachi', label: 'Karachi Contacts (890)' },
    { id: 'vip', label: 'VIP Customers (145)' },
  ];

  const selectedTemplate = templates.find(t => t.id === form.template);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-[#141A26] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <div>
            <h2 className="text-lg font-bold text-white font-heading">New Campaign</h2>
            <p className="text-xs text-gray-500 mt-0.5">Step {step} of 3</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            ✕
          </button>
        </div>

        {/* Step indicators */}
        <div className="flex gap-1 px-6 py-3 border-b border-white/5">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`flex-1 h-1 rounded-full transition-colors ${s <= step ? 'bg-[#25D366]' : 'bg-white/10'}`} />
          ))}
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Campaign Name</label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#25D366]/50"
                  placeholder="e.g. Eid Sale 2026"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Message Template</label>
                <div className="space-y-2">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setForm({ ...form, template: t.id })}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${form.template === t.id ? 'border-[#25D366]/50 bg-[#25D366]/5' : 'border-white/8 bg-white/3 hover:bg-white/5'}`}
                    >
                      <div className="text-sm font-medium text-white">{t.label}</div>
                      <div className="text-xs text-gray-500 mt-1 truncate">{t.preview}</div>
                    </button>
                  ))}
                </div>
                
                {/* Urdu AI Generator CTA */}
                <div className="mt-4 p-4 rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/5 relative overflow-hidden group cursor-pointer hover:bg-[#8B5CF6]/10 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] flex items-center justify-center text-lg shrink-0">
                      ✨
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#A78BFA]">Generate with Urdu AI</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        Let AI write a high-converting broadcast in Roman Urdu or Native Urdu.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Select Audience Segment</label>
                <div className="space-y-2">
                  {segments.map((seg) => (
                    <button
                      key={seg.id}
                      onClick={() => setForm({ ...form, segment: seg.id })}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between ${form.segment === seg.id ? 'border-[#25D366]/50 bg-[#25D366]/5' : 'border-white/8 bg-white/3 hover:bg-white/5'}`}
                    >
                      <span className="text-sm text-white">{seg.label}</span>
                      {form.segment === seg.id && <span className="text-[#25D366] text-lg">✓</span>}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Schedule Date</label>
                  <input
                    type="date"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#25D366]/50"
                    value={form.scheduleDate}
                    onChange={(e) => setForm({ ...form, scheduleDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Schedule Time</label>
                  <input
                    type="time"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#25D366]/50"
                    value={form.scheduleTime}
                    onChange={(e) => setForm({ ...form, scheduleTime: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-3">Message Preview</label>
                <div className="bg-[#0B0F17] rounded-2xl p-4 border border-white/5">
                  <div className="bg-[#1A2235] rounded-2xl rounded-tl-none p-4 max-w-xs">
                    <p className="text-sm text-white leading-relaxed">
                      {selectedTemplate?.preview ?? 'Select a template first...'}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-2">
                      <span className="text-[10px] text-gray-500">Just now</span>
                      <span className="text-[#25D366] text-xs">✓✓</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#25D366]/5 border border-[#25D366]/15 rounded-xl p-4">
                <div className="text-sm font-semibold text-white mb-3">Campaign Summary</div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between"><span className="text-gray-500">Campaign Name:</span><span className="text-white">{form.name || '—'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Template:</span><span className="text-white">{templates.find(t => t.id === form.template)?.label ?? '—'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Audience:</span><span className="text-white">{segments.find(s => s.id === form.segment)?.label ?? '—'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Scheduled:</span><span className="text-white">{form.scheduleDate && form.scheduleTime ? `${form.scheduleDate} at ${form.scheduleTime}` : 'Send Immediately'}</span></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/5">
          <button
            onClick={() => step > 1 ? setStep(s => s - 1) : onClose()}
            className="px-4 py-2.5 rounded-xl bg-white/5 text-gray-400 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors"
          >
            {step > 1 ? '← Back' : 'Cancel'}
          </button>
          {step < 3 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              className="px-6 py-2.5 rounded-xl bg-[#25D366] text-black text-sm font-bold hover:bg-[#20BD5A] transition-colors"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#25D366] text-black text-sm font-bold hover:bg-[#20BD5A] transition-colors flex items-center gap-2"
            >
              <span>🚀</span>
              <span>Launch Campaign</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CampaignsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = mockCampaigns.filter((c) => {
    const matchFilter = activeFilter === 'All' || c.status.toLowerCase() === activeFilter.toLowerCase();
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const totalSent = mockCampaigns.filter(c => c.sent > 0).reduce((a, b) => a + b.sent, 0);
  const deliveryRates = mockCampaigns.filter(c => c.sent > 0 && c.delivered > 0).map(c => (c.delivered / c.sent) * 100);
  const avgDelivery = deliveryRates.length ? (deliveryRates.reduce((a, b) => a + b, 0) / deliveryRates.length).toFixed(1) : '0';
  const readRates = mockCampaigns.filter(c => c.sent > 0 && c.read > 0).map(c => (c.read / c.sent) * 100);
  const avgRead = readRates.length ? (readRates.reduce((a, b) => a + b, 0) / readRates.length).toFixed(1) : '0';
  const activeCount = mockCampaigns.filter(c => c.status === 'running').length;

  return (
    <>
      {showModal && <NewCampaignModal onClose={() => setShowModal(false)} />}

      <div className="p-5 space-y-6 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white font-heading">Bulk Campaigns</h1>
            <p className="text-sm text-gray-400 mt-1">Send WhatsApp messages to thousands of contacts at once</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-black font-bold text-sm hover:bg-[#20BD5A] transition-all hover:-translate-y-0.5 shadow-lg shadow-green-500/20"
          >
            <span>+</span>
            <span>New Campaign</span>
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Messages Sent', value: totalSent.toLocaleString(), icon: '📤', color: 'text-[#25D366]' },
            { label: 'Avg Delivery Rate', value: `${avgDelivery}%`, icon: '✅', color: 'text-[#3B82F6]' },
            { label: 'Avg Read Rate', value: `${avgRead}%`, icon: '👁️', color: 'text-[#8B5CF6]' },
            { label: 'Active Campaigns', value: String(activeCount), icon: '🚀', color: 'text-[#F59E0B]' },
          ].map((s, i) => (
            <div key={i} className="bg-[#141A26] border border-white/8 rounded-2xl p-4 card-hover">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{s.icon}</span>
                <span className="text-xs text-gray-500 font-medium">{s.label}</span>
              </div>
              <div className={`text-2xl font-black font-heading ${s.color}`}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          {/* Filter Tabs */}
          <div className="flex gap-1 bg-[#0D1117] border border-white/5 rounded-xl p-1 flex-wrap">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeFilter === filter ? 'bg-[#25D366] text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                {filter}
              </button>
            ))}
          </div>
          {/* Search */}
          <div className="relative flex-1 sm:max-w-xs">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
            <input
              className="w-full bg-[#141A26] border border-white/8 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#25D366]/40"
              placeholder="Search campaigns..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="ml-auto text-xs text-gray-500">{filtered.length} campaigns</div>
        </div>

        {/* Campaigns Table */}
        <div className="bg-[#141A26] border border-white/8 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead>
                <tr className="border-b border-white/5">
                  {['Campaign Name', 'Status', 'Audience', 'Sent', 'Delivery %', 'Read %', 'CTA %', 'Date', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider first:pl-5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const delivRate = c.sent > 0 ? Math.round((c.delivered / c.sent) * 100) : 0;
                  const readRate = c.sent > 0 ? Math.round((c.read / c.sent) * 100) : 0;
                  const ctaRate = c.sent > 0 ? Math.round((c.cta / c.sent) * 100) : 0;
                  return (
                    <tr key={c.id} className="border-b border-white/5 last:border-0 hover:bg-white/3 transition-colors group">
                      <td className="pl-5 pr-4 py-3.5">
                        <div className="font-semibold text-white text-sm">{c.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{c.type}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${statusStyles[c.status]}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${statusDot[c.status]}`} />
                          {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-gray-300 tabular-nums">{c.audience.toLocaleString()}</td>
                      <td className="px-4 py-3.5 text-gray-300 tabular-nums">{c.sent.toLocaleString()}</td>
                      <td className="px-4 py-3.5">
                        {c.sent > 0 ? <ProgressBar value={delivRate} color="bg-[#25D366]" /> : <span className="text-gray-600">—</span>}
                      </td>
                      <td className="px-4 py-3.5">
                        {c.sent > 0 ? <ProgressBar value={readRate} color="bg-[#3B82F6]" /> : <span className="text-gray-600">—</span>}
                      </td>
                      <td className="px-4 py-3.5">
                        {c.sent > 0 ? <ProgressBar value={ctaRate} color="bg-[#F59E0B]" /> : <span className="text-gray-600">—</span>}
                      </td>
                      <td className="px-4 py-3.5 text-gray-400 text-xs tabular-nums">{c.date}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="px-2.5 py-1.5 rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] text-xs font-medium hover:bg-[#3B82F6]/20 transition-colors whitespace-nowrap">
                            📊 Report
                          </button>
                          <button className="px-2.5 py-1.5 rounded-lg bg-white/5 text-gray-400 text-xs font-medium hover:bg-white/10 transition-colors">
                            ⧉
                          </button>
                          <button className="px-2.5 py-1.5 rounded-lg bg-[#EF4444]/10 text-[#EF4444] text-xs font-medium hover:bg-[#EF4444]/20 transition-colors">
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <span className="text-5xl mb-4">📭</span>
              <p className="text-gray-400 font-medium">No campaigns found</p>
              <p className="text-gray-600 text-sm mt-1">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
