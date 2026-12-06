import React from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Truck, CheckCircle2, Clock, Globe, Smartphone, Store } from 'lucide-react';

export const OrdersModule: React.FC = () => {
  const { orders } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-extrabold text-zinc-100 flex items-center space-x-2">
          <ShoppingCart className="w-6 h-6 text-amber-400" />
          <span>Order Management & Delivery Tracking</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">Supervise customer shipments across In-Store POS, Website E-Commerce, and Android App channels.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950 text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
                <th className="p-4">Order #</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Channel</th>
                <th className="p-4">Items</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Delivery Address</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-xs">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-zinc-800/50 transition">
                  <td className="p-4 font-bold text-amber-400">{order.orderNumber}</td>
                  <td className="p-4 font-semibold text-zinc-200">{order.customerName}</td>
                  <td className="p-4">
                    <span className="flex items-center space-x-1 text-zinc-300">
                      {order.channel === 'Online Website' ? <Globe className="w-3.5 h-3.5 text-blue-400" /> :
                       order.channel === 'Android App' ? <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> :
                       <Store className="w-3.5 h-3.5 text-amber-400" />}
                      <span>{order.channel}</span>
                    </span>
                  </td>
                  <td className="p-4">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="text-zinc-300">{it.name} ({it.size}) x{it.quantity}</div>
                    ))}
                  </td>
                  <td className="p-4 font-extrabold text-zinc-100">{order.total.toLocaleString()} MAD</td>
                  <td className="p-4 text-zinc-400">{order.deliveryAddress}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      order.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
