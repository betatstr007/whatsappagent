'use client';

import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  ChevronRight,
  Phone,
  Calendar,
  MessageSquare,
  MapPin,
  Clock,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Stage = 'NEW' | 'CONTACTED' | 'DEMO' | 'TRIAL' | 'CONVERTED' | 'LOST';

interface Lead {
  id: string;
  businessName: string;
  categoryEmoji: string;
  category: string;
  city: string;
  contactName: string;
  phone: string;
  planValue: number;
  daysInStage: number;
  lastActivity: string;
  stage: Stage;
  note?: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const INITIAL_LEADS: Lead[] = [
  // NEW
  { id: 'l1', businessName: 'Bismillah Karahi', categoryEmoji: '🍽️', category: 'Restaurant', city: 'Lahore', contactName: 'Imran Akhtar', phone: '0301-****2341', planValue: 4999, daysInStage: 1, lastActivity: 'Today', stage: 'NEW' },
  { id: 'l2', businessName: 'Dua Pharmacy', categoryEmoji: '💊', category: 'Pharmacy', city: 'Lahore', contactName: 'Asim Raza', phone: '0312-****9871', planValue: 3499, daysInStage: 2, lastActivity: 'Yesterday', stage: 'NEW' },
  { id: 'l3', businessName: 'Green Leaf Salon', categoryEmoji: '✂️', category: 'Salon', city: 'Lahore', contactName: 'Hina Malik', phone: '0333-****5520', planValue: 2999, daysInStage: 1, lastActivity: 'Today', stage: 'NEW' },
  { id: 'l4', businessName: 'Tariq Furniture', categoryEmoji: '🪑', category: 'Furniture', city: 'Kasur', contactName: 'Tariq Mehmood', phone: '0345-****6612', planValue: 4999, daysInStage: 3, lastActivity: '3 days ago', stage: 'NEW' },

  // CONTACTED
  { id: 'l5', businessName: 'Royal Sweets', categoryEmoji: '🍬', category: 'Sweets', city: 'Lahore', contactName: 'Rafiq Bhai', phone: '0300-****7890', planValue: 2999, daysInStage: 4, lastActivity: '2 days ago', stage: 'CONTACTED' },
  { id: 'l6', businessName: 'City Motors', categoryEmoji: '🚗', category: 'Auto', city: 'Sheikhupura', contactName: 'Hamid Sheikh', phone: '0321-****3341', planValue: 7999, daysInStage: 2, lastActivity: 'Yesterday', stage: 'CONTACTED' },
  { id: 'l7', businessName: 'Noor Boutique', categoryEmoji: '👗', category: 'Boutique', city: 'Lahore', contactName: 'Nadia Iqbal', phone: '0316-****8823', planValue: 3499, daysInStage: 5, lastActivity: '3 days ago', stage: 'CONTACTED' },
  { id: 'l8', businessName: 'Al-Shifa Clinic', categoryEmoji: '🏥', category: 'Clinic', city: 'Lahore', contactName: 'Dr. Khalid', phone: '0344-****1190', planValue: 9999, daysInStage: 3, lastActivity: '2 days ago', stage: 'CONTACTED' },

  // DEMO
  { id: 'l9', businessName: 'ZK Real Estate', categoryEmoji: '🏠', category: 'Real Estate', city: 'Lahore', contactName: 'Zulfiqar K.', phone: '0300-****5541', planValue: 14999, daysInStage: 3, lastActivity: 'Yesterday', stage: 'DEMO' },
  { id: 'l10', businessName: 'Healthy Bites Café', categoryEmoji: '☕', category: 'Café', city: 'Lahore', contactName: 'Sara Ahmed', phone: '0315-****2278', planValue: 4999, daysInStage: 6, lastActivity: '4 days ago', stage: 'DEMO' },
  { id: 'l11', businessName: 'Gems Academy', categoryEmoji: '🎓', category: 'Education', city: 'Raiwind', contactName: 'Umar Farouk', phone: '0302-****9921', planValue: 4999, daysInStage: 2, lastActivity: 'Today', stage: 'DEMO' },
  { id: 'l12', businessName: 'Express Laundry', categoryEmoji: '👕', category: 'Laundry', city: 'Lahore', contactName: 'Naveed Riaz', phone: '0331-****4430', planValue: 2999, daysInStage: 8, lastActivity: '5 days ago', stage: 'DEMO' },

  // TRIAL
  { id: 'l13', businessName: 'Royal Gym', categoryEmoji: '💪', category: 'Gym', city: 'Lahore', contactName: 'Adil Fitness', phone: '0322-****7710', planValue: 4999, daysInStage: 5, lastActivity: '2 days ago', stage: 'TRIAL' },
  { id: 'l14', businessName: 'Tech Point', categoryEmoji: '💻', category: 'Electronics', city: 'Lahore', contactName: 'Shoaib Ali', phone: '0341-****3382', planValue: 7999, daysInStage: 3, lastActivity: 'Yesterday', stage: 'TRIAL' },
  { id: 'l15', businessName: 'Hafeez Pharmacy', categoryEmoji: '💊', category: 'Pharmacy', city: 'DHA Lahore', contactName: 'Hafeez Sb', phone: '0300-****6643', planValue: 4999, daysInStage: 6, lastActivity: '3 days ago', stage: 'TRIAL' },
  { id: 'l16', businessName: 'Mumtaz Catering', categoryEmoji: '🍛', category: 'Catering', city: 'Lahore', contactName: 'Mumtaz Sb', phone: '0303-****9912', planValue: 7999, daysInStage: 2, lastActivity: 'Today', stage: 'TRIAL' },

  // CONVERTED
  { id: 'l17', businessName: 'ABC Restaurant', categoryEmoji: '🍽️', category: 'Restaurant', city: 'Gulberg', contactName: 'Khalid Cheema', phone: '0300-****1134', planValue: 4999, daysInStage: 14, lastActivity: '2 weeks ago', stage: 'CONVERTED' },
  { id: 'l18', businessName: 'Fashion Boutique Gulberg', categoryEmoji: '👗', category: 'Boutique', city: 'Gulberg', contactName: 'Amna Tariq', phone: '0325-****8821', planValue: 3499, daysInStage: 21, lastActivity: '3 weeks ago', stage: 'CONVERTED' },
  { id: 'l19', businessName: 'Sunrise Clinic', categoryEmoji: '🏥', category: 'Clinic', city: 'Model Town', contactName: 'Dr. Asif', phone: '0311-****2290', planValue: 9999, daysInStage: 30, lastActivity: '1 month ago', stage: 'CONVERTED' },
  { id: 'l20', businessName: 'Pearl Wedding Hall', categoryEmoji: '💒', category: 'Events', city: 'Lahore', contactName: 'Waheed Sb', phone: '0332-****5567', planValue: 14999, daysInStage: 10, lastActivity: '10 days ago', stage: 'CONVERTED' },

  // LOST
  { id: 'l21', businessName: 'Pak Motors', categoryEmoji: '🚗', category: 'Auto', city: 'Lahore', contactName: 'Rehman', phone: '0300-****3312', planValue: 4999, daysInStage: 25, lastActivity: '3 weeks ago', stage: 'LOST', note: 'Went with competitor' },
  { id: 'l22', businessName: 'Mini Mart', categoryEmoji: '🛒', category: 'Retail', city: 'Lahore', contactName: 'Owner', phone: '0313-****7781', planValue: 2999, daysInStage: 12, lastActivity: '2 weeks ago', stage: 'LOST', note: 'Budget constraint' },
  { id: 'l23', businessName: 'Sana Tailors', categoryEmoji: '🪡', category: 'Tailoring', city: 'Shahdara', contactName: 'Sana Sb', phone: '0321-****4421', planValue: 2999, daysInStage: 8, lastActivity: '1 week ago', stage: 'LOST', note: 'Not interested' },
  { id: 'l24', businessName: 'Karachi Sweets Lhr', categoryEmoji: '🍬', category: 'Sweets', city: 'Lahore', contactName: 'Owner', phone: '0345-****9934', planValue: 2999, daysInStage: 5, lastActivity: '5 days ago', stage: 'LOST', note: 'No follow-up response' },
  { id: 'l25', businessName: 'Classic Books', categoryEmoji: '📚', category: 'Retail', city: 'Lahore', contactName: 'Bookstore Guy', phone: '0302-****1120', planValue: 2999, daysInStage: 15, lastActivity: '2 weeks ago', stage: 'LOST', note: 'Too expensive' },
];

// ─── Column Config ────────────────────────────────────────────────────────────

const COLUMNS: { stage: Stage; label: string; color: string; headerColor: string }[] = [
  { stage: 'NEW', label: 'New Leads', color: 'border-blue-700/60', headerColor: 'bg-blue-900/30 border-blue-700/40' },
  { stage: 'CONTACTED', label: 'Contacted', color: 'border-purple-700/60', headerColor: 'bg-purple-900/30 border-purple-700/40' },
  { stage: 'DEMO', label: 'Demo Done', color: 'border-amber-700/60', headerColor: 'bg-amber-900/30 border-amber-700/40' },
  { stage: 'TRIAL', label: 'Trial Active', color: 'border-cyan-700/60', headerColor: 'bg-cyan-900/30 border-cyan-700/40' },
  { stage: 'CONVERTED', label: 'Converted ✅', color: 'border-green-700/60', headerColor: 'bg-green-900/30 border-green-700/40' },
  { stage: 'LOST', label: 'Lost ❌', color: 'border-red-800/60', headerColor: 'bg-red-900/20 border-red-800/40' },
];

const STAGE_ORDER: Stage[] = ['NEW', 'CONTACTED', 'DEMO', 'TRIAL', 'CONVERTED', 'LOST'];

// ─── Add Lead Form ────────────────────────────────────────────────────────────

function AddLeadModal({ onClose, onAdd }: { onClose: () => void; onAdd: (lead: Lead) => void }) {
  const [form, setForm] = useState({
    businessName: '', category: '', city: '', contactName: '', phone: '', notes: '', planValue: '',
  });

  const categories = ['Restaurant', 'Café', 'Clinic', 'Pharmacy', 'Boutique', 'Real Estate', 'Gym', 'Salon', 'Electronics', 'Education', 'Events', 'Catering', 'Auto', 'Other'];
  const categoryEmojis: Record<string, string> = {
    Restaurant: '🍽️', Café: '☕', Clinic: '🏥', Pharmacy: '💊', Boutique: '👗',
    'Real Estate': '🏠', Gym: '💪', Salon: '✂️', Electronics: '💻',
    Education: '🎓', Events: '💒', Catering: '🍛', Auto: '🚗', Other: '📋',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.businessName || !form.city || !form.phone) return;
    const newLead: Lead = {
      id: `l${Date.now()}`,
      businessName: form.businessName,
      categoryEmoji: categoryEmojis[form.category] ?? '📋',
      category: form.category || 'Other',
      city: form.city,
      contactName: form.contactName,
      phone: form.phone,
      planValue: Number(form.planValue) || 2999,
      daysInStage: 0,
      lastActivity: 'Just now',
      stage: 'NEW',
      note: form.notes,
    };
    onAdd(newLead);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <h3 className="font-bold text-white">Add New Lead</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-3">
          <input
            required
            placeholder="Business Name *"
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-600"
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-green-600"
            >
              <option value="">Category</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input
              required
              placeholder="City *"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-600"
            />
          </div>
          <input
            placeholder="Contact Name"
            value={form.contactName}
            onChange={(e) => setForm({ ...form, contactName: e.target.value })}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-600"
          />
          <input
            required
            placeholder="Contact Phone *"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-600"
          />
          <select
            value={form.planValue}
            onChange={(e) => setForm({ ...form, planValue: e.target.value })}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-green-600"
          >
            <option value="">Potential Plan Value</option>
            <option value="2999">PKR 2,999/mo – Starter</option>
            <option value="4999">PKR 4,999/mo – Growth</option>
            <option value="7999">PKR 7,999/mo – Pro</option>
            <option value="9999">PKR 9,999/mo – Business</option>
            <option value="14999">PKR 14,999/mo – Enterprise</option>
          </select>
          <textarea
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            rows={2}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-600 resize-none"
          />
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-700 text-gray-400 hover:bg-gray-800 text-sm font-medium">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-white text-sm font-bold">
              Add Lead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Lead Card ────────────────────────────────────────────────────────────────

function LeadCard({ lead, onMoveStage, onNote }: {
  lead: Lead;
  onMoveStage: (id: string) => void;
  onNote: (id: string) => void;
}) {
  const currentIdx = STAGE_ORDER.indexOf(lead.stage);
  const canMove = currentIdx < STAGE_ORDER.length - 2; // can't move beyond CONVERTED

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-3 hover:border-gray-600 transition-all group">
      {/* Business name + emoji */}
      <div className="flex items-start gap-2 mb-2">
        <span className="text-lg">{lead.categoryEmoji}</span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-white text-sm truncate">{lead.businessName}</p>
          <span className="inline-flex items-center gap-1 text-xs text-gray-400 mt-0.5">
            <MapPin size={10} />
            {lead.city}
          </span>
        </div>
        <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
          lead.daysInStage > 7 ? 'bg-red-900/60 text-red-400' : 'bg-gray-800 text-gray-400'
        }`}>
          {lead.daysInStage}d
        </span>
      </div>

      {/* Contact */}
      <div className="flex items-center gap-1.5 mb-1">
        <div className="w-5 h-5 bg-gray-800 rounded-full flex items-center justify-center text-xs">👤</div>
        <p className="text-xs text-gray-400 truncate">{lead.contactName}</p>
      </div>
      <div className="flex items-center gap-1.5 mb-2">
        <Phone size={10} className="text-gray-600" />
        <p className="text-xs text-gray-500 font-mono">{lead.phone}</p>
      </div>

      {/* Plan value */}
      <div className="bg-green-900/20 border border-green-800/40 rounded-lg px-2 py-1 mb-2">
        <p className="text-xs text-green-400 font-bold">PKR {lead.planValue.toLocaleString()}/mo</p>
      </div>

      {/* Note */}
      {lead.note && (
        <p className="text-xs text-gray-500 italic mb-2 truncate">📝 {lead.note}</p>
      )}

      {/* Last activity */}
      <p className="text-xs text-gray-600 mb-3 flex items-center gap-1">
        <Clock size={9} />
        {lead.lastActivity}
      </p>

      {/* Action buttons */}
      <div className="flex gap-1.5">
        {canMove && (
          <button
            onClick={() => onMoveStage(lead.id)}
            className="flex-1 flex items-center justify-center gap-1 bg-green-700/30 hover:bg-green-700/60 border border-green-700/50 text-green-400 text-xs font-semibold py-1.5 rounded-lg transition-all"
          >
            Move <ChevronRight size={12} />
          </button>
        )}
        <button className="p-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-blue-400 transition-all">
          <Calendar size={13} />
        </button>
        <button onClick={() => onNote(lead.id)} className="p-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-purple-400 transition-all">
          <MessageSquare size={13} />
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function LeadPipelinePage() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showLost, setShowLost] = useState(false);
  const [cityFilter, setCityFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');
  const [searchQ, setSearchQ] = useState('');

  const cities = ['All', ...Array.from(new Set(leads.map((l) => l.city))).sort()];
  const categories = ['All', ...Array.from(new Set(leads.map((l) => l.category))).sort()];

  const filteredLeads = leads.filter((l) => {
    if (cityFilter !== 'All' && l.city !== cityFilter) return false;
    if (catFilter !== 'All' && l.category !== catFilter) return false;
    if (searchQ && !l.businessName.toLowerCase().includes(searchQ.toLowerCase())) return false;
    return true;
  });

  const getColumnLeads = (stage: Stage) => filteredLeads.filter((l) => l.stage === stage);

  const moveStage = (id: string) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const idx = STAGE_ORDER.indexOf(l.stage);
        const next = STAGE_ORDER[Math.min(idx + 1, STAGE_ORDER.indexOf('CONVERTED'))];
        return { ...l, stage: next, daysInStage: 0, lastActivity: 'Just now' };
      })
    );
  };

  const addNote = (id: string) => {
    const note = prompt('Add note for this lead:');
    if (note) {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, note, lastActivity: 'Just now' } : l)));
    }
  };

  const addLead = (lead: Lead) => setLeads((prev) => [lead, ...prev]);

  const visibleColumns = showLost ? COLUMNS : COLUMNS.filter((c) => c.stage !== 'LOST');

  return (
    <div className="flex flex-col h-full">
      {/* Header bar */}
      <div className="px-4 sm:px-6 pt-5 pb-4 border-b border-gray-800 space-y-4">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div>
            <h1 className="text-xl font-black text-white">Lead Pipeline</h1>
            <p className="text-sm text-gray-400">{leads.length} total leads across all stages</p>
          </div>
          <div className="sm:ml-auto flex gap-2">
            <button
              onClick={() => setShowLost(!showLost)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                showLost ? 'bg-red-900/40 border-red-700/50 text-red-400' : 'border-gray-700 text-gray-500 hover:text-white hover:border-gray-600'
              }`}
            >
              {showLost ? <AlertCircle size={13} /> : <X size={13} />}
              {showLost ? 'Hide' : 'Show'} Lost
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-4 py-2 rounded-xl text-sm transition-all"
            >
              <Plus size={15} />
              Add Lead
            </button>
          </div>
        </div>

