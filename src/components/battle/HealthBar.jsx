import React from 'react';

export function HealthBar({
  currentHp = 100,
  maxHp = 100,
  label = 'Player',
  icon = '❤️',
  isMonster = false,
  barColor,
}) {
  const percentage = Math.max(0, Math.min(100, (currentHp / maxHp) * 100));

  // Determine dynamic bar color if not explicitly provided
  let fillGradient = 'from-emerald-500 to-teal-400';
  if (isMonster) {
    fillGradient = 'from-purple-500 to-pink-500';
  } else if (percentage <= 25) {
    fillGradient = 'from-red-600 to-rose-500 animate-pulse';
  } else if (percentage <= 50) {
    fillGradient = 'from-amber-500 to-yellow-400';
  }

  return (
    <div className={`health-bar-wrapper ${isMonster ? 'text-right' : 'text-left'}`}>
      {/* Label and numerical display */}
      <div className={`flex items-center gap-2 mb-1.5 text-xs font-bold tracking-wider uppercase ${isMonster ? 'justify-end' : 'justify-start'}`}>
        {!isMonster && <span className="text-base">{icon}</span>}
        <span className="text-slate-300 font-semibold">{label}</span>
        {isMonster && <span className="text-base">{icon}</span>}
        <span className={`px-2 py-0.5 rounded-full text-xs font-mono font-bold ${percentage <= 25 ? 'bg-red-950/80 text-red-300 border border-red-500/40' : 'bg-slate-800/80 text-cyan-300 border border-cyan-500/30'}`}>
          {Math.max(0, currentHp)} / {maxHp}
        </span>
      </div>

      {/* Health Bar Track */}
      <div className="relative h-4 w-full bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-slate-700/60 shadow-inner">
        {/* Fill */}
        <div
          className={`h-full rounded-full transition-all duration-300 ease-out bg-gradient-to-r ${fillGradient}`}
          style={{ width: `${percentage}%`, backgroundColor: barColor }}
        >
          {/* Subtle shine highlight */}
          <div className="w-full h-1/2 bg-white/20 rounded-t-full" />
        </div>
      </div>
    </div>
  );
}
