import React, { useState } from 'react';
import { sound } from '../utils/sound';

export function Settings({
  gameData,
  onUpdateSettings,
  onResetProgress,
}) {
  const { settings } = gameData;
  const [confirmReset, setConfirmReset] = useState(false);

  const toggleSound = () => {
    const next = !settings.sound;
    onUpdateSettings({ sound: next });
    if (next) sound.click(true);
  };

  const toggleVibration = () => {
    onUpdateSettings({ vibration: !settings.vibration });
  };

  const toggleAnimations = () => {
    onUpdateSettings({ animations: !settings.animations });
  };

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-4 animate-fadeIn">
      <div>
        <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
          <span>⚙️</span> SETTINGS
        </h2>
        <p className="text-xs text-slate-400 font-medium">
          Preferences & Audio Configuration
        </p>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-4">
        {/* Sound Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold text-white">Audio & Web Audio Synthesizer</h4>
            <p className="text-xs text-slate-400">In-game sound effects & victory fanfares</p>
          </div>
          <button
            type="button"
            onClick={toggleSound}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
              settings.sound ? 'bg-cyan-500' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform transform absolute top-1 ${
                settings.sound ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </div>

        {/* Vibration Toggle */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <div>
            <h4 className="text-sm font-bold text-white">Haptic Vibration</h4>
            <p className="text-xs text-slate-400">Mobile tactile feedback on hit & critical strikes</p>
          </div>
          <button
            type="button"
            onClick={toggleVibration}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
              settings.vibration ? 'bg-cyan-500' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform transform absolute top-1 ${
                settings.vibration ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </div>

        {/* Animations Toggle */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <div>
            <h4 className="text-sm font-bold text-white">Battle Shake & FX</h4>
            <p className="text-xs text-slate-400">High-energy combat visual transitions</p>
          </div>
          <button
            type="button"
            onClick={toggleAnimations}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
              settings.animations ? 'bg-cyan-500' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform transform absolute top-1 ${
                settings.animations ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Reset Progress Section */}
      <div className="bg-red-950/20 border border-red-900/40 rounded-2xl p-4 space-y-3">
        <h4 className="text-sm font-bold text-red-300">Danger Zone</h4>
        <p className="text-xs text-slate-400">
          Reset all unlocked campaign levels, achievements, and stats to factory defaults.
        </p>

        {confirmReset ? (
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-md shadow-red-600/30"
            >
              Yes, Reset Everything
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="px-4 py-2 rounded-xl bg-red-900/50 hover:bg-red-900 text-red-200 border border-red-700/50 text-xs font-bold"
          >
            Reset Game Data
          </button>
        )}
      </div>
    </div>
  );
}
