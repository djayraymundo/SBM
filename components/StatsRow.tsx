
import React from 'react';

interface StatsRowProps {
  label: string;
  value: string | number;
  color?: string;
}

const StatsRow: React.FC<StatsRowProps> = ({ label, value, color = 'text-slate-200' }) => {
  return (
    <div className="flex justify-between items-center py-2 border-b border-slate-800 last:border-0">
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</span>
      <span className={`text-sm font-bold ${color}`}>{value}</span>
    </div>
  );
};

export default StatsRow;
