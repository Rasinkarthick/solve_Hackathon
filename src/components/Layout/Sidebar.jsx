import React from 'react';
import { 
  LayoutDashboard, 
  UserCheck, 
  BookOpen, 
  Activity, 
  TrendingUp, 
  ShieldAlert, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const Sidebar = () => {
  const { 
    activeTab, 
    setActiveTab, 
    isMobileMenuOpen, 
    setIsMobileMenuOpen, 
    stats, 
    activeModule,
    userRole 
  } = useAppState();

  const navItems = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'team-grid', label: 'Integrated Team Grid', icon: Sparkles, badge: '6 Slots', badgeColor: 'bg-indigo-500/20 text-indigo-300' },
    { id: 'attendance', label: 'Live Attendance', icon: UserCheck, badge: stats.atRiskCount > 0 ? `${stats.atRiskCount} Risk` : null, badgeColor: 'bg-red-500/20 text-red-400' },
    { id: 'curriculum', label: 'Curriculum & Modules', icon: BookOpen, badge: `${activeModule?.progress || 0}%`, badgeColor: 'bg-cyan-500/20 text-cyan-400' },
    { id: 'activity', label: 'Activity Tracker', icon: Activity, badge: 'Live', badgeColor: 'bg-emerald-500/20 text-emerald-400' },
  ];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-[61px] left-0 z-40 w-72 h-[calc(100vh-61px)] bg-[#0f172a]/95 lg:bg-transparent border-r border-slate-800/80 p-4 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Navigation Section */}
        <div className="space-y-6">
          
          {/* User Role Context Tag */}
          <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900/80 to-slate-900 border border-indigo-500/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">Workspace Role</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                userRole === 'teacher' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
              }`}>
                {userRole} Mode
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {userRole === 'teacher' 
                ? 'Full controls: Mark attendance, log activity & manage modules.' 
                : 'Student perspective: View progress, daily logs & module status.'}
            </p>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Main Menu</p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-medium text-sm interactive-transition ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600/90 to-indigo-700/80 text-white shadow-lg shadow-indigo-600/20 border border-indigo-400/30 font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom Widgets */}
        <div className="space-y-3 pt-4 border-t border-slate-800/80">
          
          {/* Quick Metrics Widget */}
          <div className="p-3.5 rounded-2xl glass-card border border-slate-800/80 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                Avg Attendance Rate
              </span>
              <span className="font-bold text-white">{stats.overallAttendanceRate}%</span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${stats.overallAttendanceRate}%` }}
              />
            </div>
          </div>

          {/* Demo Ready Indicator */}
          <div className="px-3.5 py-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/20 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-indigo-300">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="font-semibold text-slate-200 text-[11px]">Demo Ready v1.0</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </div>

        </div>
      </aside>
    </>
  );
};
