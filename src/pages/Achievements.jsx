import React from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { SvgIcon } from '../components/common/SvgIcon';
import { sound } from '../utils/sound';

export function Achievements({
  gameData,
  onClaimAchievement,
}) {
  const { achievements = {}, stats, completedLevels, quick60, settings } = gameData;
  const soundEnabled = settings?.sound !== false;

  const totalAchievements = ACHIEVEMENTS.length;
  let unlockedCount = 0;

  ACHIEVEMENTS.forEach((ach) => {
    if (achievements[ach.id]?.unlocked || ach.check(stats, completedLevels, quick60)) {
      unlockedCount++;
    }
  });

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-4 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <span>🏆</span> ACHIEVEMENTS
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            Unlocked: {unlockedCount} / {totalAchievements}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-500"
          style={{ width: `${(unlockedCount / totalAchievements) * 100}%` }}
        />
      </div>

      {/* Achievements List */}
      <div className="space-y-3 pt-1">
        {ACHIEVEMENTS.map((ach) => {
          const isEligible = ach.check(stats, completedLevels, quick60);
          const isClaimed = achievements[ach.id]?.unlocked;
          const isUnlocked = isEligible || isClaimed;

          return (
            <div
              key={ach.id}
              className={`rounded-2xl p-4 border transition-all flex items-center justify-between gap-3 shadow-md ${
                isClaimed
                  ? 'bg-slate-900/90 border-amber-500/40 shadow-amber-500/10'
                  : isEligible
                  ? 'bg-slate-900/95 border-emerald-400 shadow-emerald-500/20 animate-pulse'
                  : 'bg-slate-950/70 border-slate-800/80 opacity-70'
              }`}
            >
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>{ach.title}</span>
                </h4>
                <p className="text-xs text-slate-400">{ach.description}</p>
                <div className="flex items-center gap-3 text-[11px] font-mono pt-1">
                  <span className="text-amber-400 font-bold">+{ach.rewardCoins} Coins</span>
                  <span className="text-cyan-400 font-bold">+{ach.rewardXp} XP</span>
                </div>
              </div>

              <div>
                {isClaimed ? (
                  <span className="px-3 py-1.5 rounded-xl bg-amber-950/80 text-amber-400 text-xs font-bold border border-amber-500/40 flex items-center gap-1">
                    ✓ Claimed
                  </span>
                ) : isEligible ? (
                  <button
                    type="button"
                    onClick={() => {
                      sound.achievement(soundEnabled);
                      onClaimAchievement(ach);
                    }}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 text-white text-xs font-black tracking-wide shadow-lg shadow-emerald-500/30 active:scale-95 cursor-pointer"
                  >
                    CLAIM
                  </button>
                ) : (
                  <span className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-500 text-xs font-bold flex items-center gap-1">
                    <SvgIcon name="lock" size={12} color="#64748b" /> Locked
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
