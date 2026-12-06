import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, ProductVariant } from '../types';
import { 
  Search, Barcode, ShoppingCart, Trash2, Plus, Minus, 
  CreditCard, Banknote, Smartphone, CheckCircle, Printer, Tag, UserCheck, ShieldCheck
} from 'lucide-react';
import { ReceiptModal } from './ReceiptModal';

export const POSRegister: React.FC = () => {
  const { 
    products, cart, addToCart, removeFromCart, updateCartQuantity, 
    completeTransaction, customers, currentUser 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCustomer, setSelectedCustomer] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'Cash' | 'Mobile Money' | 'Credit Card' | 'Store Credit' | 'Credit Sale'>('Cash');
  const [completedTx, setCompletedTx] = useState<any | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const categories = ['All', 'Men Suits', 'Women Dresses', 'Footwear', 'Accessories', 'Luxury Casual', 'Traditional'];

  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.barcode.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountTotal = Math.round(subtotal * (discountPercent / 100) * 100) / 100;
  const taxTotal = Math.round((subtotal - discountTotal) * 0.1 * 100) / 100;
  const grandTotal = Math.round((subtotal - discountTotal + taxTotal) * 100) / 100;

  const handleCheckout = (method: 'Cash' | 'Mobile Money' | 'Credit Card' | 'Store Credit' | 'Credit Sale') => {
    setSelectedPaymentMethod(method);
    const tx = completeTransaction(method, selectedCustomer || undefined, discountTotal);
    setCompletedTx(tx);
    setPaymentModalOpen(false);
    setShowReceipt(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 animate-in fade-in duration-300">
      
      {/* Left 7 Cols: Product Catalog & Search */}
      <div className="lg:col-span-7 space-y-4">
        
        {/* Search & Barcode Bar */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by product name, style or SKU..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
            />
          </div>
          <button 
            onClick={() => {
              // Simulate quick barcode scan of Royal Tuxedo
              const tux = products[0];
              if (tux && tux.variants[0]) {
                addToCart(tux, { size: tux.variants[0].size, color: tux.variants[0].color, sku: tux.variants[0].sku });
              }
            }}
            className="flex items-center justify-center space-x-2 bg-zinc-800 hover:bg-zinc-700 text-amber-400 font-semibold px-4 py-2 rounded-xl text-xs transition border border-zinc-700"
          >
            <Barcode className="w-4 h-4" />
            <span>Scan Barcode</span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${selectedCategory === cat ? 'bg-amber-500 text-black shadow font-bold' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {filteredProducts.map(product => {
            const totalStock = product.variants.reduce((acc, v) => acc + v.stock, 0);
            return (
              <div 
                key={product.id}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg group hover:border-amber-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-36 overflow-hidden bg-zinc-950">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    <span className="absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-amber-400 border border-amber-500/30">
                      {product.price} MAD
                    </span>
                    {totalStock <= 3 && (
                      <span className="absolute top-2 left-2 text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-500/90 text-white">
                        Only {totalStock} left
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">{product.category}</span>
                    <h4 className="text-xs font-bold text-zinc-100 mt-0.5 line-clamp-1">{product.name}</h4>
                  </div>
                </div>

                {/* Variant Quick Selectors */}
                <div className="p-3 pt-0 border-t border-zinc-800/60 mt-2">
                  <div className="text-[10px] text-zinc-400 mb-1.5 font-medium">Select Size & Color:</div>
                  <div className="flex flex-wrap gap-1">
                    {product.variants.map((v, idx) => (
                      <button
                        key={idx}
                        disabled={v.stock <= 0}
                        onClick={() => addToCart(product, { size: v.size, color: v.color, sku: v.sku })}
                        className={`text-[10px] px-2 py-1 rounded border font-semibold transition ${v.stock > 0 ? 'bg-zinc-950 text-zinc-300 border-zinc-700 hover:border-amber-500 hover:text-amber-400 active:scale-95' : 'bg-zinc-950/50 text-zinc-600 border-zinc-800 cursor-not-allowed'}`}
                        title={`${v.color} - ${v.stock} in stock`}
                      >
                        {v.size} ({v.color.split(' ')[0]})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Right 5 Cols: POS Cart & Checkout */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-2xl flex flex-col h-[calc(100vh-140px)] sticky top-20">
          
          {/* Cart Header */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold text-zinc-100">POS Register Cart</h3>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold">
              {cart.reduce((a, c) => a + c.quantity, 0)} Items
            </span>
          </div>

          {/* Customer Assignment */}
          <div className="py-3 border-b border-zinc-800/80">
            <label className="text-[10px] text-zinc-400 block mb-1">Assign Customer (VIP / Loyalty)</label>
            <select
              value={selectedCustomer}
              onChange={e => setSelectedCustomer(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
            >
              <option value="">Walk-In Customer (Standard)</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.tier}) — Spent: {c.totalSpent} MAD</option>
              ))}
            </select>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto space-y-3 py-3 pr-1">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 py-12">
                <ShoppingCart className="w-12 h-12 stroke-1 mb-2 text-zinc-700" />
                <p className="text-xs font-semibold">Cart is empty</p>
                <p className="text-[10px] text-zinc-600 mt-1">Select items or scan barcode to begin checkout</p>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div key={idx} className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-zinc-200 truncate">{item.product.name}</h4>
                    <p className="text-[10px] text-amber-400 font-medium">Size: {item.variant.size} • {item.variant.color}</p>
                    <p className="text-xs font-semibold text-zinc-300 mt-0.5">{item.product.price} MAD</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateCartQuantity(idx, item.quantity - 1)}
                      className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-300 hover:bg-zinc-800"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold text-zinc-100 w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(idx, item.quantity + 1)}
                      className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-300 hover:bg-zinc-800"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => removeFromCart(idx)}
                      className="text-zinc-500 hover:text-rose-400 p-1 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Discount & Totals Summary */}
          {cart.length > 0 && (
            <div className="border-t border-zinc-800 pt-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">Subtotal</span>
                <span className="font-bold text-zinc-200">{subtotal.toLocaleString()} MAD</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="text-zinc-400">Discount (%)</span>
                  <select
                    value={discountPercent}
                    onChange={e => setDiscountPercent(Number(e.target.value))}
                    className="bg-zinc-950 border border-zinc-800 rounded px-2 py-0.5 text-xs text-amber-400 font-bold"
                  >
                    <option value={0}>0%</option>
                    <option value={5}>5%</option>
                    <option value={10}>10% VIP</option>
                    <option value={15}>15% Seasonal</option>
                    <option value={20}>20% CEO Special</option>
                  </select>
                </div>
                <span className="font-bold text-rose-400">-{discountTotal.toLocaleString()} MAD</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">Tax (VAT 10%)</span>
                <span className="font-bold text-zinc-200">+{taxTotal.toLocaleString()} MAD</span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-sm">
                <span className="font-bold text-zinc-100">Grand Total</span>
                <span className="font-black text-amber-400 text-lg">{grandTotal.toLocaleString()} MAD</span>
              </div>

              <button
                onClick={() => setPaymentModalOpen(true)}
                className="w-full mt-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-black py-3 rounded-xl text-sm shadow-xl shadow-amber-500/25 transition active:scale-[0.98]"
              >
                Proceed to Payment ({grandTotal.toLocaleString()} MAD)
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Payment Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-zinc-100 mb-1">Select Payment Method</h3>
            <p className="text-xs text-zinc-400 mb-6">Choose payment option for receipt #{'REC-' + Math.floor(1000 + Math.random() * 9000)}</p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => handleCheckout('Cash')}
                className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-amber-500 flex flex-col items-center justify-center space-y-2 transition group"
              >
                <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-400 group-hover:bg-amber-500/20 group-hover:text-amber-400">
                  <Banknote className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-zinc-200">Cash</span>
              </button>

              <button
                onClick={() => handleCheckout('Mobile Money')}
                className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-amber-500 flex flex-col items-center justify-center space-y-2 transition group"
              >
                <div className="p-3 rounded-full bg-blue-500/10 text-blue-400 group-hover:bg-amber-500/20 group-hover:text-amber-400">
                  <Smartphone className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-zinc-200">Mobile Money</span>
              </button>

              <button
                onClick={() => handleCheckout('Credit Card')}
                className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-amber-500 flex flex-col items-center justify-center space-y-2 transition group"
              >
                <div className="p-3 rounded-full bg-purple-500/10 text-purple-400 group-hover:bg-amber-500/20 group-hover:text-amber-400">
                  <CreditCard className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-zinc-200">Credit Card</span>
              </button>

              <button
                onClick={() => handleCheckout('Credit Sale')}
                className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-amber-500 flex flex-col items-center justify-center space-y-2 transition group"
              >
                <div className="p-3 rounded-full bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20">
                  <Tag className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-zinc-200">Credit Sale (Record Balance)</span>
              </button>
            </div>

            <button
              onClick={() => setPaymentModalOpen(false)}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold py-2.5 rounded-xl text-xs transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {showReceipt && completedTx && (
        <ReceiptModal 
          transaction={completedTx} 
          onClose={() => setShowReceipt(false)} 
        />
      )}

    </div>
  );
};
