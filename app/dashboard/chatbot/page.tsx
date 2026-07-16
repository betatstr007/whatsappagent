'use client';

import { useState } from 'react';

type NodeType = 'trigger' | 'message' | 'menu' | 'input' | 'condition' | 'action' | 'human' | 'ai';

interface FlowNode {
  id: string;
  type: NodeType;
  label: string;
  text?: string;
  buttons?: string[];
  children?: string[];
  systemPrompt?: string;
}

const nodeTypeColors: Record<NodeType, { bg: string; border: string; icon: string }> = {
  trigger: { bg: 'bg-[#25D366]/10', border: 'border-[#25D366]/30', icon: '⚡' },
  message: { bg: 'bg-[#3B82F6]/10', border: 'border-[#3B82F6]/30', icon: '💬' },
  menu: { bg: 'bg-[#8B5CF6]/10', border: 'border-[#8B5CF6]/30', icon: '📋' },
  input: { bg: 'bg-[#F59E0B]/10', border: 'border-[#F59E0B]/30', icon: '⌨️' },
  condition: { bg: 'bg-[#EC4899]/10', border: 'border-[#EC4899]/30', icon: '🔀' },
  action: { bg: 'bg-[#06B6D4]/10', border: 'border-[#06B6D4]/30', icon: '⚙️' },
  human: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', icon: '👤' },
  ai: { bg: 'bg-[#9333EA]/10', border: 'border-[#9333EA]/30', icon: '🤖' },
};

