import React from 'react';
import { Check, CreditCard, Shield, Zap, Receipt, ArrowRight } from 'lucide-react';

export default function BillingPage() {
  const plans = [
    {
      name: 'Starter',
      price: '$29',
      interval: '/month',
      description: 'Perfect for small businesses starting with WhatsApp marketing.',
      features: ['Up to 1,000 messages/mo', 'Basic analytics', '1 Team member', 'Standard support'],
      buttonText: 'Current Plan',
      isCurrent: true,
      popular: false,
    },
    {
      name: 'Professional',
      price: '$79',
      interval: '/month',
      description: 'Ideal for growing teams needing advanced automation features.',
      features: ['Up to 10,000 messages/mo', 'Advanced analytics & reports', '5 Team members', 'Priority support', 'Custom templates'],
      buttonText: 'Upgrade to Pro',
      isCurrent: false,
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$199',
      interval: '/month',
      description: 'High-volume messaging and dedicated support for large teams.',
      features: ['Unlimited messages', 'Custom integrations', 'Unlimited team members', '24/7 Phone support', 'Dedicated account manager'],
      buttonText: 'Contact Sales',
      isCurrent: false,
      popular: false,
    }
  ];

  const invoices = [
    { id: 'INV-2023-001', date: 'Oct 1, 2023', amount: '$29.00', status: 'Paid' },
    { id: 'INV-2023-002', date: 'Nov 1, 2023', amount: '$29.00', status: 'Paid' },
    { id: 'INV-2023-003', date: 'Dec 1, 2023', amount: '$29.00', status: 'Paid' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto text-gray-100">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Billing & Plans</h1>
        <p className="text-gray-400">Manage your subscription and billing details</p>
      </div>

      {/* Current Usage Overview */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8 flex flex-col md:flex-row gap-6 items-center justify-between shadow-sm shadow-black/50">
        <div className="flex-1 w-full">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-[#25D366]" />
            <h2 className="text-lg font-semibold text-white">Starter Plan</h2>
            <span className="bg-green-500/10 text-green-400 border border-green-500/20 text-xs px-2 py-0.5 rounded-full font-medium ml-2">Active</span>
          </div>
          <p className="text-gray-400 text-sm mb-4">Your next billing date is January 1, 2024</p>
          
          <div className="w-full max-w-md">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Message Usage</span>
              <span className="text-white font-medium">850 / 1,000</span>
            </div>
            <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-[#25D366] rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">You have used 85% of your monthly quota.</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button className="px-4 py-2 border border-gray-700 hover:bg-gray-800 text-white rounded-lg transition-colors font-medium">
            Cancel Plan
          </button>
          <button className="px-4 py-2 bg-[#25D366] hover:bg-green-600 text-white rounded-lg transition-colors font-medium shadow-lg shadow-green-900/20">
            Manage Payment Info
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <h2 className="text-xl font-bold text-white mb-6">Available Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {plans.map((plan, index) => (
          <div key={index} className={`bg-gray-900 border rounded-xl p-6 relative flex flex-col ${plan.popular ? 'border-[#25D366] shadow-lg shadow-green-900/10' : 'border-gray-800'}`}>
            {plan.popular && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span className="bg-[#25D366] text-gray-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              </div>
            )}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm h-10">{plan.description}</p>
            </div>
            <div className="mb-6 flex items-baseline">
              <span className="text-4xl font-extrabold text-white">{plan.price}</span>
              <span className="text-gray-500 ml-1">{plan.interval}</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1 text-sm text-gray-300">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <Check className="w-5 h-5 text-[#25D366] mr-3 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button 
              className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                plan.isCurrent 
                  ? 'bg-gray-800 text-white border border-gray-700 cursor-default' 
                  : plan.popular
                    ? 'bg-[#25D366] hover:bg-green-600 text-white shadow-lg shadow-green-900/20'
                    : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'
              }`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* Billing History */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm shadow-black/50">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-gray-400" />
            <h2 className="text-lg font-semibold text-white">Billing History</h2>
          </div>
          <button className="text-sm text-[#25D366] hover:text-green-400 font-medium">Download All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-950/50 text-gray-400 text-sm border-b border-gray-800">
                <th className="p-4 pl-6 font-medium">Invoice ID</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 pr-6 font-medium text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {invoices.map((invoice, idx) => (
                <tr key={idx} className="hover:bg-gray-800/30 transition-colors">
                  <td className="p-4 pl-6 text-white font-medium">{invoice.id}</td>
                  <td className="p-4 text-gray-300">{invoice.date}</td>
                  <td className="p-4 text-gray-300">{invoice.amount}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button className="text-gray-400 hover:text-white transition-colors">
                      <ArrowRight className="w-5 h-5 ml-auto" />
                    </button>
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
