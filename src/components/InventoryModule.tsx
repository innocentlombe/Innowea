import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Package, Plus, AlertTriangle, ShieldCheck, Search, ArrowUpDown } from 'lucide-react';
import { Product } from '../types';

export const InventoryModule: React.FC = () => {
  const { products, updateProductStock, addProduct, currentUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New product form state
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<Product['category']>('Men Suits');
  const [newPrice, setNewPrice] = useState(500);
  const [newCost, setNewCost] = useState(200);
  const [newSupplier, setNewSupplier] = useState('Milan Luxury');
  const [newStock, setNewStock] = useState(10);
  const [newColor, setNewColor] = useState('Obsidian Black');

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    const p: Product = {
      id: 'p-' + Date.now(),
      name: newName,
      category: newCat,
      price: Number(newPrice),
      costPrice: Number(newCost),
      supplier: newSupplier,
      minStockAlert: 3,
      barcode: '880' + Math.floor(100000000 + Math.random() * 900000000),
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=600',
      variants: [
        { size: 'M', color: newColor, colorCode: '#09090b', sku: `SKU-${Math.floor(1000+Math.random()*9000)}`, stock: Number(newStock) },
        { size: 'L', color: newColor, colorCode: '#09090b', sku: `SKU-${Math.floor(1000+Math.random()*9000)}`, stock: Number(newStock) }
      ]
    };
    addProduct(p);
    setShowAddModal(false);
    setNewName('');
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <div>
          <h2 className="text-xl font-extrabold text-zinc-100 flex items-center space-x-2">
            <Package className="w-6 h-6 text-amber-400" />
            <span>Inventory & Stock Management</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Supervise clothing lines, variants, sizes, colors, suppliers and automated low stock alerts.</p>
        </div>
        {(currentUser.role === 'CEO' || currentUser.role === 'Manager') && (
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-amber-500/20 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Fashion Item</span>
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center space-x-3">
        <Search className="w-4 h-4 text-zinc-400" />
        <input
          type="text"
          placeholder="Search inventory by item name, SKU or supplier..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-transparent text-xs text-zinc-200 focus:outline-none"
        />
      </div>

      {/* Products Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950 text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
                <th className="p-4">Item & Image</th>
                <th className="p-4">Category</th>
                <th className="p-4">Supplier</th>
                <th className="p-4">Price / Cost</th>
                <th className="p-4">Variants & Stock</th>
                <th className="p-4 text-right">Quick Stock Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-xs">
              {products
                .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.supplier.toLowerCase().includes(searchTerm.toLowerCase()))
                .map(product => {
                  const totalStock = product.variants.reduce((acc, v) => acc + v.stock, 0);
                  const isLow = totalStock <= product.minStockAlert * product.variants.length;
                  return (
                    <tr key={product.id} className="hover:bg-zinc-800/50 transition">
                      <td className="p-4 flex items-center space-x-3">
                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover border border-zinc-700" />
                        <div>
                          <div className="font-bold text-zinc-200">{product.name}</div>
                          <div className="text-[10px] text-zinc-400">Barcode: {product.barcode}</div>
                        </div>
                      </td>
                      <td className="p-4 font-semibold text-amber-400">{product.category}</td>
                      <td className="p-4 text-zinc-300">{product.supplier}</td>
                      <td className="p-4">
                        <div className="font-bold text-zinc-200">{product.price} MAD</div>
                        <div className="text-[10px] text-zinc-500">Cost: {product.costPrice} MAD</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-1 mb-1">
                          <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${isLow ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-emerald-500/10 text-emerald-400'}`}>
                            Total Stock: {totalStock}
                          </span>
                          {isLow && (
                            <span title="Low stock warning">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-zinc-400">
                          {product.variants.map(v => `${v.size}: ${v.stock}`).join(' | ')}
                        </div>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        {product.variants.map((v, idx) => (
                          <div key={idx} className="inline-flex items-center space-x-1 mb-1 bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
                            <span className="text-[10px] font-bold text-zinc-300">{v.size}</span>
                            <button
                              onClick={() => updateProductStock(product.id, v.sku, -1)}
                              className="w-5 h-5 rounded bg-zinc-900 text-zinc-400 hover:text-rose-400 flex items-center justify-center font-bold"
                            >
                              -
                            </button>
                            <span className="text-[10px] font-bold text-amber-400 w-4 text-center">{v.stock}</span>
                            <button
                              onClick={() => updateProductStock(product.id, v.sku, 1)}
                              className="w-5 h-5 rounded bg-zinc-900 text-zinc-400 hover:text-emerald-400 flex items-center justify-center font-bold"
                            >
                              +
                            </button>
                          </div>
                        ))}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 mb-4">Add New Fashion Product</h3>
            
            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="text-xs text-zinc-400 block mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Royal Silk Velvet Blazer"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Category</label>
                  <select
                    value={newCat}
                    onChange={e => setNewCat(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Men Suits">Men Suits</option>
                    <option value="Women Dresses">Women Dresses</option>
                    <option value="Footwear">Footwear</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Luxury Casual">Luxury Casual</option>
                    <option value="Traditional">Traditional</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Supplier</label>
                  <input
                    type="text"
                    value={newSupplier}
                    onChange={e => setNewSupplier(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Price (MAD)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={e => setNewPrice(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Cost (MAD)</label>
                  <input
                    type="number"
                    value={newCost}
                    onChange={e => setNewCost(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Initial Stock</label>
                  <input
                    type="number"
                    value={newStock}
                    onChange={e => setNewStock(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold py-2.5 rounded-xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-bold py-2.5 rounded-xl text-xs transition shadow-lg shadow-amber-500/20"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
