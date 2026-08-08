import React, { useState } from 'react';
import { 
  Layers, 
  Sparkles, 
  Maximize2, 
  CheckCircle2, 
  ExternalLink,
  Code2
} from 'lucide-react';

export default function PlaceholderCard({ 
  member, 
  title, 
  description, 
  icon: Icon, 
  badgeType = 'primary', // 'primary' | 'accent' | 'danger'
  interactiveActionLabel = 'Preview Component Action',
  mockDataSummary,
  children
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [actionCount, setActionCount] = useState(0);
  const [simulatedStatus, setSimulatedStatus] = useState('Idle');

  // Color mappings
  const badgeStyles = {
    primary: {
      border: 'border-indigo-500/40',
      bg: 'bg-indigo-600/15',
      text: 'text-indigo-300',
      badge: 'bg-indigo-600 text-white',
      accentGlow: 'group-hover:border-indigo-500/60'
    },
    accent: {
      border: 'border-cyan-400/40',
      bg: 'bg-cyan-400/15',
      text: 'text-cyan-300',
      badge: 'bg-cyan-400 text-slate-950 font-bold',
      accentGlow: 'group-hover:border-cyan-400/60'
    },
    danger: {
      border: 'border-red-500/40',
      bg: 'bg-red-500/15',
      text: 'text-red-300',
      badge: 'bg-red-500 text-white',
      accentGlow: 'group-hover:border-red-500/60'
    }
  }[badgeType] || {
    border: 'border-indigo-500/40',
    bg: 'bg-indigo-600/15',
    text: 'text-indigo-300',
    badge: 'bg-indigo-600 text-white',
    accentGlow: 'group-hover:border-indigo-500/60'
  };

  const handleAction = () => {
    setActionCount(prev => prev + 1);
    setSimulatedStatus('Active / Triggered');
    setTimeout(() => setSimulatedStatus('Idle'), 2000);
  };

  return (
    <div 
      className={`
        glass-card rounded-2xl p-5 border border-slate-800 flex flex-col justify-between 
        transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-950/50 ${badgeStyles.accentGlow} group relative overflow-hidden
      `}
    >
      {/* Top Ambient Glow Line */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
        badgeType === 'accent' 
          ? 'from-cyan-400 via-indigo-500 to-cyan-400' 
          : badgeType === 'danger'
          ? 'from-red-500 via-amber-500 to-red-500'
          : 'from-indigo-600 via-cyan-400 to-indigo-600'
      } opacity-60 group-hover:opacity-100 transition-opacity`} />

      <div>
        {/* Card Header: Member Owner & Component Icon */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center space-x-2.5">
            <div className={`p-2.5 rounded-xl ${badgeStyles.bg} ${badgeStyles.text} border ${badgeStyles.border} group-hover:scale-105 transition-transform duration-200`}>
              {Icon ? <Icon className="w-5 h-5" /> : <Layers className="w-5 h-5" />}
            </div>
            <div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${badgeStyles.badge} uppercase tracking-wider`}>
                {member}
              </span>
              <p className="text-[11px] text-slate-400 font-medium mt-0.5">Component Slot</p>
            </div>
          </div>

          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Toggle details"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Title & Description */}
        <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
          {title}
        </h3>
        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
          {description}
        </p>

        {/* Custom Mock Slot or Preview Content */}
        <div className="my-4 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
          {children ? children : (
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-medium flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-indigo-400" /> Interface Schema:
                </span>
                <span className="text-cyan-400 font-mono text-[11px]">Ready for import</span>
              </div>
              
              <div className="bg-slate-900 rounded-lg p-2.5 border border-slate-800 font-mono text-[11px] text-slate-300">
                <div className="flex justify-between text-slate-400">
                  <span>State: <strong className="text-emerald-400 font-sans">{simulatedStatus}</strong></span>
                  <span>Clicks: <strong className="text-cyan-300 font-sans">{actionCount}</strong></span>
                </div>
                {mockDataSummary && (
                  <p className="mt-1 text-slate-400 font-sans text-xs border-t border-slate-800/80 pt-1">
                    {mockDataSummary}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer & Interactive Trigger */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-1.5 text-slate-400">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium">Slot Active</span>
        </div>

        <button
          onClick={handleAction}
          className={`
            px-3 py-1.5 rounded-xl font-semibold text-xs transition-all duration-200 flex items-center gap-1.5 shadow-md
            ${badgeType === 'danger'
              ? 'bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white border border-red-500/30'
              : badgeType === 'accent'
              ? 'bg-cyan-400/20 hover:bg-cyan-400 text-cyan-300 hover:text-slate-950 border border-cyan-400/30'
              : 'bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30'
            }
          `}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{interactiveActionLabel}</span>
        </button>
      </div>

      {/* Expand Modal / Detailed Overlay */}
      {isExpanded && (
        <div className="mt-3 p-3 rounded-xl bg-slate-900 border border-indigo-500/30 text-xs text-slate-300 animate-fadeIn">
          <p className="font-semibold text-indigo-300 mb-1 flex items-center gap-1">
            <ExternalLink className="w-3.5 h-3.5" /> Integration Developer Note:
          </p>
          <p className="text-slate-400 text-[11px]">
            Replace this placeholder with <code className="text-cyan-300 bg-slate-950 px-1 py-0.5 rounded">&lt;{title.replace(/[^a-zA-Z0-9]/g, '')} /&gt;</code> component when member code is submitted.
          </p>
        </div>
      )}
    </div>
  );
}