        {/* Summary stats */}
        <div className="flex gap-3 overflow-x-auto pb-1">
          {COLUMNS.filter((c) => c.stage !== 'LOST').map((col) => {
            const count = leads.filter((l) => l.stage === col.stage).length;
            return (
              <div key={col.stage} className={`shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-xl border ${col.headerColor}`}>
                <span className="text-xs font-semibold text-white">{col.label}</span>
                <span className="text-xs font-black text-white bg-black/30 rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search business..."
              className="pl-7 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-600 w-40"
            />
          </div>
          <div className="flex items-center gap-1">
            <Filter size={12} className="text-gray-500" />
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-green-600"
            >
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-green-600"
          >
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Kanban board */}
      <div className="flex-1 overflow-x-auto p-4">
        <div className="flex gap-4 h-full min-h-[600px]" style={{ minWidth: `${visibleColumns.length * 280}px` }}>
          {visibleColumns.map((col) => {
            const colLeads = getColumnLeads(col.stage);
            return (
              <div key={col.stage} className="flex flex-col w-64 shrink-0">
                {/* Column header */}
                <div className={`flex items-center justify-between px-3 py-2.5 rounded-xl border mb-3 ${col.headerColor}`}>
                  <span className="font-bold text-white text-sm">{col.label}</span>
                  <span className="text-xs font-black bg-black/30 text-white rounded-full w-6 h-6 flex items-center justify-center">
                    {colLeads.length}
                  </span>
                </div>

                {/* Cards */}
                <div className={`flex-1 space-y-3 overflow-y-auto pr-1 rounded-xl border-2 border-dashed p-2 transition-all ${col.color} ${
                  colLeads.length === 0 ? 'opacity-50' : ''
                }`}>
                  {colLeads.length === 0 ? (
                    <div className="flex items-center justify-center h-20 text-xs text-gray-600">
                      No leads here
                    </div>
                  ) : (
                    colLeads.map((lead) => (
                      <LeadCard
                        key={lead.id}
                        lead={lead}
                        onMoveStage={moveStage}
                        onNote={addNote}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showAddModal && (
        <AddLeadModal onClose={() => setShowAddModal(false)} onAdd={addLead} />
      )}
    </div>
  );
}
