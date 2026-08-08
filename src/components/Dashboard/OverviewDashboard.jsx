import React from 'react';
import { 
  Users, 
  UserCheck, 
  ShieldAlert, 
  BookOpen, 
  Activity, 
  ArrowUpRight, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Sparkles,
  ChevronRight,
  Zap
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const OverviewDashboard = () => {
  const { 
    students, 
    stats, 
    activeModule, 
    activityLogs, 
    setActiveTab, 
    updateStudentAttendance,
    setSelectedStudentId,
    userRole
  } = useAppState();

  const atRiskStudents = students.filter((s) => s.atRisk);
  const recentActivities = activityLogs.slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900/80 via-slate-900 to-cyan-950/80 p-6 lg:p-8 border border-indigo-500/20 shadow-2xl">
        <div className="absolute top-0 right-0 -translate-y-6 translate-x-6 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-indigo-500/20 text-cyan-300 border border-indigo-500/30 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 fill-cyan-300" />
                Live Classroom Dashboard
              </span>
              <span className="text-xs text-slate-400">Sprint Hours 0:00 - 5:00</span>
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
              Live Attendance & Curriculum Hub
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Centralized state control active. Monitoring {stats.totalStudents} enrolled students, active module <strong className="text-cyan-400">{activeModule?.code}</strong>, and real-time classroom participation.
            </p>
          </div>

          {/* Quick Action Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveTab('attendance')}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 interactive-transition"
            >
              <UserCheck className="w-4 h-4" />
              <span>Manage Attendance</span>
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 border border-slate-700 interactive-transition"
            >
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Log Activity</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        {/* Attendance Rate */}
        <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Overall Attendance Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-heading font-extrabold text-emerald-400">{stats.overallAttendanceRate}%</p>
          <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400" style={{ width: `${stats.overallAttendanceRate}%` }}></div>
          </div>
        </div>

        {/* Present Today */}
        <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Present Today</span>
            <UserCheck className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-3xl font-heading font-extrabold text-slate-100">{stats.presentToday} <span className="text-xs text-slate-400 font-normal">/ {stats.totalStudents}</span></p>
          <span className="text-[11px] text-slate-400 block">{stats.lateToday} Arrived Late</span>
        </div>

        {/* At-Risk Alert */}
        <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>At-Risk Students</span>
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
          </div>
          <p className="text-3xl font-heading font-extrabold text-red-400">{stats.atRiskCount}</p>
          <span className="text-[11px] text-red-400/80 block">Requires intervention</span>
        </div>

        {/* Active Module Progress */}
        <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Module Syllabus</span>
            <BookOpen className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-3xl font-heading font-extrabold text-cyan-400">{activeModule?.progress}%</p>
          <span className="text-[11px] text-slate-400 block">{activeModule?.code} • {activeModule?.completedLessons}/{activeModule?.totalLessons} Lessons</span>
        </div>

      </div>

      {/* Main Grid: At-Risk & Quick Attendance + Activity Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 cols): At-Risk Alert Panel + Quick Student Table */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* At-Risk Warning Box */}
          {atRiskStudents.length > 0 && (
            <div className="glass-card rounded-3xl p-5 border border-red-500/30 bg-red-950/20 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4 animate-bounce" />
                  <span>Immediate Attention Needed: {atRiskStudents.length} At-Risk Student(s)</span>
                </div>
                <button 
                  onClick={() => setActiveTab('attendance')} 
                  className="text-xs font-semibold text-red-300 hover:underline flex items-center gap-1"
                >
                  View All Attendance <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {atRiskStudents.map((s) => (
                  <div 
                    key={s.id}
                    className="p-3.5 rounded-2xl bg-slate-950/70 border border-red-500/20 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img src={s.avatar} alt={s.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-red-500/40 shrink-0" />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-200 truncate">{s.name}</h4>
                        <p className="text-[10px] text-red-400 font-mono">{s.attendanceRate}% Rate • {s.absentCount} Absences</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateStudentAttendance(s.id, 'present')}
                        disabled={userRole !== 'teacher'}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 transition-colors"
                      >
                        Mark Present
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Roster Snapshot */}
          <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-base text-slate-100">Quick Class Attendance Roster</h3>
                <p className="text-xs text-slate-400">Click student row to review quick notes or change status</p>
              </div>
              <button 
                onClick={() => setActiveTab('attendance')} 
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                Full Attendance Grid <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-slate-800/80">
              {students.slice(0, 6).map((s) => (
                <div 
                  key={s.id}
                  onClick={() => setSelectedStudentId(s.id)}
                  className="py-3 flex items-center justify-between gap-4 hover:bg-slate-800/30 px-2 rounded-xl cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img src={s.avatar} alt={s.name} className="w-9 h-9 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{s.name}</h4>
                      <p className="text-[10px] text-slate-400">{s.id} • {s.grade}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      s.statusToday === 'present' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                        : s.statusToday === 'late'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        : 'bg-red-500/10 text-red-400 border border-red-500/30'
                    }`}>
                      {s.statusToday.toUpperCase()}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-300">{s.attendanceRate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (1 col): Recent Activity Feed Widget */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Active Curriculum Module Widget */}
          <div className="glass-card rounded-3xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">{activeModule?.code}</span>
              <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded-md">{activeModule?.status}</span>
            </div>
            <h3 className="font-heading font-bold text-base text-slate-100">{activeModule?.title}</h3>
            <p className="text-xs text-slate-400">{activeModule?.currentTopic}</p>
            <div className="pt-2 border-t border-slate-800">
              <button 
                onClick={() => setActiveTab('curriculum')}
                className="w-full py-2 text-center text-xs font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-xl transition-all"
              >
                View Syllabus Roadmap &rarr;
              </button>
            </div>
          </div>

          {/* Activity Feed Widget */}
          <div className="glass-card rounded-3xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-slate-100 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                Recent Classroom Activity
              </h3>
              <button 
                onClick={() => setActiveTab('activity')}
                className="text-[11px] font-semibold text-emerald-400 hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {recentActivities.map((act) => (
                <div key={act.id} className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">{act.studentName}</span>
                    <span className="text-[10px] text-slate-500">{act.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2">{act.description}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-bold text-indigo-400">{act.activityType}</span>
                    <span className="text-[10px] font-extrabold text-cyan-400">{act.points}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
