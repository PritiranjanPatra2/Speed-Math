import React from 'react';

export function AttackEffect({ type = 'slash', position = 'monster' }) {
  if (!type) return null;

  return (
    <div className={`attack-effect-overlay effect-${type} target-${position}`}>
      {/* 1. Player Saber Slash Beam */}
      {type === 'slash' && (
        <svg className="effect-svg effect-slash-anim" viewBox="0 0 160 160">
          <path
            d="M10 150 Q80 80 150 10"
            stroke="#22d3ee"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
            filter="drop-shadow(0 0 16px #22d3ee)"
          />
          <path
            d="M30 140 Q80 80 130 20"
            stroke="#ffffff"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          {/* Spark Particles */}
          <circle cx="80" cy="80" r="8" fill="#facc15" filter="drop-shadow(0 0 10px #facc15)" />
          <circle cx="110" cy="50" r="5" fill="#ffffff" />
          <circle cx="50" cy="110" r="5" fill="#ffffff" />
        </svg>
      )}

      {/* 2. Player Critical Lightning Strike */}
      {type === 'critical' && (
        <svg className="effect-svg effect-crit-anim" viewBox="0 0 180 180">
          {/* Huge Sky Lightning Bolt */}
          <polygon
            points="90,0 50,85 95,85 75,175 140,75 95,75 125,0"
            fill="#facc15"
            stroke="#ffffff"
            strokeWidth="4"
            filter="drop-shadow(0 0 25px #facc15)"
          />
          {/* Radial Shockwave */}
          <circle cx="90" cy="90" r="70" stroke="#38bdf8" strokeWidth="6" fill="none" strokeDasharray="15,10" className="animate-spin" />
        </svg>
      )}

      {/* 3. Monster Power Attack / Roar Blast */}
      {type === 'monster_hit' && (
        <svg className="effect-svg effect-monster-hit-anim" viewBox="0 0 160 160">
          {/* Claws & Explosion */}
          <path d="M20 30 L80 140" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" filter="drop-shadow(0 0 15px #ef4444)" />
          <path d="M50 20 L110 130" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" filter="drop-shadow(0 0 15px #ef4444)" />
          <path d="M80 10 L140 120" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" filter="drop-shadow(0 0 15px #ef4444)" />
          <circle cx="80" cy="80" r="45" fill="none" stroke="#f97316" strokeWidth="8" filter="drop-shadow(0 0 18px #f97316)" />
        </svg>
      )}
    </div>
  );
}
