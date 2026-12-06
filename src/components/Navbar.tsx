import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Crown, Store, ShieldCheck, Wifi, WifiOff, RefreshCw, 
  Users, DollarSign, Package, ShoppingCart, BarChart3, 
  Megaphone, Lock, Settings, ChevronDown, CheckCircle2, AlertTriangle, Sparkles, Smartphone, Monitor, Globe
} from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  onOpenGeminiAI: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenGeminiAI }) => {
  const { 
    currentUser, setCurrentUser, users, 
    isOnline, toggleOnlineStatus, syncQueueCount, syncData,
    activeTab, setActiveTab, platformMode, setPlatformMode, brandTheme
  } = useApp();

  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [pinModalUser, setPinModalUser] = useState<User | null>(null);
  const [enteredPin, setEnteredPin] = useState('');
  const [pinError, setPinError] = useState(false);

  const handleSelectUser = (user: User) => {
    if (user.id === currentUser.id) return;
    setPinModalUser(user);
    setEnteredPin('');
    setPinError(false);
    setShowUserDropdown(false);
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinModalUser && enteredPin === pinModalUser.pin) {
      setCurrentUser(pinModalUser);
      setPinModalUser(null);
    } else {
      setPinError(true);
    }
  };

  const navItems = [
    { id: 'command-centre', label: 'CEO Command Centre', icon: Crown },
    { id: 'pos', label: 'POS Register', icon: Store, badge: 'Live' },
    { id: 'inventory', label: 'Inventory & Stock', icon: Package },
    { id: 'orders', label: 'Order Management', icon: ShoppingCart },
    { id: 'customers', label: 'Customers & Credit', icon: Users },
    { id: 'hr', label: 'Human Resources', icon: Users },
    { id: 'finance', label: 'Finance & Accounting', icon: DollarSign },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'security', label: 'Security & Audit', icon: ShieldCheck },
  ];

  return (
    <header className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-40 select-none">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-600 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Crown className="w-6 h-6 text-black fill-black" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600">
                INNOWEAR
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-semibold">
                IEMS + POS v3.5
              </span>
            </div>
            <p className="text-xs text-zinc-400">Integrated Enterprise Management & Point of Sale</p>
          </div>
        </div>

        {/* Central Controls: Platform switcher & Offline status */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Platform switcher */}
          <div className="bg-zinc-950 p-1 rounded-lg border border-zinc-800 flex items-center text-xs">
            <button 
              onClick={() => setPlatformMode('Computer')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${platformMode === 'Computer' ? 'bg-amber-500 text-black font-bold shadow' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Computer</span>
            </button>
            <button 
              onClick={() => setPlatformMode('Android')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${platformMode === 'Android' ? 'bg-amber-500 text-black font-bold shadow' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Android POS</span>
            </button>
            <button 
              onClick={() => setPlatformMode('Website')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${platformMode === 'Website' ? 'bg-amber-500 text-black font-bold shadow' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Website E-Com</span>
            </button>
          </div>

          {/* Network Sync status */}
          <div className="flex items-center space-x-2 bg-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-800 text-xs">
            <button 
              onClick={toggleOnlineStatus}
              className={`flex items-center space-x-1.5 font-medium px-2 py-0.5 rounded ${isOnline ? 'text-emerald-400 bg-emerald-500/10' : 'text-amber-400 bg-amber-500/10'}`}
              title="Click to toggle online/offline network mode for offline POS synchronization"
            >
              {isOnline ? <Wifi className="w-3.5 h-3.5 animate-pulse" /> : <WifiOff className="w-3.5 h-3.5" />}
              <span>{isOnline ? 'Online (Synced)' : 'Offline (Local DB)'}</span>
            </button>

            {syncQueueCount > 0 && (
              <button 
                onClick={syncData}
                disabled={!isOnline}
                className="flex items-center space-x-1 bg-amber-500 hover:bg-amber-400 text-black font-bold px-2.5 py-1 rounded transition disabled:opacity-50"
                title="Sync offline POS transactions"
              >
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>Sync ({syncQueueCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Right side: AI Advisor & User Switcher */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenGeminiAI}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold px-3.5 py-2 rounded-xl text-xs shadow-lg shadow-amber-500/20 transition transform active:scale-95"
          >
            <Sparkles className="w-4 h-4 fill-black" />
            <span className="hidden sm:inline">Gemini AI Assistant</span>
          </button>

          {/* User Profile Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center space-x-3 bg-zinc-950 hover:bg-zinc-800/80 border border-zinc-800 px-3 py-1.5 rounded-xl transition text-left"
            >
              <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full object-cover border border-amber-500/50" />
              <div className="hidden md:block">
                <div className="text-xs font-bold text-zinc-200">{currentUser.name}</div>
                <div className="text-[10px] text-amber-400 font-semibold">{currentUser.role} • {currentUser.branch}</div>
              </div>
              <ChevronDown className="w-4 h-4 text-zinc-400" />
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl py-2 z-50">
                <div className="px-4 py-2 border-b border-zinc-800">
                  <p className="text-xs text-zinc-400">Switch User Account / Role</p>
                  <p className="text-xs font-semibold text-amber-400">Security PIN Required</p>
                </div>
                {users.map(u => (
                  <button
                    key={u.id}
                    onClick={() => handleSelectUser(u)}
                    className={`w-full px-4 py-2.5 flex items-center space-x-3 hover:bg-zinc-800 transition text-left ${u.id === currentUser.id ? 'bg-amber-500/10 border-l-2 border-amber-500' : ''}`}
                  >
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-bold text-zinc-200">{u.name}</div>
                      <div className="text-[10px] text-zinc-400">{u.role} — {u.branch}</div>
                    </div>
                    {u.id === currentUser.id && <CheckCircle2 className="w-4 h-4 text-amber-400 ml-auto" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-zinc-950 border-t border-zinc-800/80 px-4 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex space-x-1 py-2">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${isActive ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20 font-bold' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-amber-500'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${isActive ? 'bg-black text-amber-400' : 'bg-amber-500/20 text-amber-400'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* PIN Verification Modal */}
      {pinModalUser && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto mb-3">
                <Lock className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-zinc-100">Security PIN Verification</h3>
              <p className="text-xs text-zinc-400 mt-1">Enter 4-digit security PIN for <span className="text-amber-400 font-bold">{pinModalUser.name}</span> ({pinModalUser.role})</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">Demo PIN: CEO (7777), Manager (1234), Cashier (1111), HR (2222)</p>
            </div>

            <form onSubmit={handleVerifyPin} className="space-y-4">
              <div>
                <input
                  type="password"
                  maxLength={4}
                  autoFocus
                  placeholder="••••"
                  value={enteredPin}
                  onChange={e => setEnteredPin(e.target.value)}
                  className="w-full text-center tracking-[1em] text-2xl py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-amber-400 font-mono focus:outline-none focus:border-amber-500"
                />
                {pinError && (
                  <p className="text-xs text-red-400 text-center mt-2 flex items-center justify-center space-x-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Incorrect Security PIN. Try again.</span>
                  </p>
                )}
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setPinModalUser(null)}
                  className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold py-2.5 rounded-xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-bold py-2.5 rounded-xl text-xs transition shadow-lg shadow-amber-500/20"
                >
                  Authenticate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
