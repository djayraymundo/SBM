
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import WalletView from './components/WalletView';
import { ViewMode, UserStats } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>(ViewMode.DASHBOARD);
  const [userStats] = useState<UserStats>({
    pointsBalance: 50000,
    commissionBalance: 1250.75,
    username: 'Agent_007_Admin'
  });

  const renderContent = () => {
    switch (currentView) {
      case ViewMode.DASHBOARD:
        return <DashboardView userStats={userStats} />;
      case ViewMode.POINTS_WALLET:
        return <WalletView title="Points Wallet Station" balance={userStats.pointsBalance} type="points" />;
      case ViewMode.COMMISSION_WALLET:
        return <WalletView title="Commission Wallet Station" balance={userStats.commissionBalance} type="commission" />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-12 bg-slate-800 rounded-xl shadow-2xl border border-slate-700 max-w-lg">
              <h2 className="text-3xl font-bold mb-4 text-amber-400">{currentView}</h2>
              <p className="text-slate-400">
                This administrative module is currently restricted to high-level system operators. 
                Please contact support if you require access to {currentView}.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#020617] overflow-hidden text-slate-200">
      {/* Navigation Sidebar (Left) */}
      <Sidebar activeView={currentView} onViewChange={setCurrentView} />

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto relative custom-scrollbar">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800 p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-900/20">
              <span className="font-black text-xl text-white">S</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-amber-200 to-white bg-clip-text text-transparent">
              SABONGMASTER PRO
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase text-slate-500 font-semibold tracking-wider">Master Balance</span>
              <span className="text-lg font-mono font-bold text-amber-400">₱{userStats.pointsBalance.toLocaleString()}</span>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div className="flex items-center gap-3 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-700">
              <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center border border-slate-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <span className="text-sm font-medium">{userStats.username}</span>
            </div>
          </div>
        </header>

        <div className="p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
