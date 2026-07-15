'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Rocket,
  Send,
  Plus,
  X,
  MessageSquare,
  User,
  Building2,
  Phone,
  Mail,
  MapPin,
  Tag,
  Link,
} from 'lucide-react';

// ─── Types & Config ───────────────────────────────────────────────────────────

type StepStatus = 'done' | 'active' | 'pending';

interface Step {
  id: number;
  title: string;
  description: string;
  status: StepStatus;
}

const INITIAL_STEPS: Step[] = [
  { id: 1, title: 'Business Information', description: 'Collect client details', status: 'active' },
  { id: 2, title: 'Meta WhatsApp API Setup', description: 'Guide client through API access', status: 'pending' },
  { id: 3, title: 'ViralSpike Account Setup', description: 'Create login & first walkthrough', status: 'pending' },
  { id: 4, title: 'First Chatbot Setup', description: 'Configure chatbot template', status: 'pending' },
  { id: 5, title: 'Launch First Campaign', description: 'Send welcome broadcast', status: 'pending' },
];

const CHATBOT_TEMPLATES = [
  { id: 'restaurant', label: 'Restaurant', emoji: '🍽️', preview: ['Welcome to {BusinessName}! 🍽️', 'View our menu 📋', 'Book a table 📅', 'Order online 🛵', 'Contact us 📞'] },
  { id: 'clinic', label: 'Clinic / Hospital', emoji: '🏥', preview: ['Welcome to {BusinessName} 🏥', 'Book appointment 📅', 'View doctors 👨‍⚕️', 'Lab results 🧪', 'Emergency contact 🚨'] },
  { id: 'realestate', label: 'Real Estate', emoji: '🏠', preview: ['Welcome to {BusinessName} 🏠', 'Browse properties 🏡', 'Schedule visit 📅', 'Get valuation 💰', 'Talk to agent 👤'] },
  { id: 'boutique', label: 'Boutique / Fashion', emoji: '👗', preview: ['Welcome to {BusinessName} 👗', 'New arrivals ✨', 'Our catalog 📱', 'Size guide 📐', 'Place order 🛒'] },
  { id: 'custom', label: 'Custom Build', emoji: '⚙️', preview: ['Main Menu', 'Option 1', 'Option 2', 'Option 3', 'Contact us'] },
];

const WELCOME_TEMPLATES = [
  { id: 't1', label: 'Welcome + Offer', preview: 'Assalam o Alaikum! 👋 Welcome to {BusinessName}. As a special welcome offer, enjoy 10% off your first order! Reply "ORDER" to get started.' },
  { id: 't2', label: 'Menu Introduction', preview: "Hi! We're {BusinessName} 🍽️ — serving authentic flavors since 2010. Type \"MENU\" to see today's specials or \"ORDER\" to place an order now." },
  { id: 't3', label: 'Service Introduction', preview: 'Welcome to {BusinessName}! 🙌 We\'re here to serve you. Reply with:\n1️⃣ Book appointment\n2️⃣ Our services\n3️⃣ Talk to us' },
];

// ─── Step 1: Business Info ─────────────────────────────────────────────────────

function Step1Form({ onNext }: { onNext: () => void }) {
  const [form, setForm] = useState({
    businessName: '', ownerName: '', phone: '', email: '',
    address: '', city: '', category: '', fbBmId: '',
  });

  const categories = ['Restaurant', 'Café', 'Clinic', 'Pharmacy', 'Boutique', 'Real Estate', 'Gym', 'Salon', 'Electronics', 'Education', 'Events', 'Catering', 'Auto', 'Other'];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.businessName && form.phone && form.city) onNext();
  };

  const Field = ({ icon: Icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon: React.ComponentType<{ size: number; className: string }> }) => (
    <div className="relative">
      <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
      <input
        {...props}
        className="w-full pl-9 pr-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-600 transition-colors"
      />
    </div>
  );

  return (
    <form onSubmit={handleNext} className="space-y-4">
      <p className="text-gray-400 text-sm mb-5">Fill in the client's business details to create their account.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field icon={Building2} placeholder="Business Name *" required value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} />
        <Field icon={User} placeholder="Owner / Contact Name" value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} />
        <Field icon={Phone} placeholder="WhatsApp / Phone *" required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <Field icon={Mail} placeholder="Email Address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Field icon={MapPin} placeholder="Business Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <Field icon={MapPin} placeholder="City *" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full pl-9 pr-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white focus:outline-none focus:border-green-600"
          >
            <option value="">Business Category</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <Field icon={Link} placeholder="FB Business Manager ID (optional)" value={form.fbBmId} onChange={(e) => setForm({ ...form, fbBmId: e.target.value })} />
      </div>

      <button type="submit" className="w-full sm:w-auto flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-2.5 rounded-xl transition-all mt-2">
        Save & Continue <ChevronRight size={16} />
      </button>
    </form>
  );
}

