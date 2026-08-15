import React, { useState } from 'react';
import { TOTAL_LEVELS, getLevelConfig } from '../data/levels';
import { sound } from '../utils/sound';

export function LevelSelect({
  gameData,
  onStartLevel,
  onBack,
}) {
  const { unlockedLevels = [1], completedLevels = {}, settings } = gameData;
  const soundEnabled = settings?.sound !== false;

  // Level tabs: 1-20, 21-40, 41-60, 61-80, 81-100
  const [selectedRange, setSelectedRange] = useState(0); // 0 = 1-20, 1 = 21-40, etc.

  const ranges = [
    { start: 1, end: 20, label: '1 - 20', title: 'Forest & Dungeon' },
    { start: 21, end: 40, label: '21 - 40', title: 'Infernal Core & Ice' },
    { start: 41, end: 60, label: '41 - 60', title: 'Hydra Domain' },
    { start: 61, end: 80, label: '61 - 80', title: 'Elder Wyrm Lair' },
    { start: 81, end: 100, label: '81 - 100', title: 'King’s Citadel 👑' },
  ];

  const currentRange = ranges[selectedRange];
  const levelItems = [];
  for (let i = currentRange.start; i <= currentRange.end; i++) {
    levelItems.push(i);
  }

  const highestUnlocked = Math.max(...unlockedLevels);

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-4 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <span>🗺️</span> 100 LEVEL CAMPAIGN
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            Unlocked: {unlockedLevels.length} / 100 Levels
          </p>
        </div>
      </div>

      {/* Range Selector Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {ranges.map((r, idx) => {
          const isSelected = selectedRange === idx;
          return (
            <button
              key={r.label}
              type="button"
              onClick={() => {
                sound.click(soundEnabled);
                setSelectedRange(idx);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/30 scale-105'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      {/* Grid of Levels */}
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 pt-2">
        {levelItems.map((lvl) => {
          const isUnlocked = unlockedLevels.includes(lvl);
          const isCurrent = lvl === highestUnlocked;
          const completedData = completedLevels[lvl];
          const isCompleted = Boolean(completedData);
          const stars = completedData?.stars || 0;
          const isBoss = lvl % 10 === 0 || lvl === 100;
          const isFinalKing = lvl === 100;

          return (
            <button
              key={lvl}
              type="button"
              disabled={!isUnlocked}
              onClick={() => {
                if (isUnlocked) {
                  sound.click(soundEnabled);
                  onStartLevel(lvl);
                }
              }}
              className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center p-1 transition-all duration-200 border-2 ${
                isFinalKing && isUnlocked
                  ? 'bg-gradient-to-tr from-purple-950 via-fuchsia-900 to-indigo-950 border-fuchsia-400 shadow-lg shadow-fuchsia-500/40 animate-pulse'
                  : isCurrent
                  ? 'bg-gradient-to-tr from-cyan-950 to-blue-900 border-cyan-400 shadow-lg shadow-cyan-500/30 scale-105 ring-2 ring-cyan-400/50'
                  : isCompleted
                  ? 'bg-slate-900/90 border-emerald-500/50 text-emerald-300 hover:border-emerald-400'
                  : isUnlocked
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400 hover:scale-105'
                  : 'bg-slate-950/60 border-slate-800/60 text-slate-600 opacity-60 cursor-not-allowed'
              }`}
            >
              {/* Boss / Crown indicator */}
              {isFinalKing ? (
                <span className="text-xs mb-0.5">👑</span>
              ) : isBoss ? (
                <span className="text-[10px] text-amber-400 font-bold mb-0.5">BOSS</span>
              ) : null}

              {/* Level Number */}
              <span className={`font-mono font-black ${isUnlocked ? 'text-base sm:text-lg' : 'text-sm'}`}>
                {isUnlocked ? String(lvl).padStart(2, '0') : '🔒'}
              </span>

              {/* Stars Earned */}
              {isCompleted && (
                <div className="flex items-center gap-0.5 mt-0.5 text-[9px] text-amber-400">
                  {'★'.repeat(stars)}
                  {'☆'.repeat(3 - stars)}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
