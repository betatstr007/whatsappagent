"use client";

import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  MoreVertical, 
  CheckCircle, 
  XCircle, 
  TrendingUp, 
  Activity,
  UserPlus
} from 'lucide-react';

export default function AgentsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const stats = [
    { label: "Total Agents", value: "142", trend: "+12%", icon: Users },
    { label: "Active Now", value: "89", trend: "+5%", icon: Activity },
    { label: "New This Month", value: "24", trend: "+18%", icon: UserPlus },
    { label: "Avg. Performance", value: "94%", trend: "+2%", icon: TrendingUp },
  ];

  const agents = [
    { id: 1, name: "Aarav Singh", location: "Ludhiana", status: "Active", clients: 45, mrr: "₹45,000", lastActive: "2 mins ago" },
    { id: 2, name: "Priya Sharma", location: "Chandigarh", status: "Active", clients: 38, mrr: "₹38,000", lastActive: "5 mins ago" },
    { id: 3, name: "Rahul Verma", location: "Amritsar", status: "Inactive", clients: 12, mrr: "₹12,000", lastActive: "2 days ago" },
    { id: 4, name: "Simran Kaur", location: "Jalandhar", status: "Active", clients: 52, mrr: "₹52,000", lastActive: "Just now" },
    { id: 5, name: "Vikram Malhotra", location: "Patiala", status: "Active", clients: 29, mrr: "₹29,000", lastActive: "1 hour ago" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Agent Directory</h1>
            <p className="text-gray-400 mt-1">Manage and monitor your Punjab field agents.</p>
          </div>
          <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            <Plus className="w-5 h-5" />
            Add New Agent
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                    <h3 className="text-2xl font-bold text-white mt-2">{stat.value}</h3>
                  </div>
                  <div className="p-3 bg-emerald-500/10 rounded-lg">
                    <Icon className="w-6 h-6 text-emerald-500" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <span className="text-emerald-500 font-medium">{stat.trend}</span>
                  <span className="text-gray-500 ml-2">vs last month</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-900 p-4 rounded-xl border border-gray-800">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search agents by name or location..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select className="bg-gray-950 border border-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-emerald-500">
              <option>All Locations</option>
              <option>Ludhiana</option>
              <option>Chandigarh</option>
              <option>Amritsar</option>
            </select>
            <select className="bg-gray-950 border border-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-emerald-500">
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800 bg-gray-900/50">
                  <th className="px-6 py-4 text-sm font-medium text-gray-400">Agent</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400">Location</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400">Clients</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400">MRR Gen.</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400">Last Active</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {agents.map((agent) => (
                  <tr key={agent.id} className="hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">
                          {agent.name.charAt(0)}
                        </div>
                        <span className="font-medium text-white">{agent.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{agent.location}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        agent.status === 'Active' 
                          ? 'bg-emerald-500/10 text-emerald-400' 
                          : 'bg-red-500/10 text-red-400'
                      }`}>
                        {agent.status === 'Active' ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {agent.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{agent.clients}</td>
                    <td className="px-6 py-4 text-emerald-400 font-medium">{agent.mrr}</td>
                    <td className="px-6 py-4 text-gray-500 text-sm">{agent.lastActive}</td>
                    <td className="px-6 py-4">
                      <button className="text-gray-500 hover:text-white transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