// ─── Step 2: Meta API Guide ────────────────────────────────────────────────────

function Step2Guide({ onNext }: { onNext: () => void }) {
  const [checked, setChecked] = useState<boolean[]>(Array(5).fill(false));

  const steps = [
    { num: 1, title: 'Go to business.facebook.com', desc: 'Open Meta Business Suite in the browser and sign in with the business Facebook account.', link: 'https://business.facebook.com' },
    { num: 2, title: 'Create or use existing Business Manager', desc: "If the client doesn't have one, create a new Business Manager. Name it after the business." },
    { num: 3, title: 'Add a phone number to WhatsApp', desc: 'Go to Settings → WhatsApp Accounts → Add Phone Number. Use the business WhatsApp number.' },
    { num: 4, title: 'Apply for WhatsApp Business API access', desc: 'Submit the API access request. Approval usually takes 1–5 business days. Check spam folder for email.' },
    { num: 5, title: 'Share the Phone Number ID with ViralSpike', desc: 'After approval, copy the Phone Number ID from WhatsApp Manager and share it with our support team.' },
  ];

  const toggle = (i: number) => setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)));
  const allDone = checked.every(Boolean);

  return (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm">Walk the client through these steps. Mark each one as done.</p>

      <div className="space-y-3">
        {steps.map((step, i) => (
          <div
            key={step.num}
            className={`border rounded-xl p-4 transition-all ${checked[i] ? 'border-green-700/60 bg-green-900/20' : 'border-gray-700 bg-gray-800/40'}`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                checked[i] ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-400'
              }`}>
                {checked[i] ? '✓' : step.num}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className={`font-semibold text-sm ${checked[i] ? 'text-green-300' : 'text-white'}`}>{step.title}</p>
                  {step.link && (
                    <a href={step.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 shrink-0">
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">{step.desc}</p>
              </div>
              <button
                onClick={() => toggle(i)}
                className={`shrink-0 text-xs px-2.5 py-1 rounded-lg font-medium border transition-all ${
                  checked[i]
                    ? 'bg-green-700/40 border-green-600 text-green-300'
                    : 'border-gray-600 text-gray-500 hover:border-green-600 hover:text-green-400'
                }`}
              >
                {checked[i] ? 'Done ✓' : 'Mark Done'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={!allDone}
        className="flex items-center gap-2 bg-green-600 hover:bg-green-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold px-6 py-2.5 rounded-xl transition-all"
      >
        All Done – Continue <ChevronRight size={16} />
      </button>
      {!allDone && <p className="text-xs text-gray-500">Complete all steps above to continue</p>}
    </div>
  );
}

// ─── Step 3: Account Setup ─────────────────────────────────────────────────────

function Step3Account({ onNext }: { onNext: () => void }) {
  const [showPass, setShowPass] = useState(false);
  const [checklist, setChecklist] = useState<boolean[]>(Array(5).fill(false));

  const credentials = { username: 'bismillah-karahi', password: 'VS@2026#K9mP' };

  const copy = (text: string) => navigator.clipboard.writeText(text).catch(() => {});

  const walkthrough = [
    'Log in at app.viralspike.com',
    'Set up business profile & logo',
    'Verify WhatsApp number connection',
    'Create first contact list (import or manual)',
    'Review subscription plan & billing info',
  ];

  const toggle = (i: number) => setChecklist((prev) => prev.map((v, j) => (j === i ? !v : v)));

  return (
    <div className="space-y-5">
      <p className="text-gray-400 text-sm">Share these auto-generated credentials with the client. Guide them through the first login.</p>

      {/* Credentials box */}
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">🔐 Login Credentials</p>
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-gray-900 rounded-xl px-4 py-2.5">
            <div>
              <p className="text-xs text-gray-500">Username / Email</p>
              <p className="font-mono text-sm text-white">{credentials.username}@viralspike.com</p>
            </div>
            <button onClick={() => copy(credentials.username)} className="text-gray-500 hover:text-white p-1.5 rounded-lg hover:bg-gray-800">
              <Copy size={14} />
            </button>
          </div>
          <div className="flex items-center justify-between bg-gray-900 rounded-xl px-4 py-2.5">
            <div>
              <p className="text-xs text-gray-500">Password</p>
              <p className="font-mono text-sm text-white">{showPass ? credentials.password : '••••••••••••'}</p>
            </div>
            <div className="flex gap-1">
              <button onClick={() => setShowPass(!showPass)} className="text-gray-500 hover:text-white p-1.5 rounded-lg hover:bg-gray-800">
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
              <button onClick={() => copy(credentials.password)} className="text-gray-500 hover:text-white p-1.5 rounded-lg hover:bg-gray-800">
                <Copy size={14} />
              </button>
            </div>
          </div>
        </div>
        <a href="#" className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 mt-3">
          <ExternalLink size={12} />
          Open app.viralspike.com
        </a>
      </div>

      {/* First login checklist */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
        <p className="font-semibold text-white text-sm mb-3">First Login Checklist</p>
        <div className="space-y-2">
          {walkthrough.map((item, i) => (
            <button
              key={i}
              onClick={() => toggle(i)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all border ${
                checklist[i]
                  ? 'border-green-700/50 bg-green-900/20 text-green-300'
                  : 'border-transparent bg-gray-800/50 text-gray-300 hover:bg-gray-800'
              }`}
            >
              {checklist[i] ? (
                <CheckCircle2 size={16} className="text-green-500 shrink-0" />
              ) : (
                <Circle size={16} className="text-gray-600 shrink-0" />
              )}
              <span className="text-sm">{item}</span>
            </button>
          ))}
        </div>
      </div>

      <button onClick={onNext} className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-2.5 rounded-xl transition-all">
        Account Ready – Continue <ChevronRight size={16} />
      </button>
    </div>
  );
}

