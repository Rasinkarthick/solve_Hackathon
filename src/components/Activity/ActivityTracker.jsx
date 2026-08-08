import React, { useState } from 'react';
import { 
  Activity, 
  Plus, 
  Send, 
  Trophy, 
  Sparkles, 
  Award, 
  Clock, 
  CheckCircle2, 
  MessageSquare, 
  Code, 
  BookOpen,
  Zap,
  Filter
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const ActivityTracker = () => {
  const { students, activityLogs, addActivityLog, userRole, activeModule } = useAppState();

  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [activityType, setActivityType] = useState('Presentation');
  const [description, setDescription] = useState('');
  const [points, setPoints] = useState('+10 XP');
  const [badgeColor, setBadgeColor] = useState('indigo');
  const [filterType, setFilterType] = useState('all');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !selectedStudentId) return;

    addActivityLog({
      studentId: selectedStudentId,
      activityType,
      description,
      points,
      badgeColor,
    });

    setDescription('');
  };

  const getBadgeStyle = (color) => {
    switch (color) {
      case 'emerald':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'cyan':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      case 'amber':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'purple':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'red':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'indigo':
      default:
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30';
    }
  };

  const filteredLogs = activityLogs.filter((log) => {
    if (filterType === 'all') return true;
    return log.activityType.toLowerCase().includes(filterType.toLowerCase());
  });

  // Calculate student XP leaderboard
  const studentXpMap = {};
  activityLogs.forEach((log) => {
    const xpVal = parseInt(log.points?.replace(/[^0-9]/g, '')) || 10;
    studentXpMap[log.studentId] = (studentXpMap[log.studentId] || 0) + xpVal;
  });

  const leaderboard = students
    .map((s) => ({
      ...s,
      totalXp: studentXpMap[s.id] || 0,
    }))
    .sort((a, b) => b.totalXp - a.totalXp)
    .slice(0, 4);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading font-extrabold text-2xl lg:text-3xl text-slate-100 tracking-tight">
              Real-Time Activity Feed
            </h1>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Live Feed
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Log student achievements, interactive contributions, and lesson engagement in real time.
          </p>
        </div>
      </div>

      {/* Main Grid: Form + Live Stream + Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (1 col): Add Activity Form (Teacher Control) */}
        <div className="lg:col-span-1 space-y-6">
          
          {userRole === 'teacher' ? (
            <div className="glass-card rounded-3xl p-5 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-base text-slate-100 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-indigo-400" />
                  Log New Student Activity
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400">
                  {activeModule.code}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                {/* Select Student */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Select Student:</label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:outline-none focus:border-indigo-500"
                  >
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.id})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Activity Type */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Activity Category:</label>
                  <select
                    value={activityType}
                    onChange={(e) => setActivityType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Presentation">Presentation / Demo</option>
                    <option value="Code Challenge">Code Challenge</option>
                    <option value="Quiz Complete">Quiz Assessment</option>
                    <option value="Peer Review">Peer Code Review</option>
                    <option value="Discussion">Classroom Discussion</option>
                    <option value="Lab Submission">Lab Assignment</option>
                  </select>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Activity Details:</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe engagement (e.g., 'Demonstrated custom hooks setup')..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>

                {/* XP Award & Color */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-medium">XP Reward:</label>
                    <select
                      value={points}
                      onChange={(e) => setPoints(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:outline-none"
                    >
                      <option value="+5 XP">+5 XP (Minor)</option>
                      <option value="+10 XP">+10 XP (Standard)</option>
                      <option value="+15 XP">+15 XP (Major)</option>
                      <option value="+20 XP">+20 XP (Outstanding)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-medium">Badge Color:</label>
                    <select
                      value={badgeColor}
                      onChange={(e) => setBadgeColor(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:outline-none"
                    >
                      <option value="indigo">Indigo Glow</option>
                      <option value="emerald">Emerald Green</option>
                      <option value="cyan">Electric Cyan</option>
                      <option value="amber">Amber Gold</option>
                      <option value="purple">Purple Mist</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!description.trim()}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 interactive-transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  <span>Publish Activity to Feed</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-5 border border-slate-800 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-cyan-400 mx-auto" />
              <h3 className="font-heading font-bold text-sm text-slate-200">Student Viewing Mode</h3>
              <p className="text-xs text-slate-400">
                You are currently viewing live class activity logs. Switch to Teacher role in header to post new logs.
              </p>
            </div>
          )}

          {/* Student Engagement Leaderboard Spotlight */}
          <div className="glass-card rounded-3xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-slate-100 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                Engagement Spotlight
              </h3>
              <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
                Top XP
              </span>
            </div>

            <div className="space-y-3">
              {leaderboard.map((student, idx) => (
                <div key={student.id} className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
                      idx === 0 ? 'bg-amber-400 text-slate-950' : idx === 1 ? 'bg-slate-300 text-slate-950' : 'bg-amber-700 text-white'
                    }`}>
                      {idx + 1}
                    </span>
                    <img 
                      src={student.avatar} 
                      alt={student.name}
                      className="w-8 h-8 rounded-xl object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';
                      }}
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{student.name}</h4>
                      <p className="text-[10px] text-slate-400">{student.attendanceRate}% Attendance</p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-cyan-400">{student.totalXp} XP</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (2 cols): Live Activity Stream List */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Feed Filter Header */}
          <div className="p-4 rounded-2xl glass-card flex flex-wrap items-center justify-between gap-3 border border-slate-800">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              Live Activity Stream ({filteredLogs.length})
            </span>

            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {['all', 'Presentation', 'Code Challenge', 'Quiz', 'Discussion'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize whitespace-nowrap interactive-transition ${
                    filterType === type
                      ? 'bg-emerald-600 text-slate-950 font-bold shadow-md shadow-emerald-600/20'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Feed Stream Cards */}
          <div className="space-y-3">
            {filteredLogs.length > 0 ? (
              filteredLogs.map((act) => (
                <div 
                  key={act.id} 
                  className="glass-card glass-card-hover rounded-2xl p-4 sm:p-5 border border-slate-800/80 flex items-start gap-3 sm:gap-4 animate-slide-up"
                >
                  <img 
                    src={act.avatar} 
                    alt={act.studentName}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl object-cover ring-2 ring-indigo-500/20 shrink-0"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';
                    }}
                  />

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <h4 className="font-heading font-bold text-sm text-slate-100">{act.studentName}</h4>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${getBadgeStyle(act.badgeColor)}`}>
                          {act.activityType}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        {act.timestamp}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{act.description}</p>

                    <div className="flex items-center justify-between pt-1 text-[11px]">
                      <span className="text-slate-500 font-mono">{act.moduleCode} • {act.moduleTitle}</span>
                      <span className="font-extrabold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md border border-cyan-500/30">
                        {act.points}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center rounded-3xl glass-card border border-slate-800">
                <Activity className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-xs text-slate-400">No activity logs matching category filter "{filterType}".</p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
