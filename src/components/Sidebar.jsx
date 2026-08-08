import React from 'react';
import { 
  LayoutDashboard, 
  Clock, 
  BarChart3, 
  Users, 
  Settings, 
  X, 
  ShieldCheck,
  Sparkles,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, badge: 'Live' },
  { id: 'logs', label: 'Attendance Records', icon: Clock },
  { id: 'analytics', label: 'Analytics & Insights', icon: BarChart3 },
  { id: 'team', label: 'Team Directory', icon: Users, count: '24' },
  { id: 'settings', label: 'System Settings', icon: Settings }
];

export default function Sidebar({ activeView, setActiveView, isMobileOpen, setIsMobileOpen }) {
  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm md:hidden transition-opacity duration-300"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`
          fixed top-0 bottom-0 left-0 z-50 w-72 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800/80 
          flex flex-col justify-between transition-transform duration-300 ease-in-out
          md:translate-x-0 ${isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Top Header / Branding */}
        <div>
          <div className="h-20 px-6 flex items-center justify-between border-b border-slate-800/80">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-600/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div>
                <h1 className="font-extrabold text-lg text-white tracking-tight leading-tight flex items-center gap-1.5">
                  AttendX <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 font-semibold">Pro</span>
                </h1>
                <p className="text-xs text-slate-400 font-medium">Team Pulse Dashboard</p>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button 
              onClick={() => setIsMobileOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 md:hidden transition-colors"
              aria-label="Close Mobile Navigation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Core Modules
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id);
                    setIsMobileOpen(false);
                  }}
                  className={`
                    w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-medium text-sm transition-all duration-200 group
                    ${isActive 
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/30 font-semibold scale-[1.02]' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-cyan-300' : 'text-slate-400 group-hover:text-indigo-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {item.badge && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-300/30' : 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/20'}`}>
                        {item.badge}
                      </span>
                    )}
                    {item.count && (
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isActive ? 'bg-indigo-800 text-indigo-100' : 'bg-slate-800 text-slate-400'}`}>
                        {item.count}
                      </span>
                    )}
                    {isActive && <ChevronRight className="w-4 h-4 text-cyan-300" />}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Workspace / Team Info Card */}
        <div className="p-4 m-4 rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900/90 border border-slate-700/50">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-200">Attendance Engine</p>
              <p className="text-[11px] text-slate-400">Team Shell v1.0</p>
            </div>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-600 via-cyan-400 to-emerald-400 h-full w-[85%] rounded-full animate-pulse" />
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2 font-medium">
            <span>6 Components Ready</span>
            <span className="text-cyan-400 font-bold">100% Synced</span>
          </div>
        </div>
      </aside>
    </>
  );
}