// ─── Step 4: Chatbot Setup ─────────────────────────────────────────────────────

function Step4Chatbot({ onNext }: { onNext: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const template = CHATBOT_TEMPLATES.find((t) => t.id === selected);

  return (
    <div className="space-y-5">
      <p className="text-gray-400 text-sm">Select a chatbot template to deploy for this client. You can customize it later.</p>

      {/* Template grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {CHATBOT_TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelected(t.id)}
            className={`flex flex-col items-center gap-2 py-4 px-3 rounded-xl border-2 transition-all ${
              selected === t.id
                ? 'border-green-500 bg-green-900/30 text-green-300'
                : 'border-gray-700 bg-gray-800/40 text-gray-400 hover:border-gray-500 hover:text-white'
            }`}
          >
            <span className="text-3xl">{t.emoji}</span>
            <span className="text-xs font-semibold text-center leading-tight">{t.label}</span>
          </button>
        ))}
      </div>

      {/* Chatbot preview */}
      {template && (
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4">
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3">📱 Bot Preview – {template.label}</p>
          <div className="bg-[#0a0a0a] rounded-xl p-3 border border-gray-900 max-w-xs">
            {/* Fake phone header */}
            <div className="flex items-center gap-2 pb-2 border-b border-gray-800 mb-3">
              <div className="w-8 h-8 bg-green-700 rounded-full flex items-center justify-center text-xs">
                {template.emoji}
              </div>
              <div>
                <p className="text-white text-xs font-semibold">ViralSpike Bot</p>
                <p className="text-gray-600 text-xs">🟢 Online</p>
              </div>
            </div>
            {/* Fake messages */}
            <div className="space-y-2">
              {template.preview.map((msg, i) => (
                <div key={i} className={`text-xs px-3 py-1.5 rounded-xl max-w-[80%] ${
                  i === 0
                    ? 'bg-green-900 text-green-200 rounded-tl-none'
                    : 'bg-gray-800 text-gray-300 ml-auto text-right rounded-tr-none'
                }`}>
                  {msg}
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3">✅ Template will be customized with the client's business name and info.</p>
        </div>
      )}

      <button
        onClick={onNext}
        disabled={!selected}
        className="flex items-center gap-2 bg-green-600 hover:bg-green-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold px-6 py-2.5 rounded-xl transition-all"
      >
        Deploy Chatbot – Continue <ChevronRight size={16} />
      </button>
    </div>
  );
}

// ─── Step 5: First Campaign ────────────────────────────────────────────────────

function Step5Campaign({ onComplete }: { onComplete: () => void }) {
  const [contacts, setContacts] = useState([
    { name: 'Ahmed Bhai', phone: '03001234567' },
    { name: 'Sara Sb', phone: '03121234567' },
    { name: 'Rafiq', phone: '03451234567' },
  ]);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('t1');
  const [schedule, setSchedule] = useState<'now' | 'later'>('now');
  const [launched, setLaunched] = useState(false);

  const addContact = () => {
    if (newName && newPhone) {
      setContacts((prev) => [...prev, { name: newName, phone: newPhone }]);
      setNewName('');
      setNewPhone('');
    }
  };

  const removeContact = (i: number) => setContacts((prev) => prev.filter((_, j) => j !== i));

  const template = WELCOME_TEMPLATES.find((t) => t.id === selectedTemplate);

  const handleLaunch = () => {
    setLaunched(true);
    setTimeout(onComplete, 1500);
  };

  if (launched) {
    return (
      <div className="text-center py-10">
        <div className="text-6xl mb-4 animate-bounce">🚀</div>
        <p className="text-2xl font-black text-white mb-2">Campaign Launched!</p>
        <p className="text-gray-400 text-sm">Messages are being sent to {contacts.length} contacts…</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-gray-400 text-sm">Add at least 10 contacts, select the welcome template, and launch the first campaign.</p>

      {/* Contact list */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="font-semibold text-white text-sm">Contact List ({contacts.length})</p>
          <span className={`text-xs px-2 py-0.5 rounded-full ${contacts.length >= 10 ? 'bg-green-900/50 text-green-400' : 'bg-amber-900/50 text-amber-400'}`}>
            {contacts.length >= 10 ? '✅ Ready' : `${contacts.length}/10 minimum`}
          </span>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto mb-3">
          {contacts.map((c, i) => (
            <div key={i} className="flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2">
              <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-xs font-bold text-gray-300">{i + 1}</div>
              <p className="text-sm text-white flex-1">{c.name}</p>
              <p className="text-xs text-gray-500 font-mono">{c.phone}</p>
              <button onClick={() => removeContact(i)} className="text-gray-600 hover:text-red-400 p-0.5">
                <X size={13} />
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Name" className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-600" />
          <input value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="Phone" className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-600" />
          <button onClick={addContact} className="bg-green-700 hover:bg-green-600 text-white p-2 rounded-xl">
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Template select */}
      <div className="space-y-2">
        <p className="font-semibold text-white text-sm">Welcome Message Template</p>
        {WELCOME_TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedTemplate(t.id)}
            className={`w-full text-left border rounded-xl px-4 py-3 transition-all ${
              selectedTemplate === t.id
                ? 'border-green-600 bg-green-900/20'
                : 'border-gray-700 bg-gray-800/40 hover:border-gray-600'
            }`}
          >
            <p className={`text-xs font-semibold mb-1 ${selectedTemplate === t.id ? 'text-green-400' : 'text-gray-400'}`}>{t.label}</p>
            <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">{t.preview}</p>
          </button>
        ))}
      </div>

      {/* Preview */}
      {template && (
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-3">
          <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><MessageSquare size={11} /> Message Preview</p>
          <p className="text-sm text-gray-200 whitespace-pre-line leading-relaxed">{template.preview.replace('{BusinessName}', 'Bismillah Karahi')}</p>
        </div>
      )}

      {/* Schedule */}
      <div className="flex gap-3">
        {(['now', 'later'] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSchedule(opt)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
              schedule === opt
                ? 'border-green-600 bg-green-900/30 text-green-300'
                : 'border-gray-700 text-gray-500 hover:border-gray-600 hover:text-white'
            }`}
          >
            {opt === 'now' ? '⚡ Send Now' : '📅 Schedule Later'}
          </button>
        ))}
      </div>

      <button
        onClick={handleLaunch}
        disabled={contacts.length < 3}
        className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all"
      >
        <Send size={16} />
        Launch Campaign to {contacts.length} Contacts
      </button>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function OnboardingPage() {
  const [steps, setSteps] = useState<Step[]>(INITIAL_STEPS);
  const [completed, setCompleted] = useState(false);

  const currentStep = steps.find((s) => s.status === 'active');
  const currentId = currentStep?.id ?? 1;

  const advanceStep = () => {
    if (currentId >= 5) {
      setCompleted(true);
      return;
    }
    setSteps((prev) =>
      prev.map((s) => {
        if (s.id === currentId) return { ...s, status: 'done' };
        if (s.id === currentId + 1) return { ...s, status: 'active' };
        return s;
      })
    );
  };

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center">
        <div className="text-8xl mb-6 animate-bounce">🚀</div>
        <h2 className="text-3xl font-black text-white mb-3">Client is Live!</h2>
        <p className="text-gray-400 text-lg mb-6">Congratulations! Your client is now active on ViralSpike.</p>
        <div className="bg-green-900/30 border border-green-700/50 rounded-2xl p-6 max-w-sm w-full mb-6">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-black text-green-400">PKR 999</p>
              <p className="text-xs text-gray-400">Your new commission</p>
            </div>
            <div>
              <p className="text-2xl font-black text-white">+1</p>
              <p className="text-xs text-gray-400">Conversion added</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => { setSteps(INITIAL_STEPS); setCompleted(false); }}
          className="bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-3 rounded-xl transition-all flex items-center gap-2"
        >
          <Plus size={16} />
          Onboard Another Client
        </button>
      </div>
    );
  }

  const stepContent: Record<number, React.ReactNode> = {
    1: <Step1Form onNext={advanceStep} />,
    2: <Step2Guide onNext={advanceStep} />,
    3: <Step3Account onNext={advanceStep} />,
    4: <Step4Chatbot onNext={advanceStep} />,
    5: <Step5Campaign onComplete={advanceStep} />,
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-xl font-black text-white">Client Onboarding Wizard</h1>
        <p className="text-gray-400 text-sm mt-1">Step {currentId} of 5 — {currentStep?.title}</p>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-gradient-to-r from-green-700 to-green-400 rounded-full transition-all duration-500"
          style={{ width: `${(currentId / 5) * 100}%` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Steps sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 space-y-2 lg:sticky lg:top-4">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-all ${
                  step.status === 'active'
                    ? 'bg-green-900/30 border border-green-700/50'
                    : step.status === 'done'
                    ? 'opacity-70'
                    : 'opacity-40'
                }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                  step.status === 'done'
                    ? 'bg-green-600 text-white'
                    : step.status === 'active'
                    ? 'bg-green-600 text-white ring-2 ring-green-400/40'
                    : 'bg-gray-700 text-gray-500'
                }`}>
                  {step.status === 'done' ? '✓' : step.id}
                </div>
                <div>
                  <p className={`text-xs font-semibold ${step.status === 'active' ? 'text-green-300' : step.status === 'done' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="lg:col-span-3">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-800">
              <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center font-black text-white text-sm">
                {currentId}
              </div>
              <div>
                <h2 className="font-bold text-white">{currentStep?.title}</h2>
                <p className="text-xs text-gray-500">{currentStep?.description}</p>
              </div>
            </div>
            {stepContent[currentId]}
          </div>
        </div>
      </div>
    </div>
  );
}
