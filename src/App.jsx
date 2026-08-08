import React from 'react';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { Navbar } from './components/Layout/Navbar';
import { Sidebar } from './components/Layout/Sidebar';
import { OverviewDashboard } from './components/Dashboard/OverviewDashboard';
import { AttendanceDashboard } from './components/Attendance/AttendanceDashboard';
import { CurriculumManager } from './components/Curriculum/CurriculumManager';
import { ActivityTracker } from './components/Activity/ActivityTracker';
import OverviewView from './views/OverviewView';
import AttendanceLogsView from './views/AttendanceLogsView';
import AnalyticsView from './views/AnalyticsView';
import TeamView from './views/TeamView';
import SettingsView from './views/SettingsView';
import { Toast } from './components/UI/Toast';

const DashboardContent = () => {
  const { activeTab, isLoading } = useAppState();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 rounded-3xl skeleton"></div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="h-24 rounded-2xl skeleton"></div>
          <div className="h-24 rounded-2xl skeleton"></div>
          <div className="h-24 rounded-2xl skeleton"></div>
          <div className="h-24 rounded-2xl skeleton"></div>
        </div>
        <div className="h-96 rounded-3xl skeleton"></div>
      </div>
    );
  }

  switch (activeTab) {
    case 'attendance':
      return <AttendanceDashboard />;
    case 'curriculum':
      return <CurriculumManager />;
    case 'activity':
      return <ActivityTracker />;
    case 'team-grid':
      return <OverviewView />;
    case 'logs':
      return <AttendanceLogsView />;
    case 'analytics':
      return <AnalyticsView />;
    case 'team':
      return <TeamView />;
    case 'settings':
      return <SettingsView />;
    case 'dashboard':
    default:
      return <OverviewDashboard />;
  }
};

export default function App() {
  return (
    <AppStateProvider>
      <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
        
        {/* Navigation Header */}
        <Navbar />

        {/* Main Body Layout */}
        <div className="flex-1 max-w-7xl w-full mx-auto flex items-start">
          
          {/* Sidebar Drawer / Navigation */}
          <Sidebar />

          {/* Main Workspace View */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
            <DashboardContent />
          </main>
        </div>

        {/* Global Toast Notification */}
        <Toast />

        {/* Footer */}
        <footer className="border-t border-slate-900 py-4 text-center text-xs text-slate-500 glass-header mt-auto">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>EduPulse & AttendX Dashboard &copy; 2026 Live Sprint Integration</span>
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
    </AppStateProvider>
  );
}
