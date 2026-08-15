import React from 'react';

export function PlayerCharacter({
  state = 'idle', // 'idle' | 'thinking' | 'attack' | 'critical' | 'hurt' | 'victory' | 'defeat'
  outfit = 'hoodie_electric',
  aura = 'none',
  size = 200,
  className = '',
}) {
  const outfitColors = {
    hoodie_electric: { primary: '#06b6d4', secondary: '#3b82f6', accent: '#67e8f9', zipper: '#e0f2fe', blade: '#38bdf8' },
    hoodie_crimson: { primary: '#ef4444', secondary: '#f97316', accent: '#fca5a5', zipper: '#fee2e2', blade: '#f97316' },
    hoodie_emerald: { primary: '#10b981', secondary: '#059669', accent: '#6ee7b7', zipper: '#d1fae5', blade: '#34d399' },
    hoodie_royal: { primary: '#a855f7', secondary: '#7c3aed', accent: '#f472b6', zipper: '#fae8ff', blade: '#e879f9' },
  };

  const colors = outfitColors[outfit] || outfitColors.hoodie_electric;

  return (
    <div className={`player-character-container select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 220 220"
        className={`player-svg player-${state}`}
        style={{ overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="playerSkinGrad" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fba04b" />
          </radialGradient>
          <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.primary} />
            <stop offset="100%" stopColor={colors.secondary} />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor={colors.blade} />
            <stop offset="100%" stopColor={colors.secondary} />
          </linearGradient>
          <radialGradient id="auraGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={aura === 'fire' ? '#f97316' : aura === 'cosmic' ? '#d946ef' : '#38bdf8'} stopOpacity="0.8" />
            <stop offset="70%" stopColor={aura === 'fire' ? '#ea580c' : aura === 'cosmic' ? '#a855f7' : '#0284c7'} stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <filter id="playerGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Aura Background */}
        {aura !== 'none' && (
          <circle cx="110" cy="115" r="90" fill="url(#auraGlow)" className="player-aura-pulse" />
        )}

        {/* Dynamic Character Shadow */}
        <ellipse cx="110" cy="205" rx="55" ry="12" fill="#000" fillOpacity="0.5" filter="blur(3px)" />

        {/* Battle Cape / Jacket Flow */}
        <path
          d={state === 'attack' || state === 'critical'
            ? 'M70 120 Q30 150 15 180 Q60 170 85 160 Z'
            : 'M70 120 Q50 150 45 190 Q75 180 85 160 Z'}
          fill="#1e1b4b"
          stroke={colors.primary}
          strokeWidth="2"
        />

        {/* Legs & Combat Sneakers */}
        <g id="playerLegs">
          {/* Left Leg */}
          <rect x="85" y="160" width="18" height="32" rx="7" fill="#0f172a" />
          <path d="M78 190 Q90 188 104 190 L106 202 Q90 205 76 202 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
          <rect x="76" y="198" width="28" height="5" rx="2" fill={colors.primary} />

          {/* Right Leg */}
          <rect x="117" y="160" width="18" height="32" rx="7" fill="#0f172a" />
          <path d="M115 190 Q127 188 141 190 L143 202 Q127 205 113 202 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
          <rect x="114" y="198" width="28" height="5" rx="2" fill={colors.primary} />
        </g>

        {/* Torso & Combat Hoodie */}
        <g id="playerBody">
          <path
            d="M72 110 C72 95 148 95 148 110 L154 165 C154 172 66 172 66 165 Z"
            fill="url(#hoodieGrad)"
            stroke="#0f172a"
            strokeWidth="3"
          />
          {/* Glowing Math Runes on Jacket */}
          <text x="110" y="145" fontSize="16" fontWeight="900" fill="#ffffff" fillOpacity="0.85" textAnchor="middle" filter="url(#playerGlow)">⚡∑</text>

          <line x1="110" y1="108" x2="110" y2="165" stroke={colors.zipper} strokeWidth="3" strokeDasharray="3,2" />
          <path d="M88 142 Q110 152 132 142" stroke={colors.accent} strokeWidth="2.5" fill="none" />
        </g>

        {/* Head, Spiky Hair & Focused Eyes */}
        <g id="playerHead">
          {/* Hair Back */}
          <circle cx="110" cy="68" r="42" fill="url(#hairGrad)" />

          {/* Face */}
          <circle cx="110" cy="74" r="34" fill="url(#playerSkinGrad)" stroke="#d97706" strokeWidth="1.5" />

          {/* Intense Anime Combat Eyes */}
          {state === 'hurt' || state === 'defeat' ? (
            <g stroke="#0f172a" strokeWidth="4" strokeLinecap="round">
              <line x1="86" y1="70" x2="98" y2="82" />
              <line x1="98" y1="70" x2="86" y2="82" />
              <line x1="122" y1="70" x2="134" y2="82" />
              <line x1="134" y1="70" x2="122" y2="82" />
            </g>
          ) : state === 'victory' ? (
            <g stroke="#0f172a" strokeWidth="4" strokeLinecap="round" fill="none">
              <path d="M86 78 Q93 68 100 78" />
              <path d="M120 78 Q127 68 134 78" />
            </g>
          ) : (
            <g id="intenseCombatEyes">
              {/* Sharp Determined Eyebrows */}
              <polygon points="82,60 102,66 84,63" fill="#0f172a" />
              <polygon points="138,60 118,66 136,63" fill="#0f172a" />

              {/* Eyes */}
              <polygon points="86,68 102,72 96,78 84,74" fill="#0f172a" />
              <circle cx="93" cy="72" r="3.5" fill="#38bdf8" filter="url(#playerGlow)" />
              <circle cx="92" cy="71" r="1.5" fill="#ffffff" />

              <polygon points="134,68 118,72 124,78 136,74" fill="#0f172a" />
              <circle cx="127" cy="72" r="3.5" fill="#38bdf8" filter="url(#playerGlow)" />
              <circle cx="126" cy="71" r="1.5" fill="#ffffff" />
            </g>
          )}

          {/* Mouth */}
          {state === 'victory' ? (
            <path d="M102 90 Q110 104 118 90 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          ) : state === 'hurt' || state === 'defeat' ? (
            <path d="M104 94 Q110 88 116 94" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />
          ) : state === 'attack' || state === 'critical' ? (
            <path d="M102 90 Q110 102 118 90 Z" fill="#0f172a" />
          ) : (
            <path d="M104 90 Q110 94 116 90" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          )}

          {/* Spiky Anime Hair Bangs */}
          <polygon points="72,55 92,30 110,50" fill="url(#hairGrad)" />
          <polygon points="98,45 125,22 135,48" fill="url(#hairGrad)" />
          <polygon points="125,48 152,36 142,65" fill="url(#hairGrad)" />
          <polygon points="65,65 78,50 85,75" fill="url(#hairGrad)" />

          {/* Glowing SpeedMath Headband */}
          <path d="M74 58 Q110 48 146 58" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" fill="none" />
          <polygon points="110,48 115,55 108,55 113,62 106,62" fill="#fbbf24" filter="url(#playerGlow)" />
        </g>

        {/* Arms & Glowing Math Rune Blade / Arcane Calculator Gauntlet */}
        <g id="playerArmsAndWeapons">
          {/* Left Arm / Shield Hand */}
          <path d="M72 112 Q52 130 64 150" stroke={colors.primary} strokeWidth="14" strokeLinecap="round" fill="none" />
          <circle cx="65" cy="150" r="8" fill="url(#playerSkinGrad)" />

          {/* Right Arm Wielding Glowing Calculation Saber */}
          <path
            d={state === 'attack' || state === 'critical'
              ? 'M148 112 Q178 95 190 75'
              : 'M148 112 Q168 130 160 152'}
            stroke={colors.primary}
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx={state === 'attack' || state === 'critical' ? 190 : 160}
            cy={state === 'attack' || state === 'critical' ? 75 : 152}
            r="8"
            fill="url(#playerSkinGrad)"
          />

          {/* Glowing Arcane Rune Saber (Weapon) */}
          <g
            transform={
              state === 'attack' || state === 'critical'
                ? 'translate(178, 30) rotate(35)'
                : 'translate(155, 130) rotate(-15)'
            }
          >
            {/* Energy Blade with Math Glyphs */}
            <polygon points="8,0 18,75 8,90 -2,75" fill="url(#bladeGrad)" stroke="#ffffff" strokeWidth="2" filter="url(#playerGlow)" />
            <text x="8" y="55" fontSize="10" fontWeight="black" fill="#0f172a" textAnchor="middle">√⚡</text>
            {/* Hilt */}
            <rect x="2" y="90" width="12" height="20" rx="3" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
            <circle cx="8" cy="112" r="4" fill="#38bdf8" />
          </g>
        </g>
      </svg>
    </div>
  );
}
