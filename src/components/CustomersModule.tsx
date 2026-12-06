import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Plus, Crown, DollarSign, Phone, Mail } from 'lucide-react';
import { Customer } from '../types';

export const CustomersModule: React.FC = () => {
  const { customers, addCustomer } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState<Customer['tier']>('Regular');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    addCustomer({ name, phone, email, tier, notes });
    setShowModal(false);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <div>
          <h2 className="text-xl font-extrabold text-zinc-100 flex items-center space-x-2">
            <Users className="w-6 h-6 text-amber-400" />
            <span>Customer Profiles & Credit Management</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Manage VIP clients, contact history, loyalty tiers, and outstanding credit sale balances.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-amber-500/20 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Customer</span>
        </button>
      </div>

      {/* Customers Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950 text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
                <th className="p-4">Customer Name</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4">Loyalty Tier</th>
                <th className="p-4">Total Spent</th>
                <th className="p-4">Credit Balance Due</th>
                <th className="p-4">Notes / Fittings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-xs">
              {customers.map(c => (
                <tr key={c.id} className="hover:bg-zinc-800/50 transition">
                  <td className="p-4 font-bold text-zinc-100">{c.name}</td>
                  <td className="p-4 space-y-0.5 text-zinc-400">
                    <div className="flex items-center space-x-1.5"><Phone className="w-3 h-3 text-zinc-500" /><span>{c.phone}</span></div>
                    <div className="flex items-center space-x-1.5"><Mail className="w-3 h-3 text-zinc-500" /><span>{c.email}</span></div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      c.tier === 'VIP' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
                      c.tier === 'Gold' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30' :
                      'bg-zinc-800 text-zinc-300'
                    }`}>
                      {c.tier}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-emerald-400">{c.totalSpent.toLocaleString()} MAD</td>
                  <td className="p-4 font-extrabold text-amber-400">
                    {c.creditBalance > 0 ? `${c.creditBalance.toLocaleString()} MAD` : '0.00 MAD'}
                  </td>
                  <td className="p-4 text-zinc-400 italic max-w-xs">{c.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Customer Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 mb-4">Register New Customer</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-zinc-400 block mb-1">Customer Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Princess Lalla Soumia"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    placeholder="+212 6..."
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Loyalty Tier</label>
                  <select
                    value={tier}
                    onChange={e => setTier(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="VIP">VIP</option>
                    <option value="Gold">Gold</option>
                    <option value="Regular">Regular</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-zinc-400 block mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="customer@domain.ma"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-400 block mb-1">Fitting & Preference Notes</label>
                <textarea
                  placeholder="Tailoring requirements..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500 h-20"
                ></textarea>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold py-2.5 rounded-xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-bold py-2.5 rounded-xl text-xs transition shadow-lg shadow-amber-500/20"
                >
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