const templates: Record<string, { label: string; emoji: string; nodes: FlowNode[]; branches: { id: string; label: string; color: string; nodes: FlowNode[] }[] }> = {
  restaurant: {
    label: 'Restaurant Bot',
    emoji: '🍽️',
    nodes: [
      { id: 'start', type: 'trigger', label: 'Welcome Message', text: 'Assalam O Alaikum! Welcome to Ahmad Restaurant 🍽️\nHow can we serve you today?', buttons: ['🍕 View Menu', '📦 Track Order', '📞 Contact Us'] },
      { id: 'menu', type: 'menu', label: 'Main Menu', text: 'Please choose an option:', buttons: ['🍕 View Menu / Order Now', '📦 Track Order', '📞 Contact Us'] },
    ],
    branches: [
      {
        id: 'order',
        label: '🍕 View Menu / Order Now',
        color: '#25D366',
        nodes: [
          { id: 'items', type: 'message', label: 'Select Items', text: 'Here\'s our menu:\n• Chicken Biryani - ₨ 450\n• Mutton Karahi - ₨ 850\n• BBQ Platter - ₨ 1200\n\nType the item name to order.' },
          { id: 'payment', type: 'input', label: 'Payment Method', text: 'How would you like to pay?', buttons: ['💳 EasyPaisa', '💳 JazzCash', '💵 Cash on Delivery'] },
          { id: 'confirm', type: 'action', label: 'Order Confirmed', text: '✅ Your order has been placed!\nEstimated delivery: 30-45 mins\nOrder #: {{order_id}}' },
        ]
      },
      {
        id: 'track',
        label: '📦 Track Order',
        color: '#3B82F6',
        nodes: [
          { id: 'order_id', type: 'input', label: 'Enter Order ID', text: 'Please enter your order ID (e.g. ORD-1234):' },
          { id: 'status', type: 'action', label: 'Status Update', text: '📦 Order #{{order_id}}\nStatus: Out for Delivery 🚴\nETA: 15 minutes' },
        ]
      },
      {
        id: 'contact',
        label: '📞 Contact Us',
        color: '#F59E0B',
        nodes: [
          { id: 'human', type: 'human', label: 'Human Agent', text: 'Connecting you to our support team...\nPlease wait a moment.' },
        ]
      },
    ]
  },
  medical: {
    label: 'Medical Bot',
    emoji: '🏥',
    nodes: [
      { id: 'start', type: 'trigger', label: 'Welcome Message', text: 'Welcome to City Medical Clinic! 🏥\nHow can we help you today?', buttons: ['📅 Book Appointment', '💊 Prescription Refill', '📞 Emergency'] },
      { id: 'menu', type: 'menu', label: 'Main Menu', text: 'Please select:', buttons: ['📅 Book Appointment', '💊 Prescription Refill', '📞 Emergency'] },
    ],
    branches: [
      {
        id: 'book',
        label: '📅 Book Appointment',
        color: '#25D366',
        nodes: [
          { id: 'doctor', type: 'menu', label: 'Select Doctor', text: 'Choose your doctor:', buttons: ['Dr. Ahmed (General)', 'Dr. Sara (Gynae)', 'Dr. Khalid (Cardio)'] },
          { id: 'date', type: 'input', label: 'Select Date', text: 'Please enter your preferred date (DD/MM/YYYY):' },
          { id: 'confirm_appt', type: 'action', label: 'Appointment Confirmed', text: '✅ Appointment confirmed!\nDoctor: {{doctor}}\nDate: {{date}}\nRef #: {{ref_id}}' },
        ]
      },
      {
        id: 'prescription',
        label: '💊 Prescription Refill',
        color: '#8B5CF6',
        nodes: [
          { id: 'upload', type: 'input', label: 'Upload Prescription', text: 'Please upload a photo of your prescription:' },
          { id: 'review', type: 'human', label: 'Pharmacist Review', text: 'A pharmacist will review your prescription shortly.' },
        ]
      },
      {
        id: 'emergency',
        label: '📞 Emergency',
        color: '#EF4444',
        nodes: [
          { id: 'emergency_human', type: 'human', label: 'Emergency Handler', text: '🚨 Emergency line: 042-111-234-567\nAmbulance: 1122' },
        ]
      },
    ]
  },
  realestate: {
    label: 'Real Estate Bot',
    emoji: '🏠',
    nodes: [
      { id: 'start', type: 'trigger', label: 'Welcome Message', text: 'Welcome to Lahore Properties! 🏠\nLooking for your dream home?', buttons: ['🔍 Browse Properties', '📞 Talk to Agent', '💰 Get Valuation'] },
      { id: 'menu', type: 'menu', label: 'Main Menu', text: 'How can we help?', buttons: ['🔍 Browse Properties', '📞 Talk to Agent', '💰 Get Valuation'] },
    ],
    branches: [
      {
        id: 'browse',
        label: '🔍 Browse Properties',
        color: '#25D366',
        nodes: [
          { id: 'type', type: 'menu', label: 'Property Type', text: 'What are you looking for?', buttons: ['🏠 House', '🏢 Apartment', '🏗️ Plot'] },
          { id: 'area', type: 'input', label: 'Enter Area (Marla)', text: 'Enter your preferred area in Marla (e.g. 5, 10, 20):' },
          { id: 'results', type: 'action', label: 'Show Listings', text: '🏠 Found 12 properties matching your criteria!\nTop match: 10 Marla house in DHA Phase 6 - PKR 3.5 Crore' },
        ]
      },
      {
        id: 'agent',
        label: '📞 Talk to Agent',
        color: '#3B82F6',
        nodes: [
          { id: 'agent_human', type: 'human', label: 'Connect to Agent', text: 'Connecting you with a property expert...' },
        ]
      },
      {
        id: 'valuation',
        label: '💰 Get Valuation',
        color: '#F59E0B',
        nodes: [
          { id: 'address', type: 'input', label: 'Enter Address', text: 'Please share the property address for valuation:' },
          { id: 'valuation_result', type: 'action', label: 'Valuation Report', text: '💰 Estimated value: PKR 2.8–3.2 Crore\nBased on current market trends.' },
        ]
      },
    ]
  },
  ai_assistant: {
    label: 'AI Sales Assistant',
    emoji: '🤖',
    nodes: [
      { id: 'start', type: 'trigger', label: 'Welcome Message', text: 'Hi! I am the AI Sales Assistant. 🤖\nHow can I help you discover our products?', buttons: ['🗣️ Chat with AI', '📞 Talk to Human'] },
      { id: 'menu', type: 'menu', label: 'Route Query', text: 'Select an option:', buttons: ['🗣️ Chat with AI', '📞 Talk to Human'] },
    ],
    branches: [
      {
        id: 'ai_chat',
        label: '🗣️ Chat with AI',
        color: '#9333EA',
        nodes: [
          { id: 'ai_node', type: 'ai', label: 'OpenAI Assistant', text: 'Connecting to AI...', systemPrompt: 'You are a helpful sales assistant. Answer questions about the product catalog.' },
        ]
      },
      {
        id: 'human',
        label: '📞 Talk to Human',
        color: '#F59E0B',
        nodes: [
          { id: 'human_handover', type: 'human', label: 'Support Team', text: 'Transferring you to a live agent...' },
        ]
      },
    ]
  }
};

