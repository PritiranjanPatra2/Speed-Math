import React from 'react';

export function MonsterCharacter({
  type = 'slime', // 'slime' | 'goblin' | 'dark_knight' | 'fire_demon' | 'ice_monster' | 'math_beast' | 'dragon' | 'calculation_king'
  state = 'idle', // 'idle' | 'attack' | 'hurt' | 'defeat' | 'victory'
  size = 230,
  className = '',
}) {
  return (
    <div className={`monster-character-container select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 260 260"
        className={`monster-svg monster-${state} monster-${type}`}
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Universal High-End Monster Gradients & Shaders */}
          <radialGradient id="monsterGlowRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="monsterGlowCyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="slimeCore" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="25%" stopColor="#10b981" />
            <stop offset="65%" stopColor="#047857" />
            <stop offset="100%" stopColor="#022c22" />
          </radialGradient>

          <radialGradient id="acidBubble" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="60%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#065f46" />
          </radialGradient>

          <linearGradient id="demonArmor" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7f1d1d" />
            <stop offset="40%" stopColor="#450a0a" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>

          <radialGradient id="magmaCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#f97316" />
            <stop offset="70%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#450a0a" />
          </radialGradient>

          <linearGradient id="abyssalPlate" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="30%" stopColor="#1e293b" />
            <stop offset="70%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="iceGlacier" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0f9ff" />
            <stop offset="30%" stopColor="#7dd3fc" />
            <stop offset="70%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>

          <linearGradient id="hydraSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="35%" stopColor="#eab308" />
            <stop offset="75%" stopColor="#854d0e" />
            <stop offset="100%" stopColor="#422006" />
          </linearGradient>

          <linearGradient id="dragonScales" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="40%" stopColor="#e11d48" />
            <stop offset="80%" stopColor="#881337" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>

          <radialGradient id="kingCosmicGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#e879f9" />
            <stop offset="40%" stopColor="#a855f7" />
            <stop offset="80%" stopColor="#581c87" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </radialGradient>

          <filter id="ferociousGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Dynamic Monster Ground Shadow */}
        <ellipse cx="130" cy="245" rx="75" ry="16" fill="#000" fillOpacity="0.6" filter="blur(4px)" />

        {/* ======================================================== */}
        {/* 1. MUTATED TOXIC BEHEMOTH SLIME */}
        {/* ======================================================== */}
        {type === 'slime' && (
          <g id="toxicSlimeBeast">
            {/* Ambient Toxic Spores */}
            <circle cx="60" cy="80" r="8" fill="url(#acidBubble)" className="animate-pulse" />
            <circle cx="205" cy="95" r="10" fill="url(#acidBubble)" className="animate-pulse" />
            <circle cx="180" cy="50" r="6" fill="url(#acidBubble)" />

            {/* Jagged Spiked Ooze Body */}
            <path
              d="M40 195 C15 160 25 110 55 80 C80 55 110 40 145 45 C185 50 225 80 235 125 C245 170 230 215 195 235 C155 255 75 250 40 195 Z"
              fill="url(#slimeCore)"
              stroke="#10b981"
              strokeWidth="4"
              filter="drop-shadow(0 0 15px rgba(16, 185, 129, 0.4))"
            />

            {/* Menacing Acidic Spikes & Pseudopods */}
            <polygon points="50,90 25,60 70,80" fill="#047857" stroke="#34d399" strokeWidth="2" />
            <polygon points="120,45 130,10 145,45" fill="#047857" stroke="#34d399" strokeWidth="2" />
            <polygon points="195,70 235,40 210,95" fill="#047857" stroke="#34d399" strokeWidth="2" />
            <polygon points="230,140 260,150 225,175" fill="#047857" stroke="#34d399" strokeWidth="2" />
            <polygon points="30,160 5,175 40,190" fill="#047857" stroke="#34d399" strokeWidth="2" />

            {/* Glowing Internal Acid Nucleus */}
            <circle cx="130" cy="145" r="42" fill="url(#acidBubble)" opacity="0.8" filter="url(#ferociousGlow)" />

            {/* Multiple Predatory Glowing Eyes */}
            <g id="predatoryEyes">
              {/* Left Eye */}
              <ellipse cx="95" cy="115" rx="14" ry="18" fill="#022c22" stroke="#ef4444" strokeWidth="2.5" />
              <ellipse cx="95" cy="115" rx="5" ry="14" fill="#f87171" filter="url(#ferociousGlow)" />
              <ellipse cx="95" cy="115" rx="2" ry="10" fill="#fff" />

              {/* Right Eye */}
              <ellipse cx="165" cy="115" rx="14" ry="18" fill="#022c22" stroke="#ef4444" strokeWidth="2.5" />
              <ellipse cx="165" cy="115" rx="5" ry="14" fill="#f87171" filter="url(#ferociousGlow)" />
              <ellipse cx="165" cy="115" rx="2" ry="10" fill="#fff" />

              {/* Center Forehead Mutation Eye */}
              <ellipse cx="130" cy="85" rx="10" ry="12" fill="#022c22" stroke="#facc15" strokeWidth="2" />
              <ellipse cx="130" cy="85" rx="4" ry="9" fill="#fde047" filter="url(#ferociousGlow)" />
            </g>

            {/* Ferocious Gaping Jaw with Acid Fangs */}
            <path
              d="M75 160 Q130 145 185 160 Q180 215 130 215 Q80 215 75 160 Z"
              fill="#022c22"
              stroke="#34d399"
              strokeWidth="3"
            />
            {/* Top Razor Fangs */}
            <polygon points="85,160 92,178 100,160" fill="#a7f3d0" />
            <polygon points="108,158 116,182 125,158" fill="#a7f3d0" />
            <polygon points="135,158 144,182 152,158" fill="#a7f3d0" />
            <polygon points="160,160 168,178 175,160" fill="#a7f3d0" />

            {/* Bottom Razor Fangs */}
            <polygon points="95,210 102,192 110,210" fill="#a7f3d0" />
            <polygon points="120,212 130,188 140,212" fill="#a7f3d0" />
            <polygon points="150,210 158,192 165,210" fill="#a7f3d0" />

            {/* Dripping Venom Strands */}
            <path d="M102 185 Q98 220 105 230 Q110 220 106 185" fill="#34d399" />
            <path d="M156 185 Q152 225 158 235 Q164 225 160 185" fill="#34d399" />
          </g>
        )}

        {/* ======================================================== */}
        {/* 2. GOBLIN SHADOW RAIDER (Ferocious & Spiked) */}
        {/* ======================================================== */}
        {type === 'goblin' && (
          <g id="goblinShadowRaider">
            {/* Menacing Jagged Goblin Ears */}
            <polygon points="65,95 5,75 55,130" fill="#581c87" stroke="#a855f7" strokeWidth="3" />
            <polygon points="195,95 255,75 205,130" fill="#581c87" stroke="#a855f7" strokeWidth="3" />
            <path d="M25 80 L45 95" stroke="#f43f5e" strokeWidth="2" />

            {/* Hunched Muscular Body & Spiked Pauldrons */}
            <path d="M70 145 C50 170 45 220 65 240 L195 240 C215 220 210 170 190 145 Z" fill="#1e1b4b" stroke="#475569" strokeWidth="3" />

            {/* Shoulder Spikes */}
            <polygon points="50,150 25,130 65,165" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
            <polygon points="210,150 235,130 195,165" fill="#334155" stroke="#94a3b8" strokeWidth="2" />

            {/* Goblin Skull & Jaw */}
            <circle cx="130" cy="115" r="55" fill="#7e22ce" stroke="#3b0764" strokeWidth="4" />

            {/* Piercing Murderous Slit Eyes */}
            <polygon points="90,105 115,115 90,122" fill="#ef4444" filter="url(#ferociousGlow)" />
            <polygon points="170,105 145,115 170,122" fill="#ef4444" filter="url(#ferociousGlow)" />
            <line x1="102" y1="105" x2="102" y2="122" stroke="#fff" strokeWidth="3" />
            <line x1="158" y1="105" x2="158" y2="122" stroke="#fff" strokeWidth="3" />

            {/* Sinister Spiked Fangs */}
            <path d="M90 145 Q130 170 170 145 Q160 190 130 190 Q100 190 90 145 Z" fill="#18181b" stroke="#a855f7" strokeWidth="2" />
            <polygon points="95,145 105,170 115,145" fill="#f8fafc" />
            <polygon points="145,145 155,170 165,145" fill="#f8fafc" />
            <polygon points="120,190 130,165 140,190" fill="#f8fafc" />

            {/* Dual Jagged Poison Daggers */}
            <g transform="translate(195, 110) rotate(25)">
              <polygon points="12,0 24,70 12,90 0,70" fill="#10b981" stroke="#34d399" strokeWidth="2" filter="url(#ferociousGlow)" />
              <rect x="8" y="88" width="8" height="25" fill="#334155" />
            </g>
            <g transform="translate(45, 130) rotate(-25)">
              <polygon points="12,0 24,70 12,90 0,70" fill="#10b981" stroke="#34d399" strokeWidth="2" filter="url(#ferociousGlow)" />
              <rect x="8" y="88" width="8" height="25" fill="#334155" />
            </g>
          </g>
        )}

        {/* ======================================================== */}
        {/* 3. DARK KNIGHT / ABYSSAL OVERLORD */}
        {/* ======================================================== */}
        {type === 'dark_knight' && (
          <g id="darkKnightBeast">
            {/* Colossal Horned Pauldrons */}
            <polygon points="50,110 5,65 65,135" fill="url(#abyssalPlate)" stroke="#38bdf8" strokeWidth="3" />
            <polygon points="210,110 255,65 195,135" fill="url(#abyssalPlate)" stroke="#38bdf8" strokeWidth="3" />

            {/* Armored Chestplate with Abyssal Core */}
            <path d="M60 125 L200 125 L215 240 L45 240 Z" fill="url(#abyssalPlate)" stroke="#64748b" strokeWidth="3" />
            <polygon points="130,145 155,185 130,225 105,185" fill="#0284c7" stroke="#38bdf8" strokeWidth="3" filter="url(#ferociousGlow)" />

            {/* Menacing Gothic Helm & Horns */}
            <polygon points="85,85 55,20 100,55" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <polygon points="175,85 205,20 160,55" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <rect x="85" y="55" width="90" height="85" rx="14" fill="url(#abyssalPlate)" stroke="#38bdf8" strokeWidth="4" />

            {/* Visor Slit with Demonic Cyan Flame Gaze */}
            <rect x="95" y="85" width="70" height="12" rx="3" fill="#0f172a" stroke="#0284c7" strokeWidth="2" />
            <ellipse cx="115" cy="91" rx="8" ry="4" fill="#38bdf8" filter="url(#ferociousGlow)" />
            <ellipse cx="145" cy="91" rx="8" ry="4" fill="#38bdf8" filter="url(#ferociousGlow)" />

            {/* Great Abyssal Runeblade */}
            <g transform="translate(205, 45) rotate(15)">
              <polygon points="12,0 24,120 12,145 0,120" fill="#0284c7" stroke="#67e8f9" strokeWidth="3" filter="url(#ferociousGlow)" />
              <rect x="4" y="145" width="16" height="35" rx="4" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            </g>
          </g>
        )}

        {/* ======================================================== */}
        {/* 4. INFERNAL FIRE DEMON */}
        {/* ======================================================== */}
        {type === 'fire_demon' && (
          <g id="infernalDemonBeast">
            {/* Blazing Flame Wings */}
            <path d="M55 120 Q5 40 10 10 Q40 50 65 85 Q60 30 90 60" fill="url(#magmaCore)" filter="url(#ferociousGlow)" />
            <path d="M205 120 Q255 40 250 10 Q220 50 195 85 Q200 30 170 60" fill="url(#magmaCore)" filter="url(#ferociousGlow)" />

            {/* Massive Obsidian Horns */}
            <path d="M85 85 Q40 10 15 25 Q55 70 80 100 Z" fill="#450a0a" stroke="#f97316" strokeWidth="3" />
            <path d="M175 85 Q220 10 245 25 Q205 70 180 100 Z" fill="#450a0a" stroke="#f97316" strokeWidth="3" />

            {/* Molten Demon Torso & Skull */}
            <path d="M70 135 L190 135 L205 240 L55 240 Z" fill="url(#demonArmor)" stroke="#ea580c" strokeWidth="3" />
            <circle cx="130" cy="120" r="58" fill="url(#magmaCore)" stroke="#7f1d1d" strokeWidth="4" filter="url(#ferociousGlow)" />

            {/* Fiery Slit Eyes */}
            <polygon points="100,105 120,118 95,124" fill="#fef08a" filter="url(#ferociousGlow)" />
            <polygon points="160,105 140,118 165,124" fill="#fef08a" filter="url(#ferociousGlow)" />

            {/* Jagged Lava Maw */}
            <polygon points="90,145 105,165 120,145 130,170 140,145 155,165 170,145 160,185 130,195 100,185" fill="#450a0a" stroke="#f97316" strokeWidth="3" />
          </g>
        )}

        {/* ======================================================== */}
        {/* 5. FROST GOLEM / GLACIAL TITAN */}
        {/* ======================================================== */}
        {type === 'ice_monster' && (
          <g id="frostTitanBeast">
            {/* Razor Ice Spikes Crown */}
            <polygon points="130,15 145,65 115,65" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="3" />
            <polygon points="90,25 115,75 75,75" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
            <polygon points="170,25 185,75 145,75" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />

            {/* Crystalline Glacier Armor */}
            <polygon points="50,130 90,75 170,75 210,130 190,240 70,240" fill="url(#iceGlacier)" stroke="#e0f2fe" strokeWidth="4" filter="drop-shadow(0 0 15px rgba(56, 189, 248, 0.5))" />

            {/* Glacial Core Heart */}
            <polygon points="130,140 160,180 130,220 100,180" fill="#0284c7" stroke="#67e8f9" strokeWidth="3" filter="url(#ferociousGlow)" />

            {/* Razor Eyes */}
            <polygon points="100,105 115,115 100,122" fill="#0284c7" />
            <polygon points="160,105 145,115 160,122" fill="#0284c7" />

            {/* Ice Fangs */}
            <polygon points="105,150 115,168 125,150" fill="#f0f9ff" />
            <polygon points="135,150 145,168 155,150" fill="#f0f9ff" />
          </g>
        )}

        {/* ======================================================== */}
        {/* 6. VEDIC HYDRA / 3-HEADED MATH BEAST */}
        {/* ======================================================== */}
        {type === 'math_beast' && (
          <g id="vedicHydraBeast">
            {/* Left Serpent Head */}
            <g transform="translate(-25, 20)">
              <path d="M85 130 Q50 80 75 50 Q105 50 100 110" fill="url(#hydraSkin)" stroke="#a16207" strokeWidth="3" />
              <polygon points="65,45 80,25 90,45" fill="#facc15" />
              <circle cx="78" cy="55" r="6" fill="#ef4444" filter="url(#ferociousGlow)" />
            </g>

            {/* Right Serpent Head */}
            <g transform="translate(25, 20)">
              <path d="M175 130 Q210 80 185 50 Q155 50 160 110" fill="url(#hydraSkin)" stroke="#a16207" strokeWidth="3" />
              <polygon points="195,45 180,25 170,45" fill="#facc15" />
              <circle cx="182" cy="55" r="6" fill="#ef4444" filter="url(#ferociousGlow)" />
            </g>

            {/* Giant Central Alpha Head */}
            <path d="M85 135 L175 135 L190 240 L70 240 Z" fill="url(#hydraSkin)" stroke="#854d0e" strokeWidth="4" />
            <circle cx="130" cy="115" r="56" fill="url(#hydraSkin)" stroke="#713f12" strokeWidth="4" />

            {/* Golden Dragon Eyes */}
            <polygon points="100,100 120,112 100,118" fill="#ef4444" filter="url(#ferociousGlow)" />
            <polygon points="160,100 140,112 160,118" fill="#ef4444" filter="url(#ferociousGlow)" />

            {/* Matrix Equation Maw */}
            <path d="M95 140 Q130 165 165 140 Q155 185 130 185 Q105 185 95 140 Z" fill="#422006" stroke="#facc15" strokeWidth="3" />
            <polygon points="105,140 115,160 125,140" fill="#fff" />
            <polygon points="135,140 145,160 155,140" fill="#fff" />
          </g>
        )}

        {/* ======================================================== */}
        {/* 7. APEX WYRM / INFERNO DRAGON */}
        {/* ======================================================== */}
        {type === 'dragon' && (
          <g id="apexWyrmDragon">
            {/* Colossal Spiked Wings */}
            <path d="M50 120 Q10 20 0 0 Q40 40 70 70 Q75 20 100 65" fill="url(#dragonScales)" stroke="#fb7185" strokeWidth="3" />
            <path d="M210 120 Q250 20 260 0 Q220 40 190 70 Q185 20 160 65" fill="url(#dragonScales)" stroke="#fb7185" strokeWidth="3" />

            {/* Dragon Horns & Spines */}
            <polygon points="100,60 70,10 90,65" fill="#881337" stroke="#f43f5e" strokeWidth="2" />
            <polygon points="160,60 190,10 170,65" fill="#881337" stroke="#f43f5e" strokeWidth="2" />

            {/* Dragon Head & Scales */}
            <polygon points="80,85 130,45 180,85 165,185 130,210 95,185" fill="url(#dragonScales)" stroke="#f43f5e" strokeWidth="4" filter="drop-shadow(0 0 15px rgba(225, 29, 72, 0.5))" />

            {/* Glowing Slit Eyes */}
            <polygon points="100,100 120,110 102,118" fill="#facc15" filter="url(#ferociousGlow)" />
            <polygon points="160,100 140,110 158,118" fill="#facc15" filter="url(#ferociousGlow)" />

            {/* Dragon Maw with Flaming Breath */}
            <polygon points="105,145 130,175 155,145 145,190 130,195 115,190" fill="#4c0519" stroke="#fbbf24" strokeWidth="2" />
            {state === 'attack' && (
              <path d="M130 175 Q100 220 20 230 Q115 205 130 175 Z" fill="#f59e0b" filter="url(#ferociousGlow)" />
            )}
          </g>
        )}

        {/* ======================================================== */}
        {/* 8. THE CALCULATION KING 👑 (Level 100 Final Boss) */}
        {/* ======================================================== */}
        {type === 'calculation_king' && (
          <g id="theCalculationKing">
            {/* Celestial Arcane Magic Matrix Rings */}
            <circle cx="130" cy="130" r="105" stroke="#e879f9" strokeWidth="3" strokeDasharray="12,8" fill="none" className="king-divine-aura" />
            <circle cx="130" cy="130" r="85" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6,6" fill="none" className="king-divine-aura-reverse" />

            {/* Imperial Royal Cloak */}
            <path d="M50 120 Q130 80 210 120 L230 245 Q130 260 30 245 Z" fill="url(#kingCosmicGrad)" stroke="#c084fc" strokeWidth="4" />

            {/* King Masked Helm */}
            <rect x="90" y="70" width="80" height="85" rx="18" fill="#0f172a" stroke="#e879f9" strokeWidth="4" />

            {/* Imperial Crown with 5 Spikes & Gems */}
            <polygon points="80,75 80,30 100,50 130,10 160,50 180,30 180,75" fill="#f59e0b" stroke="#78350f" strokeWidth="3" filter="url(#ferociousGlow)" />
            <circle cx="130" cy="28" r="6" fill="#ec4899" />
            <circle cx="100" cy="45" r="4" fill="#38bdf8" />
            <circle cx="160" cy="45" r="4" fill="#38bdf8" />

            {/* Ominous Crimson King Eyes */}
            <circle cx="110" cy="100" r="9" fill="#ef4444" filter="url(#ferociousGlow)" />
            <circle cx="150" cy="100" r="9" fill="#ef4444" filter="url(#ferociousGlow)" />
            <line x1="110" y1="91" x2="110" y2="109" stroke="#fff" strokeWidth="3" />
            <line x1="150" y1="91" x2="150" y2="109" stroke="#fff" strokeWidth="3" />

            {/* Scepter of Infinite Calculations */}
            <g transform="translate(195, 65) rotate(15)">
              <line x1="10" y1="0" x2="10" y2="140" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
              <circle cx="10" cy="0" r="18" fill="#581c87" stroke="#fde047" strokeWidth="4" filter="url(#ferociousGlow)" />
              <text x="10" y="6" fontSize="18" fontWeight="black" fill="#fff" textAnchor="middle">∞</text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
