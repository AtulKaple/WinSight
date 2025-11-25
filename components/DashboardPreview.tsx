import React from 'react';
import { AreaChart, Area, Tooltip, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Lock, MoreHorizontal, ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'M', score: 62 },
  { name: 'T', score: 58 },
  { name: 'W', score: 65 },
  { name: 'T', score: 61 },
  { name: 'F', score: 72 },
  { name: 'S', score: 68 },
  { name: 'S', score: 75 },
];

const DashboardPreview: React.FC = () => {
  return (
    <div className="glass-panel-premium rounded-2xl overflow-hidden h-full flex flex-col relative group">
      
      {/* Subtle Holographic Border Accent */}
      <div className="absolute inset-0 rounded-2xl border border-white/40 pointer-events-none"></div>

      {/* Widget Header */}
      <div className="px-6 py-5 border-b border-slate-100/50 flex justify-between items-center bg-white/40 backdrop-blur-sm">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-emerald-700">
             <Lock size={10} strokeWidth={2.5} />
             <span className="text-[9px] font-bold uppercase tracking-wider">PHI Secure</span>
          </div>
        </div>
        <MoreHorizontal size={16} className="text-slate-400 opacity-60" />
      </div>

      <div className="p-6 flex flex-col gap-8 h-full bg-white/60">
        
        {/* Metric Section */}
        <div>
          <div className="flex justify-between items-end mb-6">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Vitality Index</p>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-light text-slate-900 tracking-tight">72.4</span>
                <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-100/50 px-2 py-0.5 rounded-full border border-emerald-100">
                  <ArrowUpRight size={10} className="mr-0.5" /> 4.2%
                </span>
              </div>
            </div>
          </div>

          <div className="h-[160px] w-full -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" opacity={0.5} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fill: '#94a3b8'}} 
                  dy={10}
                />
                <Tooltip 
                  cursor={{ stroke: '#94a3b8', strokeWidth: 1, strokeDasharray: '4 4' }}
                  contentStyle={{ 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    padding: '8px 12px',
                    fontSize: '12px',
                    background: 'rgba(255,255,255,0.95)'
                  }}
                  itemStyle={{ color: '#0f172a', fontWeight: 600 }}
                  labelStyle={{ display: 'none' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#0284c7" 
                  strokeWidth={2.5}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                  activeDot={{ r: 5, strokeWidth: 2, stroke: '#fff', fill: '#0284c7' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Card */}
        <div className="mt-auto bg-gradient-to-br from-white to-slate-50 rounded-xl border border-slate-100 p-5 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-center relative z-10">
            <div>
               <span className="text-[9px] font-bold text-white bg-slate-900 px-2 py-0.5 rounded-full mb-2 inline-block shadow-lg shadow-slate-900/20">DUE TODAY</span>
               <h4 className="text-sm font-semibold text-slate-800">Daily Assessment</h4>
            </div>
            <button className="w-8 h-8 rounded-full bg-slate-200/50 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPreview;