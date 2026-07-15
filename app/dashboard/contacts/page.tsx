import React from 'react';
import { Search, Plus, Filter, MoreHorizontal, User, Mail, Phone, Tag } from 'lucide-react';

export default function ContactsPage() {
  const contacts = [
    { id: 1, name: 'Eleanor Pena', phone: '+1 (555) 019-283', email: 'eleanor@example.com', tags: ['VIP', 'Customer'], status: 'Active' },
    { id: 2, name: 'Guy Hawkins', phone: '+1 (555) 012-345', email: 'guy@example.com', tags: ['Lead'], status: 'Inactive' },
    { id: 3, name: 'Brooklyn Simmons', phone: '+1 (555) 016-789', email: 'brooklyn@example.com', tags: ['Customer'], status: 'Active' },
    { id: 4, name: 'Jacob Jones', phone: '+1 (555) 014-567', email: 'jacob@example.com', tags: ['Partner', 'VIP'], status: 'Active' },
    { id: 5, name: 'Darrell Steward', phone: '+1 (555) 011-222', email: 'darrell@example.com', tags: ['Lead'], status: 'Active' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto text-gray-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Contacts</h1>
          <p className="text-gray-400">Manage your audience and segments</p>
        </div>
        <button className="bg-[#25D366] hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-green-900/20">
          <Plus className="w-5 h-5" />
          <span className="font-medium">Add Contact</span>
        </button>
      </div>

      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden shadow-sm shadow-black/50">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-900/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
            <input
              type="text"
              placeholder="Search contacts by name, phone, or email"
              className="w-full bg-gray-950 border border-gray-700 text-gray-100 pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-[#25D366] transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 text-gray-400 hover:text-white px-4 py-2 rounded-lg border border-gray-700 bg-gray-950 transition-colors w-full sm:w-auto">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-950/50 text-gray-400 text-sm border-b border-gray-800">
                <th className="p-4 font-medium pl-6">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-gray-700 bg-gray-800 text-[#25D366] focus:ring-[#25D366]/20" />
                  </div>
                </th>
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Contact Info</th>
                <th className="p-4 font-medium">Tags</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {contacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-gray-800/30 transition-colors group">
                  <td className="p-4 pl-6">
                    <input type="checkbox" className="rounded border-gray-700 bg-gray-800 text-[#25D366] focus:ring-[#25D366]/20" />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-[#25D366] font-medium border border-gray-700 group-hover:border-[#25D366]/50 transition-colors">
                        {contact.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-200">{contact.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Phone className="w-3.5 h-3.5 text-gray-500" />
                        {contact.phone}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Mail className="w-3.5 h-3.5" />
                        {contact.email}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {contact.tags.map((tag, idx) => (
                        <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                      contact.status === 'Active' 
                        ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                        : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${contact.status === 'Active' ? 'bg-green-400' : 'bg-gray-400'}`}></span>
                      {contact.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button className="text-gray-500 hover:text-gray-300 transition-colors p-2 rounded-lg hover:bg-gray-800">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination placeholder */}
        <div className="p-4 border-t border-gray-800 flex justify-between items-center text-sm text-gray-400 bg-gray-900/50">
          <span>Showing 1 to 5 of 42 entries</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors disabled:opacity-50">Prev</button>
            <button className="px-3 py-1 rounded bg-[#25D366] text-white hover:bg-green-600 transition-colors">1</button>
            <button className="px-3 py-1 rounded border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors">2</button>
            <button className="px-3 py-1 rounded border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors">3</button>
            <button className="px-3 py-1 rounded border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
