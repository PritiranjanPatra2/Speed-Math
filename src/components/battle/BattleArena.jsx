import React from 'react';
import { PlayerCharacter } from '../characters/PlayerCharacter';
import { MonsterCharacter } from '../characters/MonsterCharacter';
import { HealthBar } from './HealthBar';
import { AttackEffect } from './AttackEffect';
import { DamageNumber } from './DamageNumber';

export function BattleArena({
  playerHp = 100,
  playerMaxHp = 100,
  monsterHp = 100,
  monsterMaxHp = 100,
  monster,
  playerState = 'idle',
  monsterState = 'idle',
  playerOutfit = 'hoodie_electric',
  playerAura = 'none',
  activeEffect = null,
  floatingNumbers = [],
  streak = 0,
}) {
  // Elemental themes for battleground
  const elementThemes = {
    Nature: 'from-emerald-950/80 via-slate-950 to-teal-950/90 border-emerald-500/40',
    Dark: 'from-purple-950/80 via-slate-950 to-slate-950 border-purple-500/40',
    Void: 'from-blue-950/80 via-slate-950 to-indigo-950 border-cyan-500/40',
    Fire: 'from-orange-950/80 via-slate-950 to-red-950 border-orange-500/50',
    Ice: 'from-cyan-950/80 via-slate-950 to-sky-950 border-sky-400/50',
    Electric: 'from-amber-950/80 via-slate-950 to-yellow-950 border-yellow-400/50',
    Cosmic: 'from-pink-950/80 via-slate-950 to-purple-950 border-pink-500/50',
    'Ultimate Divine': 'from-purple-950/90 via-fuchsia-950/80 to-slate-950 border-fuchsia-400 shadow-fuchsia-500/30',
  };

  const currentTheme = elementThemes[monster?.element] || elementThemes.Void;

  return (
    <div className={`battle-arena relative w-full rounded-3xl overflow-hidden bg-gradient-to-b ${currentTheme} border-2 p-3 sm:p-5 shadow-2xl flex flex-col justify-between min-h-[290px] sm:min-h-[330px]`}>
      {/* Dynamic Arena Environment Sky & Atmospheric Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/80 pointer-events-none" />

      {/* Floating Arcane Math Runes in Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <span className="absolute top-10 left-10 text-cyan-400 font-mono text-xl animate-pulse">∑</span>
        <span className="absolute top-20 right-20 text-purple-400 font-mono text-2xl animate-pulse">√x</span>
        <span className="absolute top-8 right-1/3 text-amber-400 font-mono text-lg animate-pulse">π</span>
        <span className="absolute top-28 left-1/4 text-rose-400 font-mono text-xl animate-pulse">∫</span>
        <span className="absolute top-16 right-12 text-emerald-400 font-mono text-xl animate-pulse">∞</span>
      </div>

      {/* Arena Upper HUD: Player & Monster HP */}
      <div className="grid grid-cols-2 gap-4 z-20 w-full mb-1">
        <HealthBar
          currentHp={playerHp}
          maxHp={playerMaxHp}
          label="Math Warrior"
          icon="🧙"
          isMonster={false}
        />
        <HealthBar
          currentHp={monsterHp}
          maxHp={monsterMaxHp}
          label={monster?.name || 'Monster'}
          icon={monster?.id === 'calculation_king' ? '👑' : '👹'}
          isMonster={true}
          barColor={monster?.primaryColor}
        />
      </div>

      {/* Arena Battlefield Stage with 3D Depth Isometric Ground */}
      <div className="relative flex-1 flex items-end justify-between px-2 sm:px-6 z-10 min-h-[170px]">
        {/* 3D Battlefield Floor with Perspective Grid and Battle Podiums */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent border-b border-slate-800/80 pointer-events-none">
          {/* Perspective grid floor lines */}
          <div className="w-full h-full opacity-30 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:24px_24px] [transform:perspective(250px)_rotateX(60deg)] origin-bottom" />
        </div>

        {/* ======================================================== */}
        {/* LEFT COMBAT ZONE: PLAYER ON GLOWING RUNIC PODIUM */}
        {/* ======================================================== */}
        <div className="relative flex flex-col items-center z-10 mb-1">
          {/* Glowing Arcane Player Battle Circle */}
          <div className="absolute -bottom-2 w-32 h-10 bg-cyan-500/25 rounded-full blur-sm border-2 border-cyan-400/60 [transform:rotateX(65deg)] animate-pulse" />
          <div className="absolute -bottom-1 w-24 h-7 bg-cyan-400/40 rounded-full blur-[2px] [transform:rotateX(65deg)]" />

          <PlayerCharacter
            state={playerState}
            outfit={playerOutfit}
            aura={playerAura}
            size={145}
          />
        </div>

        {/* ======================================================== */}
        {/* CENTER ARENA: COMBO MULTIPLIER & CLASH PARTICLES */}
        {/* ======================================================== */}
        <div className="flex flex-col items-center justify-center z-10 pointer-events-none mb-6">
          {streak >= 2 ? (
            <div className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase flex items-center gap-1.5 shadow-2xl animate-bounce ${
              streak >= 20
                ? 'bg-gradient-to-r from-fuchsia-600 via-pink-600 to-purple-600 text-white border-2 border-fuchsia-300 ring-4 ring-fuchsia-500/30'
                : streak >= 10
                ? 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 border-2 border-yellow-200 ring-4 ring-yellow-500/30'
                : 'bg-gradient-to-r from-orange-600 via-red-500 to-amber-500 text-white border border-orange-300'
            }`}>
              <span className="text-base">{streak >= 20 ? '⚡' : '🔥'}</span>
              <span>{streak} COMBO</span>
            </div>
          ) : (
            <div className="text-[11px] font-black tracking-widest text-slate-500/60 uppercase">
              ⚡ VS 👹
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* RIGHT COMBAT ZONE: MONSTER ON MENACING RUNIC PODIUM */}
        {/* ======================================================== */}
        <div className="relative flex flex-col items-center z-10 mb-1">
          {/* Glowing Arcane Monster Battle Circle */}
          <div className="absolute -bottom-2 w-36 h-11 bg-purple-600/30 rounded-full blur-sm border-2 border-purple-400/60 [transform:rotateX(65deg)] animate-pulse" />
          <div className="absolute -bottom-1 w-28 h-8 bg-red-500/40 rounded-full blur-[2px] [transform:rotateX(65deg)]" />

          <MonsterCharacter
            type={monster?.id || 'slime'}
            state={monsterState}
            size={160}
          />
        </div>

        {/* Dynamic Projectiles, Slashes & Critical Bolts */}
        {activeEffect && (
          <AttackEffect type={activeEffect.type} position={activeEffect.position} />
        )}

        {/* Floating Combat Damage Numbers */}
        {floatingNumbers.map((fn) => (
          <DamageNumber
            key={fn.id}
            text={fn.text}
            type={fn.type}
            position={fn.position}
          />
        ))}
      </div>
    </div>
  );
}
