import React, { useState } from 'react';
import { Search, Filter, Download, Calendar, CheckCircle2, Clock, XCircle, ArrowUpDown } from 'lucide-react';

export default function AttendanceLogsView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const logs = [
    { id: 'LOG-1001', name: 'Sarah Chen', role: 'Lead UI Architect', time: '08:52 AM', method: 'Geofence GPS', status: 'On Time', badge: 'emerald' },
    { id: 'LOG-1002', name: 'Marcus Vance', role: 'Senior Backend Engineer', time: '08:58 AM', method: 'Lobby QR Scanner', status: 'On Time', badge: 'emerald' },
    { id: 'LOG-1003', name: 'Elena Rostova', role: 'Product Designer', time: '09:14 AM', method: 'Web App Punch', status: 'Late', badge: 'amber' },
    { id: 'LOG-1004', name: 'Devon Miles', role: 'DevOps Lead', time: '09:28 AM', method: 'Manual Admin Punch', status: 'Late', badge: 'amber' },
    { id: 'LOG-1005', name: 'Priya Sharma', role: 'QA Automation Spec', time: '08:45 AM', method: 'Lobby QR Scanner', status: 'On Time', badge: 'emerald' },
    { id: 'LOG-1006', name: 'Alex Rivera', role: 'Cloud Architect', time: '--:--', method: 'Unexcused', status: 'Absent', badge: 'red' },
    { id: 'LOG-1007', name: 'Jessica Taylor', role: 'Frontend Engineer', time: '08:59 AM', method: 'Geofence GPS', status: 'On Time', badge: 'emerald' },
    { id: 'LOG-1008', name: 'Liam O\'Connor', role: 'Data Scientist', time: '09:05 AM', method: 'Web App Punch', status: 'On Time', badge: 'emerald' },
  ];

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.name.toLowerCase().includes(searchTerm.toLowerCase()) || log.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || log.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Attendance Logs & Record Ledger</h2>
          <p className="text-xs text-slate-400">View and audit historical punch-in entries across all check-in methods.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-700 flex items-center gap-2 transition-all">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span>Today (Aug 8, 2026)</span>
          </button>

          <button className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all">
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter employee or role..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-indigo-400" /> Status:
          </span>
          {['all', 'on time', 'late', 'absent'].map(filter => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-all ${
                statusFilter === filter 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Logs Table */}
      <div className="glass-card rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3.5 px-4">Log Ref</th>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Check-In Time</th>
                <th className="py-3.5 px-4">Authentication Method</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredLogs.map(log => (
                <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-cyan-400">{log.id}</td>
                  <td className="py-3.5 px-4 font-semibold text-white">
                    {log.name}
                    <span className="block text-[11px] font-normal text-slate-400">{log.role}</span>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-medium">{log.time}</td>
                  <td className="py-3.5 px-4 text-slate-300">{log.method}</td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      log.badge === 'emerald'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : log.badge === 'amber'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-red-500/20 text-red-300 border border-red-500/30'
                    }`}>
                      {log.badge === 'emerald' && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                      {log.badge === 'amber' && <Clock className="w-3 h-3 text-amber-400" />}
                      {log.badge === 'red' && <XCircle className="w-3 h-3 text-red-400" />}
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="text-xs text-indigo-400 hover:text-cyan-300 font-medium">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