const TEMPLATE_KEYS = ['restaurant', 'medical', 'realestate', 'ai_assistant'] as const;
type TemplateKey = typeof TEMPLATE_KEYS[number];

interface NodeCardProps {
  node: FlowNode;
  selected: boolean;
  onClick: () => void;
}

function NodeCard({ node, selected, onClick }: NodeCardProps) {
  const style = nodeTypeColors[node.type];
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${style.bg} ${style.border} ${selected ? 'ring-2 ring-[#25D366]/60 scale-[1.02]' : 'hover:scale-[1.01]'}`}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-sm">{style.icon}</span>
        <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">{node.type}</span>
      </div>
      <div className="text-sm font-semibold text-white">{node.label}</div>
      {node.text && (
        <div className="text-xs text-gray-500 mt-1 truncate">{node.text.split('\n')[0]}</div>
      )}
      {node.buttons && node.buttons.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {node.buttons.map((btn, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-gray-400">{btn}</span>
          ))}
        </div>
      )}
    </button>
  );
}

function ConnectorArrow() {
  return (
    <div className="flex flex-col items-center py-1">
      <div className="w-0.5 h-4 bg-white/20" />
      <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-white/20" />
    </div>
  );
}

export default function ChatbotPage() {
  const [activeTemplate, setActiveTemplate] = useState<TemplateKey>('restaurant');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('start');
  const [saving, setSaving] = useState(false);
  const [showNewBotModal, setShowNewBotModal] = useState(false);

  const tpl = templates[activeTemplate];

  // Find selected node from all nodes
  const allNodes: FlowNode[] = [
    ...tpl.nodes,
    ...tpl.branches.flatMap(b => b.nodes),
  ];
  const selectedNode = allNodes.find(n => n.id === selectedNodeId) ?? null;

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };

  return (
    <div className="h-[calc(100vh-65px)] flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-[#0D1117] flex-shrink-0">
        <div className="flex items-center gap-2">
          {TEMPLATE_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => { setActiveTemplate(key); setSelectedNodeId('start'); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTemplate === key ? 'bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <span>{templates[key].emoji}</span>
              <span className="hidden sm:block">{templates[key].label}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowNewBotModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-white/10 transition-colors"
          >
            <span>+</span>
            <span className="hidden sm:block">New Bot</span>
          </button>
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition-all ${saving ? 'bg-[#128C7E] text-white' : 'bg-[#25D366] text-black hover:bg-[#20BD5A]'}`}
          >
            {saving ? (
              <>
                <span className="animate-spin text-xs">⟳</span>
                <span>Saving...</span>
              </>
            ) : (
              <>
                <span>💾</span>
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Three Panel Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: Template Selector */}
        <div className="w-52 bg-[#0D1117] border-r border-white/5 flex flex-col overflow-y-auto scrollbar-hide flex-shrink-0">
          <div className="px-3 py-3 border-b border-white/5">
            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Bot Templates</p>
          </div>
          <div className="p-2 space-y-1">
            {[
              { key: 'restaurant', label: 'Restaurant Menu Bot', emoji: '🍽️', desc: 'Orders, menu, tracking' },
              { key: 'medical', label: 'Appointment Bot', emoji: '🏥', desc: 'Booking, prescriptions' },
              { key: 'realestate', label: 'Real Estate Bot', emoji: '🏠', desc: 'Browse listings, agents' },
              { key: 'leadgen', label: 'Lead Gen Bot', emoji: '🎯', desc: 'Capture & qualify leads' },
              { key: 'ai_assistant', label: 'AI Sales Assistant', emoji: '🤖', desc: 'NLP Conversational Bot' },
              { key: 'custom', label: 'Custom Bot', emoji: '🔧', desc: 'Build from scratch' },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => {
                  if (t.key === 'restaurant' || t.key === 'medical' || t.key === 'realestate' || t.key === 'ai_assistant') {
                    setActiveTemplate(t.key as TemplateKey);
                    setSelectedNodeId('start');
                  }
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all ${
                  activeTemplate === t.key && (t.key === 'restaurant' || t.key === 'medical' || t.key === 'realestate' || t.key === 'ai_assistant')
                    ? 'bg-[#25D366]/10 border border-[#25D366]/20'
                    : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{t.emoji}</span>
                  <div>
                    <div className="text-xs font-semibold text-white leading-snug">{t.label}</div>
                    <div className="text-[10px] text-gray-600">{t.desc}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* CENTER: Visual Flow Editor */}
        <div className="flex-1 bg-[#0B0F17] overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto">
            {/* Flow header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{tpl.emoji}</span>
              <div>
                <h2 className="text-lg font-bold text-white font-heading">{tpl.label}</h2>
                <p className="text-xs text-gray-500">Visual conversation flow</p>
              </div>
              <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#25D366]/5 border border-[#25D366]/15">
                <div className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-xs text-[#25D366] font-medium">Active</span>
              </div>
            </div>

            {/* Root Nodes */}
            <div className="flex flex-col items-center">
              {tpl.nodes.map((node, i) => (
                <div key={node.id} className="w-full max-w-md">
                  <NodeCard
                    node={node}
                    selected={selectedNodeId === node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                  />
                  {i < tpl.nodes.length - 1 && <ConnectorArrow />}
                </div>
              ))}

              {/* Branch arrows */}
              <div className="my-3 flex flex-col items-center">
                <div className="w-0.5 h-4 bg-white/20" />
                <div className="flex items-center gap-0">
                  {tpl.branches.map((_, i) => (
                    <div key={i} className="flex items-center">
                      {i > 0 && <div className="w-20 h-0.5 bg-white/10" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Branches side-by-side */}
              <div className="grid grid-cols-3 gap-4 w-full">
                {tpl.branches.map((branch) => (
                  <div key={branch.id} className="flex flex-col items-center">
                    {/* Branch label */}
                    <div
                      className="mb-3 px-3 py-1.5 rounded-xl text-xs font-bold text-center w-full"
                      style={{ background: `${branch.color}15`, color: branch.color, border: `1px solid ${branch.color}30` }}
                    >
                      {branch.label}
                    </div>
                    <div className="w-0.5 h-3 bg-white/15" />

                    {/* Branch nodes */}
                    <div className="space-y-2 w-full">
                      {branch.nodes.map((node, ni) => (
                        <div key={node.id} className="flex flex-col items-center w-full">
                          <NodeCard
                            node={node}
                            selected={selectedNodeId === node.id}
                            onClick={() => setSelectedNodeId(node.id)}
                          />
                          {ni < branch.nodes.length - 1 && (
                            <div className="w-0.5 h-3 bg-white/15 my-1" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Node button */}
            <div className="flex justify-center mt-8">
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-dashed border-white/20 text-gray-500 text-sm hover:border-[#25D366]/40 hover:text-[#25D366] transition-colors">
                <span>+</span>
                <span>Add Node</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Node Editor Panel */}
        <div className="w-72 bg-[#0D1117] border-l border-white/5 flex flex-col overflow-y-auto scrollbar-hide flex-shrink-0">
          <div className="px-4 py-3 border-b border-white/5">
            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Node Editor</p>
            {selectedNode && (
              <p className="text-xs text-[#25D366] mt-0.5 font-medium">{selectedNode.label}</p>
            )}
          </div>

          {selectedNode ? (
            <div className="p-4 space-y-4">
              {/* Node Type */}
              <div>
                <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mb-1.5">Node Type</label>
                <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold ${nodeTypeColors[selectedNode.type].bg} ${nodeTypeColors[selectedNode.type].border} border`}>
                  <span>{nodeTypeColors[selectedNode.type].icon}</span>
                  <span className="text-white capitalize">{selectedNode.type}</span>
                </div>
              </div>

              {/* Node Label */}
              <div>
                <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mb-1.5">Node Label</label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#25D366]/40"
                  defaultValue={selectedNode.label}
                />
              </div>

              {/* Message Text */}
              <div>
                <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mb-1.5">Message Text</label>
                <textarea
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#25D366]/40 resize-none leading-relaxed"
                  defaultValue={selectedNode.text ?? ''}
                />
                <p className="text-[10px] text-gray-600 mt-1">Use {'{{variable}}'} for dynamic content</p>
              </div>

              {/* Quick Reply Buttons */}
              {selectedNode.buttons && selectedNode.type !== 'ai' && (
                <div>
                  <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mb-1.5">Quick Reply Buttons</label>
                  <div className="space-y-1.5">
                    {selectedNode.buttons.map((btn, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input
                          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#25D366]/40"
                          defaultValue={btn}
                        />
                        <button className="text-gray-600 hover:text-red-400 text-xs">✕</button>
                      </div>
                    ))}
                    <button className="w-full py-1.5 rounded-lg border border-dashed border-white/10 text-xs text-gray-600 hover:border-[#25D366]/30 hover:text-[#25D366] transition-colors">
                      + Add Button
                    </button>
                  </div>
                </div>
              )}

              {/* AI Settings */}
              {selectedNode.type === 'ai' && (
                <div>
                  <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mb-1.5">System Prompt (LLM Instruction)</label>
                  <textarea
                    rows={6}
                    className="w-full bg-[#9333EA]/5 border border-[#9333EA]/30 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#9333EA] resize-none leading-relaxed"
                    defaultValue={selectedNode.systemPrompt ?? 'You are a helpful assistant.'}
                  />
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-medium">Model</span>
                    <select className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:outline-none">
                      <option>GPT-4o</option>
                      <option>Claude 3.5 Sonnet</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Add Media */}
              <div>
                <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mb-1.5">Add Media</label>
                <div className="grid grid-cols-3 gap-2">
                  {['🖼️ Image', '📹 Video', '📄 PDF'].map((m) => (
                    <button key={m} className="flex flex-col items-center gap-1 py-2 rounded-xl bg-white/5 border border-white/8 hover:bg-white/10 transition-colors">
                      <span className="text-base">{m.split(' ')[0]}</span>
                      <span className="text-[10px] text-gray-500">{m.split(' ')[1]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Next Action */}
              <div>
                <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mb-1.5">On Failure Action</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#25D366]/40">
                  <option value="retry">Ask Again</option>
                  <option value="human">Transfer to Human</option>
                  <option value="end">End Conversation</option>
                </select>
              </div>

              <button className="w-full py-2.5 rounded-xl bg-[#25D366] text-black text-xs font-bold hover:bg-[#20BD5A] transition-colors">
                Apply Changes
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center flex-1 p-6 text-center">
              <span className="text-3xl mb-3">🖱️</span>
              <p className="text-xs text-gray-500">Click any node to edit its properties</p>
            </div>
          )}
        </div>
      </div>

      {/* New Bot Modal */}
      {showNewBotModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowNewBotModal(false)} />
          <div className="relative w-full max-w-md bg-[#141A26] border border-white/10 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-white font-heading">Create New Bot</h2>
              <button onClick={() => setShowNewBotModal(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-400 block mb-1.5">Bot Name</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#25D366]/40" placeholder="e.g. My Store Bot" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-400 block mb-1.5">Start from Template</label>
                <div className="grid grid-cols-2 gap-2">
                  {[{ e: '🍽️', l: 'Restaurant' }, { e: '🏥', l: 'Medical' }, { e: '🏠', l: 'Real Estate' }, { e: '🔧', l: 'Custom' }].map((t) => (
                    <button key={t.l} className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-white/8 hover:border-[#25D366]/30 hover:bg-[#25D366]/5 transition-all">
                      <span>{t.e}</span>
                      <span className="text-sm text-gray-300">{t.l}</span>
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={() => setShowNewBotModal(false)} className="w-full py-2.5 rounded-xl bg-[#25D366] text-black font-bold text-sm mt-2">
                Create Bot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
