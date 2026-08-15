import React, { useState } from 'react';
import { SHOP_ITEMS } from '../data/shopItems';
import { PlayerCharacter } from '../components/characters/PlayerCharacter';
import { SvgIcon } from '../components/common/SvgIcon';
import { sound } from '../utils/sound';

export function Shop({
  gameData,
  onBuyItem,
  onEquipItem,
}) {
  const { profile, inventory = [], settings } = gameData;
  const soundEnabled = settings?.sound !== false;
  const [activeCategory, setActiveCategory] = useState('outfit'); // 'outfit' | 'aura' | 'frame'

  const filteredItems = SHOP_ITEMS.filter((item) => item.type === activeCategory);

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-4 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <span>🛡️</span> WARRIOR ARMORY
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            Cosmetic styles & elemental calculation auras
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-950/80 border border-amber-500/50 rounded-full font-mono text-amber-300 font-black text-sm">
          <SvgIcon name="coin" size={16} color="#f59e0b" />
          <span>{profile.coins}</span>
        </div>
      </div>

      {/* Live Character Preview Card */}
      <div className="rounded-3xl bg-gradient-to-b from-slate-900 to-indigo-950/60 border border-slate-800 p-4 flex items-center justify-center relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 to-transparent pointer-events-none" />
        <PlayerCharacter
          state="idle"
          outfit={profile.outfit}
          aura={profile.aura}
          size={140}
        />
      </div>

      {/* Category Filter Tabs */}
      <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
        <button
          type="button"
          onClick={() => {
            sound.click(soundEnabled);
            setActiveCategory('outfit');
          }}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeCategory === 'outfit' ? 'bg-cyan-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          🥋 Combat Hoodies
        </button>
        <button
          type="button"
          onClick={() => {
            sound.click(soundEnabled);
            setActiveCategory('aura');
          }}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeCategory === 'aura' ? 'bg-cyan-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          ⚡ Math Auras
        </button>
        <button
          type="button"
          onClick={() => {
            sound.click(soundEnabled);
            setActiveCategory('frame');
          }}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeCategory === 'frame' ? 'bg-cyan-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          🖼 Avatar Frames
        </button>
      </div>

      {/* Item Cards Grid */}
      <div className="space-y-3">
        {filteredItems.map((item) => {
          const isOwned = inventory.includes(item.id) || item.unlockedByDefault;
          const isEquipped =
            (item.type === 'outfit' && profile.outfit === item.id) ||
            (item.type === 'aura' && profile.aura === item.id) ||
            (item.type === 'frame' && profile.frame === item.id);

          const canAfford = profile.coins >= item.price;

          return (
            <div
              key={item.id}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-md"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white">{item.name}</h4>
                  {isEquipped && (
                    <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 text-[10px] font-bold border border-cyan-500/40">
                      EQUIPPED
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400">{item.description}</p>
              </div>

              <div>
                {isEquipped ? (
                  <button
                    type="button"
                    disabled
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 text-slate-500 text-xs font-bold cursor-not-allowed"
                  >
                    Active
                  </button>
                ) : isOwned ? (
                  <button
                    type="button"
                    onClick={() => {
                      sound.click(soundEnabled);
                      onEquipItem(item);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md shadow-cyan-600/30 active:scale-95 transition-all cursor-pointer"
                  >
                    Equip
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => {
                      if (canAfford) {
                        sound.achievement(soundEnabled);
                        onBuyItem(item);
                      }
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      canAfford
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/30 active:scale-95 cursor-pointer'
                        : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                    }`}
                  >
                    <SvgIcon name="coin" size={14} color={canAfford ? '#000' : '#64748b'} />
                    <span>{item.price}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
