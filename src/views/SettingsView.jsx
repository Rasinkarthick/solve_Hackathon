import React, { useState } from 'react';
import { Settings, Shield, Bell, MapPin, Sliders, Save, Check } from 'lucide-react';

export default function SettingsView() {
  const [saved, setSaved] = useState(false);
  const [geofenceRadius, setGeofenceRadius] = useState(150);
  const [gracePeriod, setGracePeriod] = useState(15);
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-400" />
            Attendance System Parameters
          </h2>
          <p className="text-xs text-slate-400">Configure global thresholds, geofence radius, and notification triggers.</p>
        </div>

        <button 
          onClick={handleSave}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
        >
          {saved ? <Check className="w-4 h-4 text-cyan-300" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Saved!' : 'Save Parameters'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Geofence Settings */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan-400" />
            Geofence & GPS Thresholds
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Allowed Check-In Radius (Meters)</label>
              <input
                type="number"
                value={geofenceRadius}
                onChange={(e) => setGeofenceRadius(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Target GPS Center Coordinate</label>
              <input
                type="text"
                readOnly
                value="12.971598, 77.594562 (Main Campus)"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-400 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Punctuality Rules */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-400" />
            Shift & Grace Period Rules
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Late Grace Period Window (Minutes)</label>
              <input
                type="number"
                value={gracePeriod}
                onChange={(e) => setGracePeriod(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-slate-300">Auto-flag Unexcused Absences</span>
              <input 
                type="checkbox" 
                checked={notifications} 
                onChange={(e) => setNotifications(e.target.checked)}
                className="w-4 h-4 rounded border-slate-800 text-indigo-600 bg-slate-900 focus:ring-indigo-500" 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
