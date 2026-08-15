import React from 'react';
import { SvgIcon } from '../components/common/SvgIcon';
import { PlayerCharacter } from '../components/characters/PlayerCharacter';
import { calculatePowerRating, getRankTitle } from '../engine/scoring';
import { getRecommendedWeakAreaBattle } from '../engine/adaptiveDifficulty';
import { QUESTION_TYPES } from '../data/questionTypes';
import { sound } from '../utils/sound';

export function Home({
  gameData,
  onStartBattle,
  onSelectTab,
  onStartQuick60,
  onStartDaily,
  onStartWeakArea,
}) {
  const { profile, stats, topicStats, dailyStreak, sessionHistory, settings } = gameData;
  const powerRating = calculatePowerRating(stats, sessionHistory);
  const rankTitle = getRankTitle(profile?.level || 1);
  const weakRecommendation = getRecommendedWeakAreaBattle(topicStats);
  const weakMeta = QUESTION_TYPES[weakRecommendation.category] || { name: 'Percentages', icon: '%' };

  const overallAccuracy = stats.totalQuestions > 0
    ? Math.round((stats.correctQuestions / stats.totalQuestions) * 100)
    : 0;

  const avgSpeed = stats.correctQuestions > 0
    ? (stats.totalTimeSpent / stats.correctQuestions).toFixed(1)
    : '0.0';

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-5 animate-fadeIn">
      {/* Hero Welcome & Character Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/30 p-5 shadow-2xl">
        {/* Ambient background blur */}
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold tracking-wider uppercase">
              <span>⚡</span> {rankTitle}
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {profile.name}
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Level {profile.level} • {profile.xp} XP
            </p>
          </div>

          <div className="relative -my-4 -mr-2">
            <PlayerCharacter
              state="idle"
              outfit={profile.outfit}
              aura={profile.aura}
              size={120}
            />
          </div>
        </div>

        {/* Calculation Power Gauge */}
        <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block">
              CALCULATION POWER
            </span>
            <span className="text-3xl font-black font-mono bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              {powerRating} <span className="text-xs text-slate-500">/ 99</span>
            </span>
          </div>

          {/* Quick Start Next Campaign Level Button */}
          <button
            type="button"
            onClick={() => {
              sound.click(settings.sound);
              const nextLevel = Math.max(...(gameData.unlockedLevels || [1]));
              onStartBattle({ mode: 'campaign', level: nextLevel });
            }}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-sm tracking-wide shadow-lg shadow-cyan-500/25 flex items-center gap-2 transform active:scale-95 transition-all cursor-pointer"
          >
            <span>⚔️ FIGHT LVL {Math.max(...(gameData.unlockedLevels || [1]))}</span>
          </button>
        </div>
      </div>

      {/* Quick Game Modes Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Daily Challenge Card */}
        <button
          type="button"
          onClick={() => {
            sound.click(settings.sound);
            onStartDaily();
          }}
          className="bg-slate-900/90 border border-orange-500/30 hover:border-orange-400/60 rounded-2xl p-3.5 text-left shadow-lg transition-all group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">🔥</span>
            <span className="px-2 py-0.5 rounded-full bg-orange-950 text-orange-400 text-[10px] font-bold uppercase border border-orange-800">
              DAILY
            </span>
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-orange-300 transition-colors">
            Daily Monster
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            20 Speed Questions
          </p>
        </button>

        {/* 60s Rush Card */}
        <button
          type="button"
          onClick={() => {
            sound.click(settings.sound);
            onStartQuick60();
          }}
          className="bg-slate-900/90 border border-cyan-500/30 hover:border-cyan-400/60 rounded-2xl p-3.5 text-left shadow-lg transition-all group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">⏱</span>
            <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 text-[10px] font-bold uppercase border border-cyan-800">
              60 SEC
            </span>
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
            60s Speed Rush
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Non-stop arithmetic frenzy
          </p>
        </button>
      </div>

      {/* Recommended Weak Area Battle */}
      <div className="rounded-2xl bg-gradient-to-r from-purple-950/50 via-slate-900 to-slate-900 border border-purple-500/40 p-4 shadow-xl flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-purple-300 text-xs font-bold uppercase tracking-wider">
            <span>⚠️</span> WEAK AREA RECOMMENDED
          </div>
          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
            <span>{weakMeta.icon}</span>
            <span>{weakMeta.name} Monster</span>
          </h4>
          <p className="text-[11px] text-slate-400">
            Accuracy: <span className="text-amber-400 font-bold">{weakRecommendation.accuracy}%</span> • Avg: <span className="text-cyan-400 font-bold">{weakRecommendation.avgTime}s</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.click(settings.sound);
            onStartWeakArea(weakRecommendation.category);
          }}
          className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold tracking-wide shadow-md shadow-purple-600/30 active:scale-95 transition-transform"
        >
          Train Now
        </button>
      </div>

      {/* Live Core Stats Grid */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
          Performance Overview
        </h3>
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 text-center">
            <span className="text-xs text-slate-400 block">Accuracy</span>
            <span className="text-base font-black font-mono text-emerald-400">{overallAccuracy}%</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 text-center">
            <span className="text-xs text-slate-400 block">Avg Speed</span>
            <span className="text-base font-black font-mono text-cyan-400">{avgSpeed}s</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 text-center">
            <span className="text-xs text-slate-400 block">Streak</span>
            <span className="text-base font-black font-mono text-amber-400">{stats.bestStreak}</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 text-center">
            <span className="text-xs text-slate-400 block">Defeated</span>
            <span className="text-base font-black font-mono text-purple-400">{stats.monstersDefeated}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
