import React from 'react';
import { Search, MoreVertical, LogIn, Plus } from 'lucide-react';

export default function AgencyClients() {
  const clients = [
    { id: 1, name: 'Acme Corp', number: '+1 (555) 123-4567', bots: 3, credits: '45,000', status: 'Active' },
    { id: 2, name: 'Global Tech', number: '+44 20 7123 4567', bots: 5, credits: '120,000', status: 'Active' },
    { id: 3, name: 'Local Shop', number: '+1 (555) 987-6543', bots: 1, credits: '2,500', status: 'Warning' },
    { id: 4, name: 'Startup Inc', number: '+61 2 1234 5678', bots: 2, credits: '15,000', status: 'Active' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold text-white">Sub-Accounts</h1>
            <p className="text-gray-400 mt-2">Manage your client accounts and their WhatsApp bots.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-green-900/20">
            <Plus size={20} />
            <span>New Client</span>
        </button>
      </header>

      {/* Actions Bar */}
      <div className="flex items-center gap-4 bg-gray-900/40 backdrop-blur-xl border border-gray-800 p-4 rounded-2xl">
        <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
                type="text" 
                placeholder="Search clients by name or number..." 
                className="w-full bg-gray-800/50 border border-gray-700 text-gray-200 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-green-500 focus:bg-gray-800 transition-all"
            />
        </div>
      </div>

      {/* Clients Table */}
      <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-gray-800/50 border-b border-gray-800 text-gray-400 text-sm">
                    <tr>
                        <th className="px-6 py-4 font-medium">Client Name</th>
                        <th className="px-6 py-4 font-medium">WhatsApp Number</th>
                        <th className="px-6 py-4 font-medium">Active Bots</th>
                        <th className="px-6 py-4 font-medium">Credit Balance</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                    {clients.map((client) => (
                        <tr key={client.id} className="hover:bg-gray-800/20 transition-colors">
                            <td className="px-6 py-4">
                                <div className="font-medium text-white">{client.name}</div>
                            </td>
                            <td className="px-6 py-4 text-gray-300">{client.number}</td>
                            <td className="px-6 py-4 text-gray-300">{client.bots}</td>
                            <td className="px-6 py-4 font-medium text-gray-300">{client.credits}</td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                    client.status === 'Active' 
                                    ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                }`}>
                                    {client.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-3">
                                    <button className="flex items-center gap-1.5 text-sm text-green-400 hover:text-green-300 font-medium transition-colors bg-green-500/10 hover:bg-green-500/20 px-3 py-1.5 rounded-lg">
                                        <LogIn size={16} />
                                        <span>Login as Client</span>
                                    </button>
                                    <button className="p-1.5 text-gray-500 hover:text-gray-300 transition-colors">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}
