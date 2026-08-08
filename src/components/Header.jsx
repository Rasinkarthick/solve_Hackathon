import React from 'react';
import { 
  Menu, 
  Search, 
  Bell, 
  Calendar, 
  UserCheck, 
  Radio,
  SlidersHorizontal
} from 'lucide-react';

export default function Header({ setIsMobileOpen, activeViewLabel }) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <header className="sticky top-0 z-30 h-20 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/80 px-4 md:px-8 flex items-center justify-between">
      {/* Left section: Mobile menu toggle & View Title */}
      <div className="flex items-center space-x-3 md:space-x-4">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 md:hidden transition-colors border border-slate-800"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-5 h-5 text-cyan-400" />
        </button>

        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">
              {activeViewLabel}
            </h2>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
              <Radio className="w-3 h-3 text-cyan-400 animate-pulse" /> Live System
            </span>
          </div>
          <p className="text-xs text-slate-400 hidden sm:block">
            Attendance monitoring & module integration dashboard
          </p>
        </div>
      </div>

      {/* Center section: Global Search Bar (hidden on small mobile screens) */}
      <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search records, employees, or component modules..."
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-10 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-300">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Right section: System Time, Quick Indicators & Profile */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Date Display Pill */}
        <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300">
          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-medium">{currentDate}</span>
        </div>

        {/* Notifications Icon with Accent Red Badge */}
        <button 
          className="relative p-2.5 rounded-xl text-slate-400 hover:text-white bg-slate-950/60 hover:bg-slate-800 border border-slate-800 transition-colors"
          aria-label="View Notifications"
        >
          <Bell className="w-4 h-4 text-slate-300" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-slate-900 animate-ping" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
        </button>

        {/* User Profile Quick Pill */}
        <div className="flex items-center space-x-3 pl-2 border-l border-slate-800/80">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-xs font-bold text-white">
                AD
              </div>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900" />
          </div>
          
          <div className="hidden xl:block text-left">
            <div className="text-xs font-semibold text-white flex items-center gap-1">
              Admin Lead <UserCheck className="w-3 h-3 text-cyan-400" />
            </div>
            <div className="text-[10px] text-indigo-400 font-medium">Supervisor Access</div>
          </div>
        </div>
      </div>
    </header>
  );
}
