
import React, { useState } from 'react';
import { UserStats } from '../types';

interface SummaryRow {
  name: string;
  points: number;
  date: string;
}

const DashboardView: React.FC<{ userStats: UserStats }> = ({ userStats }) => {
  const [multiplier, setMultiplier] = useState("1x");
  const [commPercent, setCommPercent] = useState("1.5x");
  const [pointsOpen, setPointsOpen] = useState(true);
  const [commOpen, setCommOpen] = useState(false);

  const pointsData: SummaryRow[] = [
    { name: 'Incorporator', points: 1500000, date: '2023-10-24' },
    { name: 'Master Agent', points: 850000, date: '2023-10-24' },
    { name: 'Sub Operator', points: 420000, date: '2023-10-23' },
    { name: 'Guarantor', points: 125000, date: '2023-10-23' },
    { name: 'CSR', points: 25000, date: '2023-10-24' },
    { name: 'Player', points: 950000, date: '2023-10-24' },
  ];

  const totalPoints = pointsData.reduce((acc, curr) => acc + curr.points, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Section: Referral & Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Referral Box */}
        <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 shadow-lg">
          <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">Referral Link for Guarantor</label>
          <div className="flex gap-2">
            <input 
              readOnly 
              value="https://sabongmaster.pro/ref/guarantor/ag007" 
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm font-mono text-amber-400 focus:outline-none"
            />
            <button className="bg-slate-800 px-4 py-3 rounded-xl hover:bg-slate-700 transition-colors text-slate-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
            </button>
          </div>
        </div>

        {/* Operational Controls */}
        <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 shadow-lg flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Multiplier</label>
            <div className="flex gap-2">
              <input 
                type="text"
                value={multiplier}
                onChange={(e) => setMultiplier(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm font-bold text-white focus:outline-none focus:border-amber-500"
              />
              <button className="bg-amber-500 text-black px-4 py-2 rounded-xl text-xs font-black uppercase hover:bg-amber-400 transition-colors">Update</button>
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Commission %</label>
            <div className="flex gap-2">
              <input 
                type="text"
                value={commPercent}
                onChange={(e) => setCommPercent(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm font-bold text-white focus:outline-none focus:border-amber-500"
              />
              <button className="bg-amber-500 text-black px-4 py-2 rounded-xl text-xs font-black uppercase hover:bg-amber-400 transition-colors">Update</button>
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Current Commission', value: '12,450.00', color: 'text-emerald-400' },
          { label: 'Current Draw Wallet', value: '5,000.00', color: 'text-amber-400' },
          { label: 'Current Casino Wallet', value: '45,200.00', color: 'text-blue-400' },
          { label: 'Current Kabig Wallet', value: '1,200.50', color: 'text-red-400' },
        ].map((wallet, i) => (
          <div key={i} className="bg-[#0f172a] p-5 rounded-2xl border border-slate-800 shadow-md">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{wallet.label}</p>
            <p className={`text-xl font-mono font-bold ${wallet.color}`}>₱{wallet.value}</p>
          </div>
        ))}
      </div>

      {/* Accordions */}
      <div className="space-y-4">
        {/* Points Summary Accordion */}
        <div className="bg-[#0f172a] rounded-2xl border border-slate-800 overflow-hidden shadow-lg">
          <button 
            onClick={() => setPointsOpen(!pointsOpen)}
            className="w-full p-6 flex justify-between items-center bg-slate-800/20 hover:bg-slate-800/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-amber-500 rounded-full"></div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">Points Summary</h3>
            </div>
            <svg className={`w-6 h-6 text-slate-500 transition-transform ${pointsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </button>
          
          {pointsOpen && (
            <div className="p-0 border-t border-slate-800">
              <table className="w-full text-left">
                <thead className="bg-slate-900 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Name (Role)</th>
                    <th className="px-6 py-4">Total Points</th>
                    <th className="px-6 py-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {pointsData.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-slate-300">{row.name}</td>
                      <td className="px-6 py-4 text-sm font-mono font-bold text-amber-400">₱{row.points.toLocaleString()}</td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-500">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-800/40 border-t border-slate-800">
                  <tr>
                    <td className="px-6 py-4 text-sm font-black text-white uppercase italic">Total</td>
                    <td className="px-6 py-4 text-lg font-mono font-black text-amber-500">₱{totalPoints.toLocaleString()}</td>
                    <td className="px-6 py-4"></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>

        {/* Commission Summary Accordion */}
        <div className="bg-[#0f172a] rounded-2xl border border-slate-800 overflow-hidden shadow-lg">
          <button 
            onClick={() => setCommOpen(!commOpen)}
            className="w-full p-6 flex justify-between items-center bg-slate-800/20 hover:bg-slate-800/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">Commission Summary</h3>
            </div>
            <svg className={`w-6 h-6 text-slate-500 transition-transform ${commOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </button>
          
          {commOpen && (
            <div className="p-0 border-t border-slate-800">
              <table className="w-full text-left">
                <thead className="bg-slate-900 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Name (Role)</th>
                    <th className="px-6 py-4">Total Points</th>
                    <th className="px-6 py-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {pointsData.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-slate-300">{row.name}</td>
                      <td className="px-6 py-4 text-sm font-mono font-bold text-emerald-400">₱{(row.points * 0.05).toLocaleString()}</td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-500">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
