import React from 'react';
import { Check, Clock, X, AlertTriangle, MessageSquare, ChevronRight, User } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const StudentCard = ({ student, onOpenModal }) => {
  const { updateStudentAttendance, userRole } = useAppState();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'present':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Present
          </span>
        );
      case 'late':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            Late
          </span>
        );
      case 'absent':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
            Absent
          </span>
        );
      default:
        return null;
    }
  };

  const getRateColor = (rate) => {
    if (rate >= 90) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (rate >= 85) return 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10';
    if (rate >= 75) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-red-400 border-red-500/30 bg-red-500/10';
  };

  return (
    <div className="glass-card glass-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 border border-slate-800/80 relative overflow-hidden group">
      
      {/* Top Banner Alert if At Risk */}
      {student.atRisk && (
        <div className="absolute top-0 right-0 left-0 bg-gradient-to-r from-red-600/30 to-amber-600/30 border-b border-red-500/30 px-3 py-1 flex items-center justify-between text-[11px] font-bold text-red-300">
          <span className="flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-red-400 animate-pulse" />
            ATTENDANCE ALERT: AT RISK
          </span>
          <span>{student.attendanceRate}% Rate</span>
        </div>
      )}

      {/* Main Info Header */}
      <div className={`flex items-start justify-between gap-3 ${student.atRisk ? 'pt-4' : ''}`}>
        <div 
          onClick={() => onOpenModal(student)}
          className="flex items-center gap-3 cursor-pointer flex-1"
        >
          <img 
            src={student.avatar} 
            alt={student.name}
            className="w-12 h-12 rounded-2xl object-cover ring-2 ring-indigo-500/30 group-hover:ring-indigo-400 transition-all shadow-md"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';
            }}
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading font-bold text-base text-slate-100 group-hover:text-cyan-300 transition-colors">
                {student.name}
              </h3>
            </div>
            <p className="text-xs text-slate-400">{student.id} • {student.grade}</p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex flex-col items-end gap-1.5">
          {getStatusBadge(student.statusToday)}
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${getRateColor(student.attendanceRate)}`}>
            {student.attendanceRate}% Avg
          </span>
        </div>
      </div>

      {/* Tags & Quick Notes preview */}
      <div className="flex flex-wrap items-center gap-1.5">
        {student.tags.map((tag, idx) => (
          <span 
            key={idx}
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
              tag === 'At-Risk' 
                ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                : 'bg-slate-800 text-slate-300 border border-slate-700/60'
            }`}
          >
            {tag}
          </span>
        ))}
        {student.notes?.length > 0 && (
          <button 
            onClick={() => onOpenModal(student)}
            className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 ml-auto font-medium"
          >
            <MessageSquare className="w-3 h-3" />
            {student.notes.length} {student.notes.length === 1 ? 'note' : 'notes'}
          </button>
        )}
      </div>

      {/* Interactive Quick Attendance Action Bar (Teacher Role Controls) */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <span className="text-xs text-slate-400 font-medium">Mark Today:</span>
        <div className="flex items-center gap-1.5">
          
          {/* Present Button */}
          <button
            onClick={() => updateStudentAttendance(student.id, 'present')}
            disabled={userRole !== 'teacher'}
            title="Mark Present"
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 interactive-transition ${
              student.statusToday === 'present'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                : 'bg-slate-800/80 hover:bg-emerald-950/60 text-slate-300 hover:text-emerald-400 border border-slate-700/60'
            } ${userRole !== 'teacher' ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>Present</span>
          </button>

          {/* Late Button */}
          <button
            onClick={() => updateStudentAttendance(student.id, 'late')}
            disabled={userRole !== 'teacher'}
            title="Mark Late"
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 interactive-transition ${
              student.statusToday === 'late'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-slate-800/80 hover:bg-amber-950/60 text-slate-300 hover:text-amber-400 border border-slate-700/60'
            } ${userRole !== 'teacher' ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Late</span>
          </button>

          {/* Absent Button */}
          <button
            onClick={() => updateStudentAttendance(student.id, 'absent')}
            disabled={userRole !== 'teacher'}
            title="Mark Absent"
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 interactive-transition ${
              student.statusToday === 'absent'
                ? 'bg-red-500 text-white font-bold shadow-md shadow-red-500/20'
                : 'bg-slate-800/80 hover:bg-red-950/60 text-slate-300 hover:text-red-400 border border-slate-700/60'
            } ${userRole !== 'teacher' ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <X className="w-3.5 h-3.5" />
            <span>Absent</span>
          </button>
        </div>
      </div>

    </div>
  );
};
