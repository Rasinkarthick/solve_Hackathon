import React from 'react';
import StatsBanner from '../components/StatsBanner';
import PlaceholderCard from '../components/PlaceholderCard';
import { 
  Clock, 
  MapPin, 
  BarChart, 
  QrCode, 
  UserCheck, 
  CalendarRange,
  Zap,
  CheckCircle,
  Wifi,
  ShieldAlert
} from 'lucide-react';

export default function OverviewView() {
  return (
    <div className="space-y-6">
      {/* Top Banner Stats Overview */}
      <StatsBanner />

      {/* Main Grid Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            Integrated Team Component Grid
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-mono font-medium">
              grid-cols-1 md:grid-cols-2 lg:grid-cols-3
            </span>
          </h2>
          <p className="text-xs text-slate-400">
            Modular layout placeholders allocated for team member component integration.
          </p>
        </div>
        
        <div className="flex items-center space-x-2 text-xs">
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-indigo-600"></span> Primary
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span> Accent
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-red-500"></span> Danger
          </span>
        </div>
      </div>

      {/* Mandatory Responsive Grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Component 1: Member A */}
        <PlaceholderCard
          member="Member A"
          title="Attendance Clock-In Logger"
          description="Interactive biometric & manual clock-in widget with real-time timestamping."
          icon={Clock}
          badgeType="primary"
          interactiveActionLabel="Simulate Clock-In"
          mockDataSummary="Last Punch: Today at 08:58 AM (On-Time)"
        >
          <div className="space-y-3">
            <div className="flex justify-between items-center bg-slate-900 p-2.5 rounded-xl border border-slate-800">
              <div className="flex items-center space-x-2">
                <Wifi className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="text-xs text-slate-300 font-medium">IP Verified: 192.168.1.102</span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                Online
              </span>
            </div>
            <button className="w-full py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-xs rounded-xl shadow-md transition-all">
              ⚡ Quick Punch In (09:00 AM)
            </button>
          </div>
        </PlaceholderCard>

        {/* Component 2: Member B */}
        <PlaceholderCard
          member="Member B"
          title="Live Geofence Location Tracker"
          description="GPS boundary verification widget ensuring check-in within authorized office radius."
          icon={MapPin}
          badgeType="accent"
          interactiveActionLabel="Verify Geofence"
          mockDataSummary="Target Zone: Main Tech Park (Radius: 150m)"
        >
          <div className="space-y-3">
            <div className="h-20 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/40 via-indigo-950/30 to-slate-900" />
              <div className="relative z-10 flex items-center space-x-2 text-cyan-300 text-xs font-semibold">
                <MapPin className="w-4 h-4 text-cyan-400 animate-bounce" />
                <span>Office Zone Locked (Lat: 12.9716, Lng: 77.5946)</span>
              </div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Distance to Center: <strong className="text-cyan-300">24 meters</strong></span>
              <span className="text-emerald-400 font-bold">Inside Fence</span>
            </div>
          </div>
        </PlaceholderCard>

        {/* Component 3: Member C */}
        <PlaceholderCard
          member="Member C"
          title="Daily Stats & Attendance Analytics"
          description="Real-time aggregation of team check-in velocity, overtime, and punctuality rate."
          icon={BarChart}
          badgeType="accent"
          interactiveActionLabel="Refresh Graph Data"
          mockDataSummary="Weekly Punctuality Score: 96.4%"
        >
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Today's Target Fill</span>
              <span className="text-cyan-300 font-bold">87.5%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
              <div className="bg-gradient-to-r from-indigo-600 via-cyan-400 to-emerald-400 h-full w-[87.5%] rounded-full transition-all duration-500" />
            </div>
            <div className="grid grid-cols-3 gap-1 pt-1 text-center text-[10px]">
              <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                <span className="block text-slate-400">On Time</span>
                <span className="font-bold text-emerald-400">103</span>
              </div>
              <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                <span className="block text-slate-400">Late</span>
                <span className="font-bold text-amber-400">9</span>
              </div>
              <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                <span className="block text-slate-400">Absent</span>
                <span className="font-bold text-red-400">7</span>
              </div>
            </div>
          </div>
        </PlaceholderCard>

        {/* Component 4: Member D */}
        <PlaceholderCard
          member="Member D"
          title="QR Code Scanner & Kiosk Module"
          description="High-speed dynamic QR code generation & camera scanner for lobby kiosks."
          icon={QrCode}
          badgeType="primary"
          interactiveActionLabel="Generate New QR Token"
          mockDataSummary="Dynamic Token Expires in: 42s"
        >
          <div className="flex items-center space-x-3 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
            <div className="w-14 h-14 bg-white rounded-lg p-1 flex items-center justify-center shrink-0">
              {/* Mock QR visual */}
              <div className="w-full h-full bg-slate-950 rounded flex flex-col justify-between p-0.5">
                <div className="flex justify-between">
                  <div className="w-3 h-3 bg-indigo-600"></div>
                  <div className="w-3 h-3 bg-cyan-400"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-3 h-3 bg-cyan-400"></div>
                  <div className="w-3 h-3 bg-indigo-600"></div>
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-semibold text-white">Lobby Kiosk #01</div>
              <div className="text-[11px] text-slate-400">Scan via Mobile App</div>
              <div className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/50 inline-block">
                AUTH_TOKEN_#8921X
              </div>
            </div>
          </div>
        </PlaceholderCard>

        {/* Component 5: Member E */}
        <PlaceholderCard
          member="Member E"
          title="Team Roster & Presence Exception Board"
          description="Live roster monitor flagging unexcused absences, leave requests, and early departures."
          icon={UserCheck}
          badgeType="danger"
          interactiveActionLabel="Review Exception Queue"
          mockDataSummary="7 Absences Flagged for HR Review"
        >
          <div className="space-y-2">
            <div className="flex justify-between items-center bg-slate-900 p-2 rounded-xl border border-red-500/20 text-xs">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                <span className="text-slate-300">Alex Rivera (Dev Ops)</span>
              </div>
              <span className="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded font-bold">
                No Punch
              </span>
            </div>
            <div className="flex justify-between items-center bg-slate-900 p-2 rounded-xl border border-slate-800 text-xs">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-300">Sarah Chen (UI/UX)</span>
              </div>
              <span className="text-[10px] bg-indigo-600/20 text-indigo-300 px-1.5 py-0.5 rounded font-bold">
                08:52 AM
              </span>
            </div>
          </div>
        </PlaceholderCard>

        {/* Component 6: Member F */}
        <PlaceholderCard
          member="Member F"
          title="Shift & Overtime Scheduler"
          description="Shift assignment matrix with automated overtime cap validation and roster swaps."
          icon={CalendarRange}
          badgeType="primary"
          interactiveActionLabel="Manage Shift Slots"
          mockDataSummary="Active Shift: Morning Alpha (09:00 - 17:00)"
        >
          <div className="space-y-2">
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between font-semibold text-slate-300">
                <span>Shift Alpha (Morning)</span>
                <span className="text-indigo-400">84 Staff</span>
              </div>
              <div className="flex justify-between font-semibold text-slate-300">
                <span>Shift Beta (Evening)</span>
                <span className="text-cyan-400">44 Staff</span>
              </div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Overtime Hours Approved: <strong className="text-white">18.5 hrs</strong></span>
              <span className="text-indigo-300 font-semibold">+Shift Swap Active</span>
            </div>
          </div>
        </PlaceholderCard>

      </div>
    </div>
  );
}
