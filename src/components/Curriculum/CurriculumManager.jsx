import React from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  Circle, 
  Clock, 
  User, 
  Calendar, 
  Award, 
  ArrowRight,
  Layers,
  Sparkles
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const CurriculumManager = () => {
  const { 
    curriculumModules, 
    currentModuleId, 
    setCurrentModuleId, 
    activeModule,
    toggleLessonStatus,
    userRole
  } = useAppState();

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading font-extrabold text-2xl lg:text-3xl text-slate-100 tracking-tight">
              Curriculum Modules & Progress
            </h1>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              Module Manager
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Track syllabus progress, lesson completion status, and active module learning objectives.
          </p>
        </div>
      </div>

      {/* Module Overview Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {curriculumModules.map((mod) => {
          const isActive = mod.id === currentModuleId;
          return (
            <div
              key={mod.id}
              onClick={() => setCurrentModuleId(mod.id)}
              className={`glass-card rounded-3xl p-5 cursor-pointer interactive-transition border border-slate-800/80 flex flex-col justify-between gap-4 ${
                isActive 
                  ? 'ring-2 ring-indigo-500 border-indigo-500/40 bg-indigo-950/30 shadow-xl shadow-indigo-600/10' 
                  : 'hover:border-slate-700'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                    {mod.code}
                  </span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                    mod.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {mod.status}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-base text-slate-100 mt-1">{mod.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{mod.description}</p>
              </div>

              {/* Progress Indicator */}
              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">{mod.completedLessons} of {mod.totalLessons} Lessons</span>
                  <span className="font-extrabold text-indigo-300">{mod.progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${mod.progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Module Details & Lesson Checklist */}
      {activeModule && (
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-6">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">{activeModule.code}</span>
                <span className="text-slate-600">•</span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  Instructor: {activeModule.instructor}
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {activeModule.schedule}
                </span>
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-slate-100">{activeModule.title}</h2>
              <p className="text-xs text-slate-300 max-w-3xl">{activeModule.description}</p>
            </div>

            {/* Overall Progress Badge */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4 shrink-0">
              <div className="text-center">
                <span className="text-xs text-slate-400 font-medium">Syllabus Completion</span>
                <p className="text-2xl font-extrabold text-cyan-400">{activeModule.progress}%</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Current Topic Highlight */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/60 to-slate-900 border border-indigo-500/30 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping"></div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">Active Lesson Topic</span>
                <h4 className="font-bold text-sm text-slate-100">{activeModule.currentTopic}</h4>
              </div>
            </div>
            <span className="text-xs font-bold text-indigo-300 bg-indigo-500/20 px-3 py-1 rounded-xl border border-indigo-500/30">
              Sprint 4 Focused
            </span>
          </div>

          {/* Lesson Checklist */}
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-base text-slate-100 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              Interactive Lesson Roadmap
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeModule.lessons?.map((lesson, idx) => {
                const isDone = lesson.status === 'completed';
                return (
                  <div
                    key={lesson.id}
                    onClick={() => toggleLessonStatus(activeModule.id, lesson.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isDone 
                        ? 'bg-slate-950/80 border-emerald-500/30 text-slate-200' 
                        : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button className="shrink-0 text-emerald-400">
                        {isDone ? <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" /> : <Circle className="w-5 h-5 text-slate-600" />}
                      </button>
                      <div>
                        <h4 className={`text-xs sm:text-sm font-semibold ${isDone ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                          {idx + 1}. {lesson.title}
                        </h4>
                        <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> {lesson.duration}
                        </span>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isDone ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {isDone ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
