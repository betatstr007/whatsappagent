import React from 'react';
import { Key, Copy, RefreshCw, Trash2, Eye, EyeOff, Plus, Webhook, Activity } from 'lucide-react';

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-500">
            Developer Settings
          </h1>
          <p className="text-gray-400 mt-2">Manage API keys, webhooks, and integrations for custom development.</p>
        </div>

        {/* API Keys Section */}
        <section className="bg-gray-900/40 backdrop-blur-md border border-gray-800/60 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <h2 className="text-xl font-semibold flex items-center gap-2 text-gray-100">
                <Key className="w-5 h-5 text-green-400" />
                API Keys
              </h2>
              <p className="text-sm text-gray-400 mt-1">Use these keys to authenticate API requests.</p>
            </div>
            <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-gray-950 px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-[0_0_20px_-5px_rgba(34,197,94,0.4)]">
              <Plus className="w-4 h-4" />
              Generate New Key
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-sm text-gray-500">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Token</th>
                  <th className="pb-3 font-medium">Created</th>
                  <th className="pb-3 font-medium">Last Used</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-800/50 group hover:bg-gray-800/20 transition-colors">
                  <td className="py-4 font-medium text-gray-300">Production Key</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2 font-mono text-gray-400 bg-gray-950 px-3 py-1.5 rounded-md border border-gray-800 w-fit">
                      sk_live_...9f2a
                      <button className="text-gray-500 hover:text-gray-300 transition-colors">
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="py-4 text-gray-500">Oct 12, 2023</td>
                  <td className="py-4 text-gray-500">2 mins ago</td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-3">
                      <button className="text-gray-500 hover:text-green-400 transition-colors" title="Regenerate">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button className="text-gray-500 hover:text-red-400 transition-colors" title="Revoke">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="group hover:bg-gray-800/20 transition-colors">
                  <td className="py-4 font-medium text-gray-300">Development Key</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2 font-mono text-gray-400 bg-gray-950 px-3 py-1.5 rounded-md border border-gray-800 w-fit">
                      sk_test_...3b8d
                      <button className="text-gray-500 hover:text-gray-300 transition-colors">
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="py-4 text-gray-500">Nov 01, 2023</td>
                  <td className="py-4 text-gray-500">Never</td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-3">
                      <button className="text-gray-500 hover:text-green-400 transition-colors" title="Regenerate">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button className="text-gray-500 hover:text-red-400 transition-colors" title="Revoke">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Webhooks Section */}
        <section className="bg-gray-900/40 backdrop-blur-md border border-gray-800/60 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <h2 className="text-xl font-semibold flex items-center gap-2 text-gray-100">
                <Webhook className="w-5 h-5 text-blue-400" />
                Webhooks
              </h2>
              <p className="text-sm text-gray-400 mt-1">Receive real-time HTTP requests when events occur.</p>
            </div>
            <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-200 px-4 py-2 rounded-lg text-sm font-medium border border-gray-700 transition-colors">
              <Plus className="w-4 h-4" />
              Add Endpoint
            </button>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-950/50 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-500/10 text-green-400 text-xs font-semibold border border-green-500/20">
                    <Activity className="w-3 h-3" /> Active
                  </span>
                  <span className="text-sm font-mono text-gray-300">https://api.yourdomain.com/webhooks/whatsapp</span>
                </div>
                <div className="flex gap-2">
                  <button className="text-sm text-gray-400 hover:text-white transition-colors">Edit</button>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>Events: <span className="text-gray-300">message.received, message.status</span></span>
                <span>•</span>
                <span>Last payload: 5 mins ago</span>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
