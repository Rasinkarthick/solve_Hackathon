import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import OverviewView from './views/OverviewView';
import AttendanceLogsView from './views/AttendanceLogsView';
import AnalyticsView from './views/AnalyticsView';
import TeamView from './views/TeamView';
import SettingsView from './views/SettingsView';

const viewLabels = {
  overview: 'Dashboard Overview',
  logs: 'Attendance Ledger',
  analytics: 'Analytics & Insights',
  team: 'Team Directory',
  settings: 'System Settings'
};

export default function App() {
  const [activeView, setActiveView] = useState('overview');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderCurrentView = () => {
    switch (activeView) {
      case 'overview':
        return <OverviewView />;
      case 'logs':
        return <AttendanceLogsView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'team':
        return <TeamView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row antialiased selection:bg-cyan-400 selection:text-slate-950">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeView={activeView}
        setActiveView={setActiveView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-72 transition-all duration-300">
        {/* Header Bar */}
        <Header 
          setIsMobileOpen={setIsMobileOpen}
          activeViewLabel={viewLabels[activeView] || 'Dashboard'}
        />

        {/* View Content Body */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {renderCurrentView()}
        </main>

        {/* Footer */}
        <footer className="px-4 md:px-8 py-4 border-t border-slate-900 bg-slate-950 text-center text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
            <span>© 2026 Attendance Tracking System • Team Dashboard Shell</span>
            <div className="flex items-center space-x-3 text-[11px]">
              <span className="text-indigo-400">Primary: Indigo-600</span>
              <span>•</span>
              <span className="text-cyan-400">Accent: Cyan-400</span>
              <span>•</span>
              <span className="text-red-400">Danger: Red-500</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
