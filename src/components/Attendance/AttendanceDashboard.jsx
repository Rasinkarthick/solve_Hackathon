import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  Clock, 
  UserX, 
  ShieldAlert, 
  Search, 
  Filter, 
  CheckCircle, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { StudentCard } from './StudentCard';
import { StudentModal } from './StudentModal';

export const AttendanceDashboard = () => {
  const { 
    students, 
    stats, 
    searchQuery, 
    setSearchQuery, 
    filterStatus, 
    setFilterStatus,
    selectedStudentId,
    setSelectedStudentId,
    updateStudentAttendance,
    userRole,
    showToast
  } = useAppState();

  const activeStudent = students.find((s) => s.id === selectedStudentId);

  // Filter students based on search & status filter
  const filteredStudents = students.filter((student) => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.grade.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filterStatus === 'all') return true;
    if (filterStatus === 'present') return student.statusToday === 'present';
    if (filterStatus === 'late') return student.statusToday === 'late';
    if (filterStatus === 'absent') return student.statusToday === 'absent';
    if (filterStatus === 'atRisk') return student.atRisk;

    return true;
  });

  const handleMarkAllPresent = () => {
    if (userRole !== 'teacher') return;
    students.forEach((s) => updateStudentAttendance(s.id, 'present'));
    showToast('Batch Action: Marked all students present for today!', 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading font-extrabold text-2xl lg:text-3xl text-slate-100 tracking-tight">
              Live Attendance Manager
            </h1>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
              Real-time Sync
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Track daily attendance, monitor at-risk alerts, and manage student participation.
          </p>
        </div>

        {/* Batch Action Buttons (Teacher Only) */}
        {userRole === 'teacher' && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleMarkAllPresent}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/20 interactive-transition"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Mark All Present</span>
            </button>
          </div>
        )}
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        
        {/* Total Enrolled */}
        <div 
          onClick={() => setFilterStatus('all')}
          className={`p-4 rounded-2xl glass-card cursor-pointer interactive-transition ${
            filterStatus === 'all' ? 'ring-2 ring-indigo-500 border-indigo-500/40 bg-indigo-950/30' : ''
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Enrolled</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-heading font-extrabold text-slate-100 mt-2">{stats.totalStudents}</p>
          <span className="text-[11px] text-slate-500 mt-1 block">Active Class Roster</span>
        </div>

        {/* Present Today */}
        <div 
          onClick={() => setFilterStatus('present')}
          className={`p-4 rounded-2xl glass-card cursor-pointer interactive-transition ${
            filterStatus === 'present' ? 'ring-2 ring-emerald-500 border-emerald-500/40 bg-emerald-950/30' : ''
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Present Today</span>
            <UserCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-heading font-extrabold text-emerald-400 mt-2">{stats.presentToday}</p>
          <span className="text-[11px] text-emerald-500/80 mt-1 block">
            {Math.round((stats.presentToday / (stats.totalStudents || 1)) * 100)}% of class
          </span>
        </div>

        {/* Late Today */}
        <div 
          onClick={() => setFilterStatus('late')}
          className={`p-4 rounded-2xl glass-card cursor-pointer interactive-transition ${
            filterStatus === 'late' ? 'ring-2 ring-amber-500 border-amber-500/40 bg-amber-950/30' : ''
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Late Arrivals</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-heading font-extrabold text-amber-400 mt-2">{stats.lateToday}</p>
          <span className="text-[11px] text-amber-500/80 mt-1 block">Arrived &lt; 20m late</span>
        </div>

        {/* Absent Today */}
        <div 
          onClick={() => setFilterStatus('absent')}
          className={`p-4 rounded-2xl glass-card cursor-pointer interactive-transition ${
            filterStatus === 'absent' ? 'ring-2 ring-red-500 border-red-500/40 bg-red-950/30' : ''
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Absent Today</span>
            <UserX className="w-4 h-4 text-red-400" />
          </div>
          <p className="text-2xl lg:text-3xl font-heading font-extrabold text-red-400 mt-2">{stats.absentToday}</p>
          <span className="text-[11px] text-red-500/80 mt-1 block">Alerts dispatched</span>
        </div>

        {/* At-Risk Count */}
        <div 
          onClick={() => setFilterStatus('atRisk')}
          className={`p-4 rounded-2xl glass-card cursor-pointer interactive-transition col-span-2 sm:col-span-1 ${
            filterStatus === 'atRisk' ? 'ring-2 ring-red-500 border-red-500/40 bg-red-950/40' : ''
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span className="text-red-400 font-bold">At-Risk Alert</span>
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
          </div>
          <p className="text-2xl lg:text-3xl font-heading font-extrabold text-red-400 mt-2">{stats.atRiskCount}</p>
          <span className="text-[11px] text-red-400/80 mt-1 block">&lt; 85% attendance rate</span>
        </div>

      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl glass-card flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border border-slate-800">
        
        {/* Search Box */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student by name, ID or grade..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline mr-1">Filter:</span>
          
          {[
            { id: 'all', label: 'All' },
            { id: 'present', label: 'Present' },
            { id: 'late', label: 'Late' },
            { id: 'absent', label: 'Absent' },
            { id: 'atRisk', label: 'At Risk ⚠️' },
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setFilterStatus(pill.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap interactive-transition ${
                filterStatus === pill.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {pill.label}
            </button>
          ))}

          {(searchQuery || filterStatus !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterStatus('all');
              }}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 text-xs flex items-center gap-1 ml-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Student Grid Section */}
      <div>
        <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
          <span>Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students</span>
          <span className="hidden sm:inline">Click student card to open notes & log history</span>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredStudents.map((student) => (
              <StudentCard 
                key={student.id} 
                student={student}
                onOpenModal={(s) => setSelectedStudentId(s.id)} 
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-3xl glass-card border border-slate-800 space-y-3">
            <Users className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-300">No Students Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No student matching "{searchQuery}" under the selected filter category. Try clearing filters.
            </p>
          </div>
        )}
      </div>

      {/* Student Detail Modal */}
      {selectedStudentId && (
        <StudentModal 
          student={activeStudent}
          onClose={() => setSelectedStudentId(null)}
        />
      )}

    </div>
  );
};
