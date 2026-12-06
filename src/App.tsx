/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { CEOCommandCentre } from './components/CEOCommandCentre';
import { POSRegister } from './components/POSRegister';
import { InventoryModule } from './components/InventoryModule';
import { OrdersModule } from './components/OrdersModule';
import { CustomersModule } from './components/CustomersModule';
import { HRModule } from './components/HRModule';
import { FinanceModule } from './components/FinanceModule';
import { MarketingModule } from './components/MarketingModule';
import { SecurityModule } from './components/SecurityModule';
import { GeminiAdvisorModal } from './components/GeminiAdvisorModal';

function MainLayout() {
  const { activeTab } = useApp();
  const [showGeminiAI, setShowGeminiAI] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      <Navbar onOpenGeminiAI={() => setShowGeminiAI(true)} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 pt-6">
        {activeTab === 'command-centre' && <CEOCommandCentre onOpenGeminiAI={() => setShowGeminiAI(true)} />}
        {activeTab === 'pos' && <POSRegister />}
        {activeTab === 'inventory' && <InventoryModule />}
        {activeTab === 'orders' && <OrdersModule />}
        {activeTab === 'customers' && <CustomersModule />}
        {activeTab === 'hr' && <HRModule />}
        {activeTab === 'finance' && <FinanceModule />}
        {activeTab === 'marketing' && <MarketingModule onOpenGeminiAI={() => setShowGeminiAI(true)} />}
        {activeTab === 'security' && <SecurityModule />}
      </main>

      {showGeminiAI && (
        <GeminiAdvisorModal onClose={() => setShowGeminiAI(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
