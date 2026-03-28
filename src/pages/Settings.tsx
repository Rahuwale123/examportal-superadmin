import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, CreditCard, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Settings saved successfully");
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-w-5xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Settings</h1>
        <p className="text-sm text-zinc-500 mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 shrink-0">
          <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1 overflow-x-auto pb-2 md:pb-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isActive 
                      ? 'bg-zinc-100 text-zinc-900' 
                      : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 mr-3 ${isActive ? 'text-zinc-900' : 'text-zinc-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
          {activeTab === 'profile' && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Profile Information</h2>
              <form onSubmit={handleSave} className="space-y-6">
                <div className="flex items-center space-x-6">
                  <div className="w-20 h-20 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center overflow-hidden">
                    <User className="w-8 h-8 text-zinc-400" />
                  </div>
                  <div>
                    <button type="button" className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors">
                      Change Avatar
                    </button>
                    <p className="text-xs text-zinc-500 mt-2">JPG, GIF or PNG. 1MB max.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">First Name</label>
                    <input type="text" defaultValue="Admin" className="w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Last Name</label>
                    <input type="text" defaultValue="User" className="w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Email Address</label>
                    <input type="email" defaultValue="admin@proctorai.com" className="w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Company</label>
                    <input type="text" defaultValue="ProctorAI Inc." className="w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all" />
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex justify-end">
                  <button type="submit" className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Notification Preferences</h2>
              <div className="space-y-6">
                {[
                  { title: 'New Client Registrations', desc: 'Receive an email when a new client registers.' },
                  { title: 'Exam Flag Alerts', desc: 'Get notified immediately when an exam is flagged for review.' },
                  { title: 'Weekly Reports', desc: 'Receive a weekly summary of platform usage and metrics.' },
                  { title: 'System Updates', desc: 'Stay informed about new features and scheduled maintenance.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-zinc-900">{item.title}</h4>
                      <p className="text-sm text-zinc-500">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked={i < 2} />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-zinc-900"></div>
                    </label>
                  </div>
                ))}
                <div className="pt-6 border-t border-zinc-100 flex justify-end">
                  <button onClick={handleSave} className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm">
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Security Settings</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-medium text-zinc-900 mb-4">Change Password</h3>
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Current Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all" />
                    </div>
                    <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors">
                      Update Password
                    </button>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-zinc-100">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-zinc-900">Two-Factor Authentication</h4>
                      <p className="text-sm text-zinc-500 mt-1">Add an extra layer of security to your account.</p>
                    </div>
                    <button className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm">
                      Enable 2FA
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Billing & Plan</h2>
              <div className="space-y-6">
                <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-900 text-white mb-2">
                        Enterprise Plan
                      </span>
                      <h3 className="text-xl font-bold text-zinc-900">$499 <span className="text-sm font-normal text-zinc-500">/ month</span></h3>
                    </div>
                    <button className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors">
                      Change Plan
                    </button>
                  </div>
                  <p className="text-sm text-zinc-600">Your next billing date is <span className="font-medium text-zinc-900">Nov 1, 2023</span>.</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-zinc-900 mb-4">Payment Method</h3>
                  <div className="flex items-center justify-between p-4 border border-zinc-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-8 bg-zinc-100 rounded flex items-center justify-center border border-zinc-200">
                        <span className="text-xs font-bold text-zinc-600">VISA</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-zinc-900">Visa ending in 4242</p>
                        <p className="text-xs text-zinc-500">Expires 12/24</p>
                      </div>
                    </div>
                    <button className="text-sm font-medium text-zinc-600 hover:text-zinc-900">Edit</button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-zinc-900 mb-4">Billing History</h3>
                  <div className="border border-zinc-200 rounded-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-zinc-200">
                      <thead className="bg-zinc-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Date</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Amount</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Status</th>
                          <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">Invoice</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-zinc-200">
                        {[
                          { date: 'Oct 1, 2023', amount: '$499.00', status: 'Paid' },
                          { date: 'Sep 1, 2023', amount: '$499.00', status: 'Paid' },
                          { date: 'Aug 1, 2023', amount: '$499.00', status: 'Paid' },
                        ].map((invoice, i) => (
                          <tr key={i}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-zinc-900">{invoice.date}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-zinc-600">{invoice.amount}</td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">
                                {invoice.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                              <button className="text-zinc-600 hover:text-zinc-900">Download</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
