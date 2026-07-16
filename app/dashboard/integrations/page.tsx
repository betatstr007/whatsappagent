import React from 'react';
import { ShoppingCart, LayoutDashboard, Link2, CheckCircle2, Search, ArrowRight, Wallet, CreditCard } from 'lucide-react';

const integrations = [
  {
    id: 1,
    name: 'Shopify',
    category: 'E-commerce',
    description: 'Sync customer data and automate order notifications via WhatsApp.',
    icon: ShoppingCart,
    status: 'connected',
    popular: true,
  },
  {
    id: 2,
    name: 'WooCommerce',
    category: 'E-commerce',
    description: 'Connect your WooCommerce store to send automated WhatsApp alerts.',
    icon: LayoutDashboard,
    status: 'available',
    popular: false,
  },
  {
    id: 3,
    name: 'HubSpot',
    category: 'CRM',
    description: 'Integrate WhatsApp messaging directly into your HubSpot workflows.',
    icon: Link2,
    status: 'available',
    popular: true,
  },
  {
    id: 4,
    name: 'Salesforce',
    category: 'CRM',
    description: 'Connect Salesforce to manage WhatsApp communications with leads.',
    icon: Link2,
    status: 'available',
    popular: false,
  },
  {
    id: 5,
    name: 'EasyPaisa',
    category: 'Payment Gateway',
    description: 'Accept payments directly in WhatsApp via EasyPaisa.',
    icon: Wallet,
    status: 'available',
    popular: true,
  },
  {
    id: 6,
    name: 'JazzCash',
    category: 'Payment Gateway',
    description: 'Receive instant JazzCash payments from your customers.',
    icon: Wallet,
    status: 'available',
    popular: true,
  },
  {
    id: 7,
    name: 'SadaPay',
    category: 'Payment Gateway',
    description: 'Seamless SadaPay integrations for modern businesses.',
    icon: CreditCard,
    status: 'available',
    popular: false,
  },
  {
    id: 8,
    name: 'NayaPay',
    category: 'Payment Gateway',
    description: 'Process NayaPay transactions securely inside your chatbots.',
    icon: CreditCard,
    status: 'available',
    popular: false,
  },
];

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-500">
              Integrations
            </h1>
            <p className="text-gray-400 mt-2">Connect ViralSpike with your favorite tools and platforms.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search integrations..." 
              className="bg-gray-900/50 border border-gray-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/50 transition-all placeholder:text-gray-600 w-full md:w-64"
            />
          </div>
        </div>

        {/* Integration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration) => (
            <div 
              key={integration.id} 
              className="group relative bg-gray-900/40 backdrop-blur-sm border border-gray-800/60 rounded-2xl p-6 hover:bg-gray-900/60 transition-all duration-300 hover:border-green-500/30 hover:shadow-[0_0_30px_-5px_rgba(34,197,94,0.1)]"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center border border-gray-700/50 group-hover:border-green-500/30 transition-colors">
                  <integration.icon className={`w-6 h-6 ${integration.status === 'connected' ? 'text-green-400' : 'text-gray-400 group-hover:text-green-400'} transition-colors`} />
                </div>
                {integration.status === 'connected' ? (
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Active
                  </span>
                ) : integration.popular ? (
                  <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                    Popular
                  </span>
                ) : null}
              </div>

              <div className="space-y-2 mb-6">
                <h3 className="text-xl font-semibold text-gray-100">{integration.name}</h3>
                <p className="text-sm text-gray-400 line-clamp-2">{integration.description}</p>
                <span className="inline-block text-xs font-medium text-gray-500 uppercase tracking-wider mt-2">
                  {integration.category}
                </span>
              </div>

              <button 
                className={`w-full py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition-all duration-300 ${
                  integration.status === 'connected'
                    ? 'bg-gray-800/50 text-gray-300 hover:bg-gray-800 hover:text-white border border-gray-700/50'
                    : 'bg-green-500 hover:bg-green-600 text-gray-950 shadow-[0_0_20px_-5px_rgba(34,197,94,0.4)]'
                }`}
              >
                {integration.status === 'connected' ? 'Configure' : 'Connect'}
                {integration.status !== 'connected' && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
