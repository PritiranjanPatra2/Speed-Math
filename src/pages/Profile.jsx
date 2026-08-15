import React, { useState } from 'react';
import { PlayerCharacter } from '../components/characters/PlayerCharacter';
import { calculatePowerRating, getRankTitle } from '../engine/scoring';
import { sound } from '../utils/sound';

export function Profile({
  gameData,
  onUpdateName,
}) {
  const { profile, stats, sessionHistory = [], settings } = gameData;
  const soundEnabled = settings?.sound !== false;
  const powerRating = calculatePowerRating(stats, sessionHistory);
  const rankTitle = getRankTitle(profile.level);

  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name || 'Math Warrior');

  const handleSaveName = (e) => {
    e.preventDefault();
    if (nameInput.trim()) {
      sound.click(soundEnabled);
      onUpdateName(nameInput.trim());
      setIsEditing(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-4 animate-fadeIn">
      {/* Profile ID Card */}
      <div className="rounded-3xl bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/40 p-5 shadow-2xl relative overflow-hidden text-center flex flex-col items-center">
        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Character Avatar */}
        <div className="relative mb-2">
          <PlayerCharacter
            state="idle"
            outfit={profile.outfit}
            aura={profile.aura}
            size={140}
          />
        </div>

        {/* Name Editing / Display */}
        {isEditing ? (
          <form onSubmit={handleSaveName} className="flex items-center gap-2 mt-1">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              maxLength={20}
              className="px-3 py-1.5 rounded-xl bg-slate-800 border border-cyan-500 text-white font-bold text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-xl bg-cyan-500 text-white text-xs font-bold"
            >
              Save
            </button>
          </form>
        ) : (
          <div className="flex items-center gap-2 mt-1">
            <h2 className="text-xl font-black text-white">{profile.name}</h2>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="text-xs text-slate-400 hover:text-cyan-400"
            >
              ✏️
            </button>
          </div>
        )}

        <div className="mt-1 px-3 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
          {rankTitle}
        </div>

        {/* Calculation Power Big Display */}
        <div className="mt-4 pt-4 border-t border-slate-800 w-full grid grid-cols-3 gap-2 text-center">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Calc Power</span>
            <span className="text-xl font-mono font-black text-cyan-400">{powerRating}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Player Level</span>
            <span className="text-xl font-mono font-black text-amber-400">{profile.level}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Total XP</span>
            <span className="text-xl font-mono font-black text-purple-400">{profile.xp}</span>
          </div>
        </div>
      </div>

      {/* Lifetime Career Stats Grid */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Career Records & Milestones
        </h3>

        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Total Questions</span>
            <span className="text-base font-mono font-bold text-white">{stats.totalQuestions}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Correct Answers</span>
            <span className="text-base font-mono font-bold text-emerald-400">{stats.correctQuestions}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Critical Hits (&lt;2s)</span>
            <span className="text-base font-mono font-bold text-yellow-400">{stats.criticalHits} ⚡</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Best Answer Streak</span>
            <span className="text-base font-mono font-bold text-amber-400">{stats.bestStreak} 🔥</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Monsters Defeated</span>
            <span className="text-base font-mono font-bold text-purple-400">{stats.monstersDefeated} 👹</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 block">Bosses Overthrown</span>
            <span className="text-base font-mono font-bold text-pink-400">{stats.bossesDefeated} 👑</span>
          </div>
        </div>
      </div>
    </div>
  );
}
