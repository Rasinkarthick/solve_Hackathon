import React, { useState } from 'react';
import { X, MessageSquare, Send, Calendar, UserCheck, ShieldAlert, Award, Clock } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const StudentModal = ({ student, onClose }) => {
  const { addStudentNote, updateStudentAttendance, attendanceLogs, userRole } = useAppState();
  const [noteText, setNoteText] = useState('');

  if (!student) return null;

  const handleSubmitNote = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addStudentNote(student.id, noteText);
    setNoteText('');
  };

  const studentLogs = attendanceLogs.filter((log) => log.studentId === student.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <img 
              src={student.avatar} 
              alt={student.name}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/40"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';
              }}
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-heading font-extrabold text-xl text-slate-100">{student.name}</h2>
                {student.atRisk && (
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-red-500/20 text-red-400 border border-red-500/40 flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> At Risk
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">{student.id} • {student.grade}</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/80 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-medium">Overall Rate</span>
              <p className={`text-xl font-extrabold mt-0.5 ${student.attendanceRate >= 85 ? 'text-emerald-400' : 'text-red-400'}`}>
                {student.attendanceRate}%
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-medium">Present</span>
              <p className="text-xl font-extrabold text-emerald-400 mt-0.5">{student.presentCount} days</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-medium">Late</span>
              <p className="text-xl font-extrabold text-amber-400 mt-0.5">{student.lateCount} days</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-medium">Absent</span>
              <p className="text-xl font-extrabold text-red-400 mt-0.5">{student.absentCount} days</p>
            </div>
          </div>

          {/* Quick Status Control Bar */}
          <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-800 flex items-center justify-between gap-4">
            <div className="text-sm font-semibold text-slate-200">Current Status Today:</div>
            <div className="flex items-center gap-2">
              {['present', 'late', 'absent'].map((st) => (
                <button
                  key={st}
                  onClick={() => updateStudentAttendance(student.id, st)}
                  disabled={userRole !== 'teacher'}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
                    student.statusToday === st
                      ? st === 'present'
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                        : st === 'late'
                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                        : 'bg-red-500 text-white shadow-md shadow-red-500/20'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Add Note Section */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-400" />
              Teacher Notes & Observations
            </h4>

            {userRole === 'teacher' && (
              <form onSubmit={handleSubmitNote} className="flex items-center gap-2">
                <input 
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder='Add note (e.g., "Great presentation in class", "Needs review")...'
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!noteText.trim()}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-600/30"
                >
                  <Send className="w-4 h-4" />
                  <span>Post</span>
                </button>
              </form>
            )}

            {/* Notes List */}
            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {student.notes && student.notes.length > 0 ? (
                student.notes.map((note) => (
                  <div key={note.id} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-indigo-300">{note.author}</span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {note.date}
                      </span>
                    </div>
                    <p className="text-sm text-slate-200">{note.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 italic py-2">No notes added yet for this student.</p>
              )}
            </div>
          </div>

          {/* Attendance History Audit Log */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              Recent Attendance Log History
            </h4>
            
            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {studentLogs.length > 0 ? (
                studentLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/60 text-xs">
                    <span className="text-slate-400">{log.timestamp} • {log.date}</span>
                    <span className="text-slate-300">
                      Status changed to <strong className="text-cyan-300 uppercase">{log.newStatus}</strong>
                    </span>
                    <span className="text-[10px] text-slate-500">{log.author}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 italic">No attendance status modifications recorded during current session.</p>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
