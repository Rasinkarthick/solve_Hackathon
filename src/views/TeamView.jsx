import React, { useState } from 'react';
import { Search, Mail, Phone, MapPin, ShieldCheck, CheckCircle2, Clock, XCircle } from 'lucide-react';

export default function TeamView() {
  const [search, setSearch] = useState('');

  const members = [
    { name: 'Sarah Chen', role: 'Lead UI Architect', dept: 'Engineering', status: 'Present', time: '08:52 AM', email: 'sarah.chen@company.io', badge: 'emerald' },
    { name: 'Marcus Vance', role: 'Senior Backend Engineer', dept: 'Engineering', status: 'Present', time: '08:58 AM', email: 'marcus.v@company.io', badge: 'emerald' },
    { name: 'Elena Rostova', role: 'Product Designer', dept: 'Design', status: 'Late', time: '09:14 AM', email: 'elena.r@company.io', badge: 'amber' },
    { name: 'Devon Miles', role: 'DevOps Lead', dept: 'Infrastructure', status: 'Late', time: '09:28 AM', email: 'devon.m@company.io', badge: 'amber' },
    { name: 'Priya Sharma', role: 'QA Automation Spec', dept: 'Quality', status: 'Present', time: '08:45 AM', email: 'priya.s@company.io', badge: 'emerald' },
    { name: 'Alex Rivera', role: 'Cloud Architect', dept: 'Infrastructure', status: 'Absent', time: 'Not Punched', email: 'alex.r@company.io', badge: 'red' },
  ];

  const filtered = members.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.dept.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Team Directory & Status</h2>
          <p className="text-xs text-slate-400">Live roster monitoring individual presence & contact details.</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search team member or department..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Grid of Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((m, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-5 border border-slate-800 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl group">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 shadow-md">
                  <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center font-bold text-sm text-white">
                    {m.name.split(' ').map(n=>n[0]).join('')}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">{m.name}</h4>
                  <p className="text-xs text-slate-400">{m.role}</p>
                </div>
              </div>

              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                m.badge === 'emerald'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                  : m.badge === 'amber'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                  : 'bg-red-500/20 text-red-300 border-red-500/30'
              }`}>
                {m.status}
              </span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Department:</span>
                <span className="text-slate-200 font-medium">{m.dept}</span>
              </div>
              <div className="flex justify-between">
                <span>Today's Punch:</span>
                <span className="text-cyan-300 font-mono font-medium">{m.time}</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="truncate max-w-[180px] text-[11px] text-slate-500">{m.email}</span>
                <button className="p-1 rounded-lg text-indigo-400 hover:text-white hover:bg-indigo-600/20">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
