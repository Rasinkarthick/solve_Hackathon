import React from 'react';
import { BarChart3, TrendingUp, Users, Clock, Award, ShieldAlert } from 'lucide-react';

export default function AnalyticsView() {
  const metrics = [
    { title: 'Avg Arrival Time', value: '08:54 AM', delta: '4 mins earlier', isPositive: true },
    { title: 'Punctuality Rate', value: '94.2%', delta: '+2.1% this month', isPositive: true },
    { title: 'Remote vs In-Office', value: '32 / 96', delta: '25% Remote ratio', isPositive: true },
    { title: 'Overtime Hours', value: '142 hrs', delta: '-12% vs last month', isPositive: true },
  ];

  return (
    <div className="space-y-6">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="glass-card p-4 rounded-2xl border border-slate-800">
            <p className="text-xs text-slate-400 font-medium">{m.title}</p>
            <h3 className="text-2xl font-extrabold text-white mt-1">{m.value}</h3>
            <span className="text-[11px] text-cyan-400 font-semibold mt-1 inline-block">
              {m.delta}
            </span>
          </div>
        ))}
      </div>

      {/* Main Analytics Visual Charts Mock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Breakdown Bar Chart */}
        <div className="lg:col-span-2 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                Weekly Attendance Trend
              </h3>
              <p className="text-xs text-slate-400">Daily check-in volume vs expected roster</p>
            </div>
            <span className="text-xs text-indigo-400 bg-indigo-600/10 px-2.5 py-1 rounded-lg border border-indigo-500/20 font-medium">
              Aug 02 - Aug 08
            </span>
          </div>

          <div className="h-64 flex items-end justify-between gap-3 pt-8 pb-2 px-4 bg-slate-900/60 rounded-xl border border-slate-800">
            {[
              { day: 'Mon', count: 118, pct: '92%' },
              { day: 'Tue', count: 124, pct: '97%' },
              { day: 'Wed', count: 122, pct: '95%' },
              { day: 'Thu', count: 120, pct: '94%' },
              { day: 'Fri', count: 115, pct: '90%' },
              { day: 'Sat', count: 45, pct: '35%' },
              { day: 'Sun', count: 20, pct: '15%' },
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <span className="text-[10px] text-cyan-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                  {bar.count}
                </span>
                <div 
                  className="w-full max-w-[36px] bg-gradient-to-t from-indigo-600 via-indigo-500 to-cyan-400 rounded-t-lg group-hover:brightness-125 transition-all shadow-lg"
                  style={{ height: bar.pct }}
                />
                <span className="text-xs text-slate-400 font-medium">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Punctuality Distribution Pie/Radial Placeholder */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-400" />
              Punctuality Breakdown
            </h3>
            <p className="text-xs text-slate-400">Classification of staff check-in timing</p>
          </div>

          <div className="relative w-40 h-40 mx-auto rounded-full border-8 border-indigo-600/30 flex items-center justify-center bg-slate-900 shadow-inner">
            <div className="text-center">
              <span className="text-2xl font-extrabold text-white block">87.5%</span>
              <span className="text-[10px] text-cyan-400 font-bold uppercase">Optimal Rate</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span> On-Time (Early/Exact)
              </span>
              <span className="font-bold text-white">87.5%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Grace Period (5-15m)
              </span>
              <span className="font-bold text-amber-300">7.0%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> Unexcused Late (&gt;15m)
              </span>
              <span className="font-bold text-red-400">5.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
