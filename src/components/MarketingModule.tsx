import React from 'react';
import { useApp } from '../context/AppContext';
import { Megaphone, Tag, Users, TrendingUp, Sparkles } from 'lucide-react';

interface MarketingModuleProps {
  onOpenGeminiAI: () => void;
}

export const MarketingModule: React.FC<MarketingModuleProps> = ({ onOpenGeminiAI }) => {
  const { campaigns } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <div>
          <h2 className="text-xl font-extrabold text-zinc-100 flex items-center space-x-2">
            <Megaphone className="w-6 h-6 text-amber-400" />
            <span>Marketing Campaigns & Promotions</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Supervise fashion promo codes, VIP WhatsApp broadcasts, Instagram campaigns and customer reach.</p>
        </div>
        <button
          onClick={onOpenGeminiAI}
          className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-amber-500/20 transition"
        >
          <Sparkles className="w-4 h-4 fill-black" />
          <span>AI Campaign Generator</span>
        </button>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {campaigns.map(c => (
          <div key={c.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                {c.channel}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${c.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800 text-zinc-400'}`}>
                {c.status}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-100">{c.title}</h3>
              <div className="flex items-center space-x-2 mt-2">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs font-mono font-bold text-amber-400 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">{c.discountCode}</span>
                <span className="text-xs text-zinc-400">({c.discountPercent}% OFF)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-zinc-800 text-xs">
              <div>
                <span className="text-zinc-500 block">Reach</span>
                <span className="font-bold text-zinc-200">{c.reach.toLocaleString()} VIPs</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Conversions</span>
                <span className="font-bold text-emerald-400">{c.conversions} orders</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
