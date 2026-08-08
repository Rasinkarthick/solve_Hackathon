import React from 'react';
import { 
  Zap, 
  UserCheck, 
  GraduationCap, 
  Menu, 
  X, 
  RotateCcw, 
  BookOpen, 
  ShieldAlert,
  ChevronDown
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const Navbar = () => {
  const { 
    userRole, 
    setUserRole, 
    curriculumModules, 
    currentModuleId, 
    setCurrentModuleId,
    activeModule,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    resetToSeedData,
    stats
  } = useAppState();

  return (
    <header className="sticky top-0 z-40 glass-header px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Brand & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-indigo-400" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-cyan-300">
                  EduPulse
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  Live Sprint
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Live Attendance & Curriculum Hub</p>
            </div>
          </div>
        </div>

        {/* Center: Module Quick Switcher */}
        <div className="hidden md:flex items-center gap-2 bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-1.5">
          <BookOpen className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-medium text-slate-400">Module:</span>
          <select 
            value={currentModuleId}
            onChange={(e) => setCurrentModuleId(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer pr-2"
          >
            {curriculumModules.map((mod) => (
              <option key={mod.id} value={mod.id} className="bg-slate-900 text-slate-200">
                {mod.code} - {mod.title}
              </option>
            ))}
          </select>
        </div>

        {/* Right: Role Switcher & Reset Button */}
        <div className="flex items-center gap-3">
          
          {/* At-risk count badge preview */}
          {stats.atRiskCount > 0 && (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold animate-pulse-subtle">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{stats.atRiskCount} At Risk</span>
            </div>
          )}

          {/* Role Toggle Switch */}
          <div className="flex items-center p-1 bg-slate-900/90 border border-slate-800 rounded-xl">
            <button
              onClick={() => setUserRole('teacher')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 ${
                userRole === 'teacher'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Teacher</span>
            </button>

            <button
              onClick={() => setUserRole('student')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 ${
                userRole === 'student'
                  ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-md shadow-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student</span>
            </button>
          </div>

          {/* Seed Data Reset Trigger for Testing */}
          <button
            onClick={resetToSeedData}
            title="Reset to Seed Data for Demo"
            className="p-2 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 border border-transparent hover:border-amber-500/30 rounded-xl transition-all"
            aria-label="Reset Data"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
