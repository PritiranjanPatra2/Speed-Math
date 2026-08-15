import React from 'react';
import { SvgIcon } from '../common/SvgIcon';
import { sound } from '../../utils/sound';

export function Header({
  profile,
  dailyStreak = { current: 1 },
  soundEnabled = true,
  onToggleSound,
  onOpenSettings,
  onNavigateHome,
}) {
  return (
    <header className="w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-40 px-3 sm:px-6 py-2.5 flex items-center justify-between">
      {/* Brand Logo */}
      <button
        type="button"
        onClick={() => {
          sound.click(soundEnabled);
          onNavigateHome?.();
        }}
        className="flex items-center gap-2 group cursor-pointer focus:outline-none"
      >
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
          <SvgIcon name="lightning" size={22} color="#ffffff" />
        </div>
        <div className="text-left flex flex-col">
          <span className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent leading-none">
            SPEEDMATH
          </span>
          <span className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase">
            MONSTER BATTLE ⚡
          </span>
        </div>
      </button>

      {/* Status Badges & Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Daily Streak Pill */}
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-950/60 border border-orange-500/40 text-orange-300 text-xs font-bold shadow-sm">
          <span className="text-sm">🔥</span>
          <span>{dailyStreak?.current || 1}d</span>
        </div>

        {/* Coins Pill */}
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-300 text-xs font-bold shadow-sm">
          <SvgIcon name="coin" size={14} color="#f59e0b" />
          <span>{profile?.coins || 0}</span>
        </div>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
          className="w-8 h-8 rounded-lg bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:bg-slate-700 transition-colors"
        >
          <SvgIcon name={soundEnabled ? 'volume' : 'volumeX'} size={16} />
        </button>

        {/* Settings */}
        <button
          type="button"
          onClick={onOpenSettings}
          title="Settings"
          className="w-8 h-8 rounded-lg bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:bg-slate-700 transition-colors"
        >
          <SvgIcon name="settings" size={16} />
        </button>
      </div>
    </header>
  );
}
