import React from 'react';
import { SvgIcon } from '../common/SvgIcon';
import { sound } from '../../utils/sound';

export function BottomNav({ activeTab, onSelectTab, soundEnabled = true }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: 'lightning' },
    { id: 'levels', label: 'Campaign', icon: 'swords' },
    { id: 'modes', label: 'Modes', icon: 'clock' },
    { id: 'stats', label: 'Analytics', icon: 'barChart' },
    { id: 'shop', label: 'Armory', icon: 'shoppingBag' },
    { id: 'profile', label: 'Profile', icon: 'user' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-lg border-t border-slate-800/80 px-2 py-1.5 flex items-center justify-around max-w-lg mx-auto sm:max-w-2xl">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              sound.click(soundEnabled);
              onSelectTab(tab.id);
            }}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
              isActive
                ? 'text-cyan-400 font-bold scale-105'
                : 'text-slate-400 hover:text-slate-200 font-medium'
            }`}
          >
            <div className={`p-1 rounded-lg transition-colors ${isActive ? 'bg-cyan-500/15' : ''}`}>
              <SvgIcon name={tab.icon} size={20} color={isActive ? '#22d3ee' : 'currentColor'} />
            </div>
            <span className="text-[10px] tracking-tight mt-0.5">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
