
import React from 'react';

interface WalletViewProps {
  title: string;
  balance: number;
  type: 'points' | 'commission';
}

const WalletView: React.FC<WalletViewProps> = ({ title, balance, type }) => {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-[#0f172a] rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
        <div className="bg-slate-800/30 p-8 border-b border-slate-800">
          <h2 className="text-3xl font-black text-white mb-2">{title}</h2>
          <p className="text-slate-400">Manage your digital assets and track all transactions securely.</p>
        </div>
        
        <div className="p-8">
          <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Available Balance</p>
              <h3 className={`text-5xl font-mono font-black ${type === 'points' ? 'text-amber-400' : 'text-emerald-400'}`}>
                ₱{balance.toLocaleString()}
              </h3>
            </div>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-amber-500 text-black font-black rounded-xl hover:bg-amber-400 transition-colors uppercase text-sm tracking-wider">
                Deposit
              </button>
              <button className="px-8 py-4 bg-slate-800 text-white font-black rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors uppercase text-sm tracking-wider">
                Withdraw
              </button>
            </div>
          </div>

          <h4 className="text-lg font-bold text-white mb-6">Recent Transactions</h4>
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-800 hover:bg-slate-800 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${i % 2 === 0 ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {i % 2 === 0 ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11l5-5m0 0l5 5m-5-5v12" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                      )}
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{i % 2 === 0 ? 'Wallet Top-up' : 'Bet Placement'}</p>
                    <p className="text-xs text-slate-500">Oct {20 - i}, 2023 • 02:45 PM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-mono font-bold ${i % 2 === 0 ? 'text-green-500' : 'text-slate-300'}`}>
                    {i % 2 === 0 ? '+' : '-'} ₱{(i * 1250).toLocaleString()}
                  </p>
                  <p className="text-[10px] text-slate-500 font-mono">TXID: #SB928372{i}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletView;
