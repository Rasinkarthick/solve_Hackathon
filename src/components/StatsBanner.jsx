import React from 'react';
import { Users, CheckCircle2, Clock, AlertTriangle, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function StatsBanner() {
  const stats = [
    {
      id: 'total',
      title: 'Total Roster',
      value: '128',
      subtitle: 'Registered Active Staff',
      icon: Users,
      trend: '+4 this week',
      color: 'indigo',
      badgeBg: 'bg-indigo-600/20 text-indigo-300 border-indigo-500/30',
      iconBg: 'bg-indigo-600 text-white'
    },
    {
      id: 'present',
      title: 'Present Today',
      value: '112',
      subtitle: '87.5% Attendance Rate',
      icon: CheckCircle2,
      trend: '94% On-Time',
      color: 'cyan',
      badgeBg: 'bg-cyan-400/20 text-cyan-300 border-cyan-400/30',
      iconBg: 'bg-cyan-400 text-slate-950'
    },
    {
      id: 'late',
      title: 'Late Arrivals',
      value: '9',
      subtitle: 'Checked in > 09:15 AM',
      icon: Clock,
      trend: '-2 vs yesterday',
      color: 'amber',
      badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      iconBg: 'bg-amber-500 text-slate-950'
    },
    {
      id: 'absent',
      title: 'Absent / Unexcused',
      value: '7',
      subtitle: 'Action Needed',
      icon: AlertTriangle,
      trend: '3 Leaves Pending',
      color: 'red',
      badgeBg: 'bg-red-500/20 text-red-300 border-red-500/30',
      iconBg: 'bg-red-500 text-white'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div 
            key={stat.id}
            className="glass-card rounded-2xl p-4 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-slate-700/80 group"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.title}</p>
                <div className="flex items-baseline space-x-2 mt-1">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">{stat.value}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${stat.badgeBg} flex items-center gap-0.5`}>
                    <TrendingUp className="w-2.5 h-2.5" />
                    {stat.trend}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{stat.subtitle}</p>
              </div>

              <div className={`p-2.5 rounded-xl ${stat.iconBg} shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
