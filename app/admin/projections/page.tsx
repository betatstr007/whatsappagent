"use client";

import React, { useState } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  IndianRupee, 
  Users, 
  MapPin,
  ArrowRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export default function ProjectionsPage() {
  const [agents, setAgents] = useState(50);
  const [clientsPerAgent, setClientsPerAgent] = useState(20);
  const [subscriptionFee, setSubscriptionFee] = useState(1000);
  const [retentionRate, setRetentionRate] = useState(90);

  // Calculations
  const totalClients = agents * clientsPerAgent;
  const monthlyRevenue = totalClients * subscriptionFee;
  const annualRevenue = monthlyRevenue * 12;

  // Generate projection data based on inputs
  const generateProjectionData = () => {
    const data = [];
    let currentClients = totalClients;
    let currentMRR = monthlyRevenue;

    for (let month = 1; month <= 12; month++) {
      data.push({
        name: `Month ${month}`,
        MRR: currentMRR,
        Clients: currentClients,
      });
      // Simple projection: add 10% new clients, apply retention rate
      currentClients = Math.floor(currentClients * 1.1 * (retentionRate / 100));
      currentMRR = currentClients * subscriptionFee;
    }
    return data;
  };

  const chartData = generateProjectionData();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/20 rounded-lg">
                <Calculator className="w-6 h-6 text-emerald-500" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white">Punjab Expansion Calculator</h1>
            </div>
            <p className="text-gray-400 mt-2 ml-11">Interactive MRR projections and scaling model.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Controls Section */}
          <div className="lg:col-span-1 space-y-6 bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-6 border-b border-gray-800 pb-4">Growth Variables</h2>
            
            {/* Slider 1: Agents */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-500" /> Field Agents
                </label>
                <span className="text-white font-semibold bg-gray-800 px-3 py-1 rounded-md">{agents}</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="500" 
                value={agents} 
                onChange={(e) => setAgents(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>10</span>
                <span>500</span>
              </div>
            </div>

            {/* Slider 2: Clients per Agent */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-500" /> Clients / Agent
                </label>
                <span className="text-white font-semibold bg-gray-800 px-3 py-1 rounded-md">{clientsPerAgent}</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="100" 
                value={clientsPerAgent} 
                onChange={(e) => setClientsPerAgent(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>5</span>
                <span>100</span>
              </div>
            </div>

            {/* Slider 3: Subscription Fee */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <IndianRupee className="w-4 h-4 text-emerald-500" /> Subscription Fee (₹)
                </label>
                <span className="text-white font-semibold bg-gray-800 px-3 py-1 rounded-md">₹{subscriptionFee}</span>
              </div>
              <input 
                type="range" 
                min="500" 
                max="5000" 
                step="100"
                value={subscriptionFee} 
                onChange={(e) => setSubscriptionFee(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>₹500</span>
                <span>₹5,000</span>
              </div>
            </div>

            {/* Slider 4: Retention Rate */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-500" /> Retention Rate (%)
                </label>
                <span className="text-white font-semibold bg-gray-800 px-3 py-1 rounded-md">{retentionRate}%</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="100" 
                value={retentionRate} 
                onChange={(e) => setRetentionRate(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

          </div>

          {/* Results & Chart Section */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Top Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-emerald-900/40 to-gray-900 border border-emerald-500/20 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <IndianRupee className="w-16 h-16" />
                </div>
                <p className="text-emerald-400 text-sm font-medium mb-1">Monthly Recurring Revenue</p>
                <h3 className="text-3xl font-bold text-white">₹{(monthlyRevenue).toLocaleString('en-IN')}</h3>
              </div>
              
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <p className="text-gray-400 text-sm font-medium mb-1">Total Active Clients</p>
                <h3 className="text-3xl font-bold text-white">{(totalClients).toLocaleString('en-IN')}</h3>
              </div>
              
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <p className="text-gray-400 text-sm font-medium mb-1">Annual Run Rate (ARR)</p>
                <h3 className="text-3xl font-bold text-white">₹{(annualRevenue).toLocaleString('en-IN')}</h3>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg h-[400px] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-white">12-Month MRR Projection</h2>
                <button className="flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
                  Export Report <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex-1 w-full h-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorMRR" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#6b7280" 
                      fontSize={12} 
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#6b7280" 
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2937', borderRadius: '0.5rem', color: '#f3f4f6' }}
                      itemStyle={{ color: '#10b981' }}
                      formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'MRR']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="MRR" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorMRR)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
