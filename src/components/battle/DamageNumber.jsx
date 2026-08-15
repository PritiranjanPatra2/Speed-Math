import React from 'react';

export function DamageNumber({
  text = '',
  type = 'damage', // 'damage' | 'critical' | 'player_hurt' | 'heal' | 'xp'
  position = 'monster', // 'monster' | 'player'
}) {
  if (!text) return null;

  let colorClasses = 'text-amber-300 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]';
  if (type === 'critical') {
    colorClasses = 'text-yellow-300 font-black text-2xl drop-shadow-[0_0_12px_rgba(250,204,21,1)] scale-110';
  } else if (type === 'player_hurt') {
    colorClasses = 'text-red-400 font-black text-xl drop-shadow-[0_0_10px_rgba(239,68,68,0.9)]';
  } else if (type === 'xp') {
    colorClasses = 'text-cyan-300 font-black text-lg drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]';
  }

  return (
    <div
      className={`floating-damage-number ${position === 'player' ? 'pos-player' : 'pos-monster'} ${colorClasses}`}
    >
      {text}
    </div>
  );
}
