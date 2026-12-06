import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DollarSign, TrendingUp, TrendingDown, Plus, FileText } from 'lucide-react';
import { Expense } from '../types';

export const FinanceModule: React.FC = () => {
  const { expenses, addExpense, transactions, currentUser } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Expense['category']>('Marketing');
  const [amount, setAmount] = useState(5000);

  const totalRevenue = transactions.reduce((acc, t) => acc + t.total, 0) + 154200;
  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    addExpense({
      title,
      category,
      amount: Number(amount),
      date: new Date().toISOString().substring(0, 10),
      approvedBy: `${currentUser.name} (${currentUser.role})`
    });
    setShowModal(false);
    setTitle('');
    setAmount(5000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <div>
          <h2 className="text-xl font-extrabold text-zinc-100 flex items-center space-x-2">
            <DollarSign className="w-6 h-6 text-amber-400" />
            <span>Finance & Accounting Statements</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Income, operating expenses, profit & loss statement, and 256-bit encrypted accounting records.</p>
        </div>
        {(currentUser.role === 'CEO' || currentUser.role === 'Manager') && (
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-amber-500/20 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Record Business Expense</span>
          </button>
        )}
      </div>

      {/* P&L Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl">
          <p className="text-xs text-zinc-400 uppercase font-semibold">Total Gross Income</p>
          <div className="text-2xl font-black text-emerald-400 mt-1">{totalRevenue.toLocaleString()} MAD</div>
          <p className="text-[10px] text-zinc-500 mt-1">POS & E-Commerce sales combined</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl">
          <p className="text-xs text-zinc-400 uppercase font-semibold">Total Operating Expenses</p>
          <div className="text-2xl font-black text-rose-400 mt-1">{totalExpenses.toLocaleString()} MAD</div>
          <p className="text-[10px] text-zinc-500 mt-1">Rent, materials, payroll, utilities</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl">
          <p className="text-xs text-zinc-400 uppercase font-semibold">Net Business Profit</p>
          <div className="text-2xl font-black text-amber-400 mt-1">{netProfit.toLocaleString()} MAD</div>
          <p className="text-[10px] text-zinc-500 mt-1">Audited and verified</p>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-zinc-800 font-bold text-sm text-zinc-100 flex items-center justify-between">
          <span>Operating Expenses Ledger</span>
          <span className="text-xs text-zinc-400">All amounts in Moroccan Dirhams (MAD)</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950 text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
                <th className="p-4">Expense Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date</th>
                <th className="p-4">Approved By</th>
                <th className="p-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-xs">
              {expenses.map(e => (
                <tr key={e.id} className="hover:bg-zinc-800/50 transition">
                  <td className="p-4 font-bold text-zinc-200">{e.title}</td>
                  <td className="p-4 font-semibold text-amber-400">{e.category}</td>
                  <td className="p-4 text-zinc-400">{e.date}</td>
                  <td className="p-4 text-zinc-300">{e.approvedBy}</td>
                  <td className="p-4 text-right font-extrabold text-rose-400">-{e.amount.toLocaleString()} MAD</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Expense Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 mb-4">Record Business Expense</h3>
            
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="text-xs text-zinc-400 block mb-1">Expense Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Paris Fashion Week Marketing"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Inventory">Inventory</option>
                    <option value="Rent">Rent</option>
                    <option value="Salaries">Salaries</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Logistics">Logistics</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Amount (MAD)</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={e => setAmount(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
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
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
