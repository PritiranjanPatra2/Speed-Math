import React from 'react';
import { PlayerCharacter } from '../components/characters/PlayerCharacter';
import { MonsterCharacter } from '../components/characters/MonsterCharacter';
import { calculateBattleStars } from '../engine/scoring';
import { sound } from '../utils/sound';

export function Result({
  battleResult,
  gameData,
  onNextLevel,
  onReplay,
  onHome,
}) {
  const {
    isVictory,
    mode = 'campaign',
    level = 1,
    monster,
    totalQuestions = 20,
    correct = 18,
    wrong = 2,
    timedOut = 0,
    accuracy = 90,
    averageTime = 3.5,
    bestStreak = 10,
    damageDealt = 150,
    damageTaken = 20,
    score = 1500,
    xp = 350,
    coins = 60,
  } = battleResult || {};

  const { profile, settings } = gameData;
  const soundEnabled = settings?.sound !== false;
  const stars = calculateBattleStars(accuracy, averageTime, isVictory);
  const isFinalKing = level === 100 && isVictory;

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-4 animate-fadeIn">
      {/* Victory / Defeat Banner */}
      <div
        className={`relative overflow-hidden rounded-3xl p-5 text-center border-2 shadow-2xl ${
          isFinalKing
            ? 'bg-gradient-to-b from-purple-950 via-fuchsia-900 to-slate-950 border-fuchsia-400 shadow-fuchsia-500/30'
            : isVictory
            ? 'bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 border-emerald-500/50 shadow-emerald-500/20'
            : 'bg-gradient-to-b from-red-950 via-slate-900 to-slate-950 border-red-500/50 shadow-red-500/20'
        }`}
      >
        {/* Confetti / Particle glowing backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />

        {/* Character Celebration Animation */}
        <div className="flex items-center justify-center -my-2">
          {isVictory ? (
            <PlayerCharacter state="victory" outfit={profile.outfit} aura={profile.aura} size={130} />
          ) : (
            <MonsterCharacter type={monster?.id || 'slime'} state="victory" size={130} />
          )}
        </div>

        {/* Headline */}
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
          {isFinalKing ? '👑 CALCULATION KING DEFEATED!' : isVictory ? '🎉 VICTORY!' : '👹 DEFEATED'}
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-slate-300 mt-0.5">
          {isFinalKing
            ? 'YOU ARE THE SUPREME SPEEDMATH LEGEND! 100/100 LEVELS COMPLETE!'
            : isVictory
            ? `${monster?.name || 'Monster'} was calculated away!`
            : 'The monster was too fast. Train your speed and try again!'}
        </p>

        {/* Star Rating for Victories */}
        {isVictory && (
          <div className="flex items-center justify-center gap-2 mt-3 text-2xl text-amber-400 animate-bounce">
            {'★'.repeat(stars)}
            <span className="text-slate-600">{'★'.repeat(3 - stars)}</span>
          </div>
        )}
      </div>

      {/* Rewards Pill Row */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 text-center">
          <span className="text-[11px] text-slate-400 font-bold uppercase block">Score</span>
          <span className="text-lg font-mono font-black text-white">{score}</span>
        </div>
        <div className="bg-slate-900/90 border border-indigo-500/40 rounded-2xl p-3 text-center">
          <span className="text-[11px] text-indigo-300 font-bold uppercase block">XP Earned</span>
          <span className="text-lg font-mono font-black text-cyan-400">+{xp}</span>
        </div>
        <div className="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-3 text-center">
          <span className="text-[11px] text-amber-300 font-bold uppercase block">Coins</span>
          <span className="text-lg font-mono font-black text-amber-400">+{coins}</span>
        </div>
      </div>

      {/* Detailed Battle Stats Grid */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Battle Breakdown
        </h4>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400">Accuracy</span>
            <span className="font-mono font-bold text-emerald-400">{accuracy}%</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400">Avg Speed</span>
            <span className="font-mono font-bold text-cyan-400">{averageTime}s</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400">Questions Solved</span>
            <span className="font-mono font-bold text-white">{correct} / {totalQuestions}</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400">Best Streak</span>
            <span className="font-mono font-bold text-amber-400">{bestStreak} 🔥</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400">Damage Dealt</span>
            <span className="font-mono font-bold text-purple-400">{damageDealt}</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400">Damage Taken</span>
            <span className="font-mono font-bold text-rose-400">{damageTaken}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-2">
        {isVictory && mode === 'campaign' && level < 100 && (
          <button
            type="button"
            onClick={() => {
              sound.click(soundEnabled);
              onNextLevel?.(level + 1);
            }}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-sm tracking-wide shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transform active:scale-95 transition-all cursor-pointer"
          >
            <span>NEXT LEVEL → (LVL {level + 1})</span>
          </button>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              sound.click(soundEnabled);
              onReplay?.();
            }}
            className="py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 transform active:scale-95 transition-all cursor-pointer"
          >
            <span>🔄 REPLAY</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.click(soundEnabled);
              onHome?.();
            }}
            className="py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold text-sm tracking-wide flex items-center justify-center gap-2 transform active:scale-95 transition-all cursor-pointer"
          >
            <span>🏠 HOME</span>
          </button>
        </div>
      </div>
    </div>
  );
}
