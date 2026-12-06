import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  TrendingUp, TrendingDown, DollarSign, Package, ShoppingCart, 
  Users, AlertCircle, ShieldCheck, Award, ArrowUpRight, ArrowDownRight, 
  Sparkles, CheckCircle, Clock
} from 'lucide-react';

interface CEOCommandCentreProps {
  onOpenGeminiAI: () => void;
}

export const CEOCommandCentre: React.FC<CEOCommandCentreProps> = ({ onOpenGeminiAI }) => {
  const { transactions, expenses, products, customers, orders, employees } = useApp();

  // Calculations
  const totalSalesToday = transactions
    .filter(t => t.timestamp.startsWith('2026-12-05') || t.timestamp.startsWith('2026-12-06'))
    .reduce((acc, t) => acc + t.total, 0);

  const totalRevenue = transactions.reduce((acc, t) => acc + t.total, 0) + 154200; // adding historical baseline
  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  const totalStockValue = products.reduce((acc, p) => {
    const variantSum = p.variants.reduce((vAcc, v) => vAcc + (v.stock * p.costPrice), 0);
    return acc + variantSum;
  }, 0);

  const outstandingBalances = customers.reduce((acc, c) => acc + c.creditBalance, 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'Processing' || o.status === 'Shipped').length;
  const lowStockCount = products.filter(p => p.variants.reduce((acc, v) => acc + v.stock, 0) <= p.minStockAlert * p.variants.length).length;

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-amber-950/40 border border-amber-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>CEO Command Centre — Live Enterprise Supervision</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-zinc-100">
              Welcome back, Innocent Lombe
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Flagship Boutique Casablanca & Online Channels are operating at peak efficiency. All POS terminals synchronized.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={onOpenGeminiAI}
              className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-amber-500/25 transition"
            >
              <Sparkles className="w-4 h-4 fill-black" />
              <span>Generate AI Growth Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Sales Today */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-lg relative group hover:border-amber-500/50 transition">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Sales Today</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-zinc-100">
            {totalSalesToday.toLocaleString()} <span className="text-xs text-amber-400 font-bold">MAD</span>
          </div>
          <div className="flex items-center space-x-1 mt-2 text-xs text-emerald-400 font-semibold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.4% vs yesterday</span>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-lg relative group hover:border-amber-500/50 transition">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Total Business Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-zinc-100">
            {totalRevenue.toLocaleString()} <span className="text-xs text-emerald-400 font-bold">MAD</span>
          </div>
          <div className="flex items-center space-x-1 mt-2 text-xs text-emerald-400 font-semibold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+24.1% monthly target</span>
          </div>
        </div>

        {/* Total Expenses */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-lg relative group hover:border-amber-500/50 transition">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Operating Expenses</span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-zinc-100">
            {totalExpenses.toLocaleString()} <span className="text-xs text-rose-400 font-bold">MAD</span>
          </div>
          <div className="flex items-center space-x-1 mt-2 text-xs text-zinc-400 font-semibold">
            <span>Rent, Inventory & Salaries</span>
          </div>
        </div>

        {/* Net Profit */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-lg relative group hover:border-amber-500/50 transition">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Net Profit</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-400">
            {netProfit.toLocaleString()} <span className="text-xs font-bold">MAD</span>
          </div>
          <div className="flex items-center space-x-1 mt-2 text-xs text-emerald-400 font-semibold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Healthy Margin (~68%)</span>
          </div>
        </div>

      </div>

      {/* Secondary Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-400">Available Stock Value</p>
            <p className="text-lg font-bold text-zinc-100 mt-0.5">{totalStockValue.toLocaleString()} MAD</p>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-800 text-amber-400">
            <Package className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-400">Outstanding Balances</p>
            <p className="text-lg font-bold text-amber-400 mt-0.5">{outstandingBalances.toLocaleString()} MAD</p>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-800 text-amber-400">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-400">Pending Orders</p>
            <p className="text-lg font-bold text-zinc-100 mt-0.5">{pendingOrdersCount} Shipments</p>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-800 text-blue-400">
            <ShoppingCart className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-400">Low Stock Alerts</p>
            <p className="text-lg font-bold text-rose-400 mt-0.5">{lowStockCount} Items</p>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-800 text-rose-400">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Two Columns: Best Selling Products & Employee Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Best-Selling Products */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-zinc-100 flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>Best-Selling Fashion Collection</span>
            </h3>
            <span className="text-xs text-zinc-400">Top revenue generators</span>
          </div>

          <div className="space-y-4">
            {products.slice(0, 4).map((p, idx) => {
              const totalUnits = p.variants.reduce((acc, v) => acc + (25 - v.stock), 12);
              const revenue = totalUnits * p.price;
              return (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800/60">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-bold text-amber-500 w-5">#{idx + 1}</span>
                    <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover border border-zinc-800" />
                    <div>
                      <h4 className="text-xs font-bold text-zinc-200">{p.name}</h4>
                      <p className="text-[10px] text-zinc-400">{p.category} • {p.price} MAD</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-amber-400">{revenue.toLocaleString()} MAD</div>
                    <div className="text-[10px] text-zinc-400">{totalUnits} units sold</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Employee Performance */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-zinc-100 flex items-center space-x-2">
              <Users className="w-5 h-5 text-amber-400" />
              <span>Employee Sales & Attendance</span>
            </h3>
            <span className="text-xs text-zinc-400">Casablanca Flagship</span>
          </div>

          <div className="space-y-4">
            {employees.map(emp => (
              <div key={emp.id} className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800/60">
                <div className="flex items-center space-x-3">
                  <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-full object-cover border border-amber-500/30" />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-xs font-bold text-zinc-200">{emp.name}</h4>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold ${emp.attendanceStatus === 'Present' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800 text-zinc-400'}`}>
                        {emp.attendanceStatus}
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-400">{emp.role} • Score: {emp.performanceScore}/100</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-emerald-400">{emp.salesGenerated.toLocaleString()} MAD</div>
                  <div className="text-[10px] text-zinc-400">Sales Generated</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
