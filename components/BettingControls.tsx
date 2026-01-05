
import React, { useState } from 'react';

interface BettingControlsProps {
  onBet: (amount: number, type: 'MERON' | 'WALA') => void;
  pointsBalance: number;
}

const BettingControls: React.FC<BettingControlsProps> = ({ onBet, pointsBalance }) => {
  const [amount, setAmount] = useState<number>(500);
  const [selectedSide, setSelectedSide] = useState<'MERON' | 'WALA' | null>(null);

  const presets = [100, 500, 1000, 5000, 10000];

  const handlePlaceBet = () => {
    if (!selectedSide) {
      alert("Please select a side (Meron or Wala)!");
      return;
    }
    onBet(amount, selectedSide);
    alert(`Bet of ₱${amount.toLocaleString()} placed on ${selectedSide}!`);
  };

  return (
    <div className="bg-[#0f172a] rounded-2xl border border-slate-800 p-6 shadow-xl">
      <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-6">Betting Terminal</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-8">
        <button 
          onClick={() => setSelectedSide('MERON')}
          className={`relative group h-32 rounded-xl border-2 transition-all duration-300 overflow-hidden ${
            selectedSide === 'MERON' ? 'border-red-500 bg-red-500/10 shadow-lg shadow-red-900/20' : 'border-slate-800 hover:border-red-500/50 bg-slate-800/20'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-red-500/20 to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <span className={`text-2xl font-black italic tracking-tighter ${selectedSide === 'MERON' ? 'text-red-500' : 'text-slate-500'}`}>MERON</span>
            <span className="text-xs font-bold text-slate-400 mt-1">PAYOUT: 1.90</span>
          </div>
        </button>

        <button 
          onClick={() => setSelectedSide('WALA')}
          className={`relative group h-32 rounded-xl border-2 transition-all duration-300 overflow-hidden ${
            selectedSide === 'WALA' ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-900/20' : 'border-slate-800 hover:border-blue-500/50 bg-slate-800/20'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <span className={`text-2xl font-black italic tracking-tighter ${selectedSide === 'WALA' ? 'text-blue-500' : 'text-slate-500'}`}>WALA</span>
            <span className="text-xs font-bold text-slate-400 mt-1">PAYOUT: 1.95</span>
          </div>
        </button>
      </div>

      <div className="mb-6">
        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Bet Amount (PHP)</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500 font-bold">₱</span>
          <input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 pl-10 pr-4 text-xl font-mono font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
            placeholder="0.00"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-8">
        {presets.map(val => (
          <button 
            key={val}
            onClick={() => setAmount(val)}
            className="py-2.5 rounded-lg bg-slate-800 text-slate-300 text-sm font-bold border border-slate-700 hover:bg-slate-700 transition-colors"
          >
            +{val.toLocaleString()}
          </button>
        ))}
        <button 
          onClick={() => setAmount(pointsBalance)}
          className="py-2.5 rounded-lg bg-amber-600/10 text-amber-500 text-xs font-black border border-amber-500/20 hover:bg-amber-500/20 transition-colors uppercase"
        >
          Max Bet
        </button>
      </div>

      <button 
        onClick={handlePlaceBet}
        disabled={!selectedSide || amount <= 0}
        className="w-full py-5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-black text-lg uppercase tracking-widest shadow-xl shadow-amber-900/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:grayscale disabled:pointer-events-none"
      >
        Place Bet Now
      </button>

      <p className="mt-4 text-center text-[10px] text-slate-500 font-medium">
        Available points: <span className="text-amber-500/80 font-bold">₱{pointsBalance.toLocaleString()}</span>
      </p>
    </div>
  );
};

export default BettingControls;
