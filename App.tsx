
import React, { useState, useEffect } from 'react';
import { ATMCard } from './components/ATMCard';
import { TransactionList } from './components/TransactionList';
import { SpendingChart } from './components/SpendingChart';
import { AIAssistant } from './components/AIAssistant';
import { TransferModal } from './components/TransferModal';
import { DepositModal } from './components/DepositModal';
import { SecurityLock } from './components/SecurityLock';
import { SecurityTab } from './components/SecurityTab';
import { Onboarding } from './components/Onboarding';
import { MOCK_CARD, MOCK_TRANSACTIONS } from './constants';
import { Transaction } from './types';

const App: React.FC = () => {
  const [isLocked, setIsLocked] = useState(true);
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [privacyMode, setPrivacyMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'Dashboard' | 'Analytics' | 'Security'>('Dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [balance, setBalance] = useState(MOCK_CARD.balance);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);

  // Security session management simulation
  useEffect(() => {
    let timeout: any;
    const resetTimer = () => {
      if (timeout) clearTimeout(timeout);
      // Don't auto-lock if we are in the middle of onboarding
      if (!isOnboarding) {
        timeout = setTimeout(() => setIsLocked(true), 300000); // Lock after 5 mins of inactivity
      }
    };
    
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    resetTimer();
    
    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
    };
  }, [isOnboarding]);

  const handleTransfer = (amount: number, entity: string, type: string) => {
    const newTx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      merchant: `Transfer to ${entity} (${type})`,
      amount: -amount,
      category: 'Transfer',
      date: new Date().toISOString().split('T')[0],
      status: 'Completed'
    };
    
    setTransactions([newTx, ...transactions]);
    setBalance(prev => prev - amount);
  };

  const handleDeposit = (amount: number, source: string, type: string) => {
    const newTx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      merchant: `Deposit from ${source} (${type})`,
      amount: amount,
      category: 'Deposit',
      date: new Date().toISOString().split('T')[0],
      status: 'Completed'
    };
    
    setTransactions([newTx, ...transactions]);
    setBalance(prev => prev + amount);
  };

  const handleOnboardingComplete = (data: any) => {
    console.log("Onboarding completed with:", data);
    setIsOnboarding(false);
    setIsLocked(false);
    // In a real app, we would save the user data here
  };

  if (isOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} onCancel={() => setIsOnboarding(false)} />;
  }

  if (isLocked) {
    return <SecurityLock onUnlock={() => setIsLocked(false)} onRegister={() => setIsOnboarding(true)} />;
  }

  const displayBalance = privacyMode ? "••••••" : balance.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="min-h-screen pb-20 md:pb-0 animate-in fade-in duration-500">
      <TransferModal 
        isOpen={isTransferModalOpen} 
        onClose={() => setIsTransferModalOpen(false)} 
        onConfirm={handleTransfer}
      />
      <DepositModal 
        isOpen={isDepositModalOpen}
        onClose={() => setIsDepositModalOpen(false)}
        onConfirm={handleDeposit}
      />

      {/* Sidebar Navigation (Desktop) */}
      <aside className="fixed left-0 top-0 h-full w-20 md:w-64 bg-slate-900 text-slate-400 hidden md:flex flex-col border-r border-slate-800 transition-all z-40">
        <div className="p-8">
          <div className="flex items-center space-x-3 text-white font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-sm shadow-lg shadow-blue-500/20">N</div>
            <span className="hidden md:block">Nexus</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          {['Dashboard', 'Analytics', 'Security'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/10' : 'hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                {tab === 'Dashboard' && '🏠'}
                {tab === 'Analytics' && '📊'}
                {tab === 'Security' && '🛡️'}
              </div>
              <span className="hidden md:block text-sm font-medium">{tab}</span>
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-slate-800/50">
          <div className="flex items-center space-x-3 mb-6">
            <img src="https://picsum.photos/seed/user/40/40" className="w-10 h-10 rounded-full border-2 border-slate-700" alt="Avatar" />
            <div className="hidden md:block overflow-hidden">
              <p className="text-white text-sm font-bold truncate">Alex Rivera</p>
              <p className="text-xs text-slate-500 truncate">Platinum Tier</p>
            </div>
          </div>
          <button 
            onClick={() => setIsLocked(true)}
            className="w-full py-3 bg-slate-800 rounded-xl text-xs font-bold hover:bg-red-500/10 hover:text-red-500 transition-all flex items-center justify-center space-x-2"
          >
            <span>🔒</span>
            <span className="hidden md:inline">Lock Session</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 flex md:hidden items-center justify-around py-3 z-50">
        {['Dashboard', 'Analytics', 'Security'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`flex flex-col items-center space-y-1 ${activeTab === tab ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <span className="text-xl">
              {tab === 'Dashboard' && '🏠'}
              {tab === 'Analytics' && '📊'}
              {tab === 'Security' && '🛡️'}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-tighter">{tab}</span>
          </button>
        ))}
      </nav>

      {/* Main Content Area */}
      <main className="md:ml-64 p-4 md:p-8 lg:p-12 transition-all">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0">
          <div className="flex items-start space-x-4">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Vault Overview</h1>
                <div className="flex items-center bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1 animate-pulse"></span>
                  Secured
                </div>
              </div>
              <p className="text-slate-500 font-medium">Managing Alex's premium assets.</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setPrivacyMode(!privacyMode)}
              className={`p-3 rounded-xl border transition-all ${privacyMode ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'}`}
              title="Toggle Privacy Mode"
            >
              {privacyMode ? '👁️‍🗨️' : '👁️'}
            </button>
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 hidden sm:block min-w-[160px]">
              <p className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Liquid Balance</p>
              <p className="text-lg font-bold text-slate-900">{displayBalance}</p>
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => setIsDepositModalOpen(true)}
                className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-emerald-500/10 hover:bg-emerald-700 transition-all hover:-translate-y-0.5"
              >
                Deposit
              </button>
              <button 
                onClick={() => setIsTransferModalOpen(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/10 hover:bg-blue-700 transition-all hover:-translate-y-0.5"
              >
                Transfer
              </button>
            </div>
          </div>
        </header>

        {activeTab === 'Dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ATMCard card={{ ...MOCK_CARD, balance }} />
                <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                      <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z"/></svg>
                   </div>
                   <p className="text-xs font-bold uppercase tracking-widest text-emerald-100 mb-2">Portfolio Goal</p>
                   <h2 className="text-3xl font-black mb-4">{privacyMode ? "$ •••,•••" : "$45,000"}</h2>
                   <div className="space-y-2">
                     <div className="flex justify-between text-xs font-bold">
                       <span>Yield Progress</span>
                       <span>72%</span>
                     </div>
                     <div className="h-2 bg-emerald-900/30 rounded-full">
                       <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: '72%' }}></div>
                     </div>
                   </div>
                   <button className="mt-6 text-sm font-bold bg-white text-emerald-600 px-4 py-2 rounded-lg hover:bg-emerald-50 transition-colors">
                     Optimize Assets
                   </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <TransactionList transactions={transactions.map(t => ({...t, amount: privacyMode ? 0 : t.amount}))} />
                <SpendingChart transactions={transactions} />
              </div>
            </div>

            <div className="lg:col-span-1 space-y-8">
              <AIAssistant transactions={transactions} card={{ ...MOCK_CARD, balance }} />
              
              {/* Security Shield Card */}
              <div className="bg-slate-900 rounded-3xl shadow-2xl p-6 text-white border border-slate-800 group overflow-hidden relative">
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
                <h3 className="font-bold mb-4 flex items-center">
                  <span className="text-blue-500 mr-2">🛡️</span> Security Checkup
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">Your account is currently protected by 3-factor authentication. All systems operational.</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Last login from</span>
                    <span className="font-bold">London, UK</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Encryp. Status</span>
                    <span className="font-bold text-emerald-500">AES-256</span>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab('Security')}
                  className="w-full mt-6 py-3 bg-blue-600 rounded-xl text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
                >
                  Enter Security Center
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Analytics' && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 bg-white rounded-3xl border border-slate-100 shadow-sm animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-3xl mb-4 animate-bounce">📊</div>
            <h2 className="text-2xl font-bold text-slate-900">Advanced Analytics</h2>
            <p className="text-slate-500 max-w-md mt-2">Deep-dive financial reports and forecasting are currently being generated for your account. Check back in a few moments.</p>
          </div>
        )}

        {activeTab === 'Security' && <SecurityTab />}
      </main>
      
      {/* Footer disclaimer for simulated app */}
      <footer className="md:ml-64 p-8 text-center border-t border-slate-100">
        <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Nexus Security Protocol v4.2.0 • Secured by End-to-End Encryption</p>
      </footer>
    </div>
  );
};

export default App;
