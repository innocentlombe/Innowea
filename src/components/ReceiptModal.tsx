import React from 'react';
import { Transaction } from '../types';
import { Printer, CheckCircle2, X, Crown } from 'lucide-react';

interface ReceiptModalProps {
  transaction: Transaction;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ transaction, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-sm w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Receipt Header */}
        <div className="text-center pb-4 border-b border-zinc-800">
          <div className="w-10 h-10 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto mb-2 text-amber-400">
            <Crown className="w-5 h-5" />
          </div>
          <h2 className="font-black text-base text-zinc-100 tracking-wider">INNOWEAR FASHION</h2>
          <p className="text-[10px] text-zinc-400">Flagship Boutique • Casablanca, Morocco</p>
          <div className="mt-2 inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
            <CheckCircle2 className="w-3 h-3" />
            <span>Transaction {transaction.paymentStatus}</span>
          </div>
        </div>

        {/* Transaction Meta */}
        <div className="py-3 border-b border-zinc-800/80 text-[11px] space-y-1 text-zinc-300">
          <div className="flex justify-between">
            <span className="text-zinc-500">Receipt #:</span>
            <span className="font-bold text-amber-400">{transaction.receiptNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Date:</span>
            <span>{transaction.timestamp}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Cashier:</span>
            <span>{transaction.cashierName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Customer:</span>
            <span className="font-semibold">{transaction.customerName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Payment:</span>
            <span className="font-semibold text-amber-400">{transaction.paymentMethod}</span>
          </div>
        </div>

        {/* Items Table */}
        <div className="py-3 border-b border-zinc-800/80 space-y-2 max-h-40 overflow-y-auto">
          {transaction.items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-xs">
              <div>
                <div className="font-bold text-zinc-200">{item.productName}</div>
                <div className="text-[10px] text-zinc-400">{item.size} • {item.color} x{item.quantity}</div>
              </div>
              <div className="font-semibold text-zinc-200">{item.total.toLocaleString()} MAD</div>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="py-3 space-y-1 text-xs border-b border-zinc-800">
          <div className="flex justify-between text-zinc-400">
            <span>Subtotal</span>
            <span>{transaction.subtotal.toLocaleString()} MAD</span>
          </div>
          {transaction.discountTotal > 0 && (
            <div className="flex justify-between text-rose-400">
              <span>Discount</span>
              <span>-{transaction.discountTotal.toLocaleString()} MAD</span>
            </div>
          )}
          <div className="flex justify-between text-zinc-400">
            <span>VAT (10%)</span>
            <span>+{transaction.taxTotal.toLocaleString()} MAD</span>
          </div>
          <div className="flex justify-between text-sm font-black text-zinc-100 pt-1">
            <span>Total Paid</span>
            <span className="text-amber-400">{transaction.total.toLocaleString()} MAD</span>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-4">
          <p className="text-[10px] text-zinc-500">Thank you for shopping with InnoWear Luxury Fashion.</p>
          <p className="text-[9px] text-zinc-600 mt-0.5">Offline POS Sync ID: {transaction.synced ? 'Synced ✓' : 'Queued (Local)'}</p>
          
          <button
            onClick={handlePrint}
            className="w-full mt-4 flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-400 text-black font-bold py-2.5 rounded-xl text-xs transition shadow-lg shadow-amber-500/20"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt</span>
          </button>
        </div>

      </div>
    </div>
  );
};
