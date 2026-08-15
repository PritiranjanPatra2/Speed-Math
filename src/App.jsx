import React, { useState, useEffect } from 'react';
import { loadGameData, updateGameData, resetGameData } from './utils/storage';
import { calculateDailyStreak } from './utils/dates';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { Home } from './pages/Home';
import { Battle } from './pages/Battle';
import { LevelSelect } from './pages/LevelSelect';
import { ModesSelect } from './pages/ModesSelect';
import { Result } from './pages/Result';
import { Stats } from './pages/Stats';
import { Shop } from './pages/Shop';
import { Achievements } from './pages/Achievements';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { Modal } from './components/common/Modal';
import { sound } from './utils/sound';

export function App() {
  const [gameData, setGameData] = useState(() => loadGameData());
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'levels' | 'modes' | 'stats' | 'shop' | 'profile'
  const [inBattle, setInBattle] = useState(false);
  const [battleConfig, setBattleConfig] = useState(null);
  const [lastBattleResult, setLastBattleResult] = useState(null);
  const [showResultScreen, setShowResultScreen] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showTutorialModal, setShowTutorialModal] = useState(false);

  // Daily Streak check on load
  useEffect(() => {
    const updated = updateGameData((prev) => {
      const streakInfo = calculateDailyStreak(prev.dailyStreak?.lastActiveDate, prev.dailyStreak?.current || 1);
      return {
        ...prev,
        dailyStreak: {
          current: streakInfo.current,
          longest: Math.max(streakInfo.current, prev.dailyStreak?.longest || 1),
          lastActiveDate: streakInfo.lastActiveDate,
        },
      };
    });
    setGameData(updated);

    // Show tutorial on brand new games
    if (updated.stats.totalQuestions === 0) {
      setShowTutorialModal(true);
    }
  }, []);

  // Audio mute/unmute toggle
  const handleToggleSound = () => {
    const nextSound = !(gameData.settings?.sound !== false);
    const updated = updateGameData((prev) => ({
      ...prev,
      settings: { ...prev.settings, sound: nextSound },
    }));
    setGameData(updated);
    if (nextSound) sound.click(true);
  };

  // Start any Battle mode
  const handleStartBattle = (config) => {
    setBattleConfig(config);
    setInBattle(true);
    setShowResultScreen(false);
  };

  // Battle End Resolution
  const handleBattleEnd = (result) => {
    setLastBattleResult(result);
    setInBattle(false);
    setShowResultScreen(true);

    const updated = updateGameData((prev) => {
      const newTotalQuestions = prev.stats.totalQuestions + result.totalQuestions;
      const newCorrect = prev.stats.correctQuestions + result.correct;
      const newCritical = prev.stats.criticalHits + (result.criticalHits || 0);
      const newMonstersDefeated = prev.stats.monstersDefeated + (result.isVictory ? 1 : 0);
      const isBoss = result.monster?.id === 'calculation_king' || (result.level % 10 === 0);
      const newBossesDefeated = prev.stats.bossesDefeated + (result.isVictory && isBoss ? 1 : 0);

      // Level progression & stars
      const newCompletedLevels = { ...prev.completedLevels };
      const newUnlockedLevels = [...prev.unlockedLevels];

      if (result.mode === 'campaign' && result.isVictory) {
        newCompletedLevels[result.level] = {
          stars: Math.max(newCompletedLevels[result.level]?.stars || 0, result.accuracy >= 90 ? 3 : result.accuracy >= 75 ? 2 : 1),
          bestScore: Math.max(newCompletedLevels[result.level]?.bestScore || 0, result.score),
          bestTime: result.averageTime,
          accuracy: result.accuracy,
        };

        const nextLvl = result.level + 1;
        if (nextLvl <= 100 && !newUnlockedLevels.includes(nextLvl)) {
          newUnlockedLevels.push(nextLvl);
        }
      }

      // XP & Player Leveling
      const totalXp = prev.profile.xp + result.xp;
      const calculatedPlayerLevel = Math.floor(totalXp / 500) + 1;
      const newCoins = prev.profile.coins + result.coins;

      // Session History (keep last 30)
      const sessionHistory = [
        ...(prev.sessionHistory || []),
        {
          date: new Date().toISOString(),
          mode: result.mode,
          level: result.level,
          accuracy: result.accuracy,
          averageTime: result.averageTime,
          score: result.score,
          isVictory: result.isVictory,
        }
      ].slice(-30);

      return {
        ...prev,
        profile: {
          ...prev.profile,
          xp: totalXp,
          level: Math.max(prev.profile.level, calculatedPlayerLevel),
          coins: newCoins,
        },
        unlockedLevels: newUnlockedLevels,
        completedLevels: newCompletedLevels,
        stats: {
          ...prev.stats,
          totalQuestions: newTotalQuestions,
          correctQuestions: newCorrect,
          criticalHits: newCritical,
          monstersDefeated: newMonstersDefeated,
          bossesDefeated: newBossesDefeated,
          damageDealt: prev.stats.damageDealt + result.damageDealt,
          damageTaken: prev.stats.damageTaken + result.damageTaken,
          bestStreak: Math.max(prev.stats.bestStreak, result.bestStreak),
          totalTimeSpent: prev.stats.totalTimeSpent + (result.averageTime * result.correct),
          battlesPlayed: prev.stats.battlesPlayed + 1,
          battlesWon: prev.stats.battlesWon + (result.isVictory ? 1 : 0),
        },
        sessionHistory,
      };
    });

    setGameData(updated);
  };

  // Exit Battle back to menu
  const handleExitBattle = () => {
    setInBattle(false);
    setShowResultScreen(false);
  };

  // Armory purchase / equip
  const handleBuyItem = (item) => {
    const updated = updateGameData((prev) => {
      if (prev.profile.coins < item.price) return prev;
      const newInventory = [...prev.inventory, item.id];
      const newProfile = {
        ...prev.profile,
        coins: prev.profile.coins - item.price,
        [item.type]: item.id, // Auto-equip on purchase
      };
      return { ...prev, profile: newProfile, inventory: newInventory };
    });
    setGameData(updated);
  };

  const handleEquipItem = (item) => {
    const updated = updateGameData((prev) => ({
      ...prev,
      profile: { ...prev.profile, [item.type]: item.id },
    }));
    setGameData(updated);
  };

  // Claim Achievement
  const handleClaimAchievement = (ach) => {
    const updated = updateGameData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        coins: prev.profile.coins + ach.rewardCoins,
        xp: prev.profile.xp + ach.rewardXp,
      },
      achievements: {
        ...prev.achievements,
        [ach.id]: { unlocked: true, unlockedAt: new Date().toISOString() },
      },
    }));
    setGameData(updated);
  };

  const handleUpdateName = (name) => {
    const updated = updateGameData((prev) => ({
      ...prev,
      profile: { ...prev.profile, name },
    }));
    setGameData(updated);
  };

  const handleUpdateSettings = (newSettings) => {
    const updated = updateGameData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings },
    }));
    setGameData(updated);
  };

  const handleResetProgress = () => {
    const fresh = resetGameData();
    setGameData(fresh);
    setShowSettingsModal(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Top Header (Shown outside battle) */}
      {!inBattle && (
        <Header
          profile={gameData.profile}
          dailyStreak={gameData.dailyStreak}
          soundEnabled={gameData.settings?.sound !== false}
          onToggleSound={handleToggleSound}
          onOpenSettings={() => setShowSettingsModal(true)}
          onNavigateHome={() => {
            setShowResultScreen(false);
            setActiveTab('home');
          }}
        />
      )}

      {/* Main Content Router */}
      <main className="flex-1 flex flex-col">
        {inBattle ? (
          <Battle
            battleConfig={battleConfig}
            gameData={gameData}
            onBattleEnd={handleBattleEnd}
            onExitBattle={handleExitBattle}
          />
        ) : showResultScreen ? (
          <Result
            battleResult={lastBattleResult}
            gameData={gameData}
            onNextLevel={(nextLvl) => handleStartBattle({ mode: 'campaign', level: nextLvl })}
            onReplay={() => handleStartBattle(battleConfig)}
            onHome={() => {
              setShowResultScreen(false);
              setActiveTab('home');
            }}
          />
        ) : activeTab === 'home' ? (
          <Home
            gameData={gameData}
            onStartBattle={handleStartBattle}
            onSelectTab={setActiveTab}
            onStartQuick60={() => handleStartBattle({ mode: 'quick60', title: '60s Speed Rush' })}
            onStartDaily={() => handleStartBattle({ mode: 'daily', title: 'Daily Monster', totalQuestions: 20 })}
            onStartWeakArea={(category) =>
              handleStartBattle({
                mode: 'weak_area',
                topic: category,
                title: 'Weak Area Targeted Training',
                totalQuestions: 15,
              })
            }
          />
        ) : activeTab === 'levels' ? (
          <LevelSelect
            gameData={gameData}
            onStartLevel={(lvl) => handleStartBattle({ mode: 'campaign', level: lvl })}
            onBack={() => setActiveTab('home')}
          />
        ) : activeTab === 'modes' ? (
          <ModesSelect
            gameData={gameData}
            onStartBattle={handleStartBattle}
          />
        ) : activeTab === 'stats' ? (
          <Stats gameData={gameData} />
        ) : activeTab === 'shop' ? (
          <Shop
            gameData={gameData}
            onBuyItem={handleBuyItem}
            onEquipItem={handleEquipItem}
          />
        ) : activeTab === 'profile' ? (
          <Profile
            gameData={gameData}
            onUpdateName={handleUpdateName}
          />
        ) : null}
      </main>

      {/* Bottom Navigation Bar */}
      {!inBattle && (
        <BottomNav
          activeTab={showResultScreen ? '' : activeTab}
          onSelectTab={(tab) => {
            setShowResultScreen(false);
            setActiveTab(tab);
          }}
          soundEnabled={gameData.settings?.sound !== false}
        />
      )}

      {/* Settings Modal */}
      <Modal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        title="Settings & Audio"
      >
        <Settings
          gameData={gameData}
          onUpdateSettings={handleUpdateSettings}
          onResetProgress={handleResetProgress}
        />
      </Modal>

      {/* First-Time Experience Tutorial Modal */}
      <Modal
        isOpen={showTutorialModal}
        onClose={() => setShowTutorialModal(false)}
        title="⚡ WELCOME TO SPEEDMATH MONSTER!"
      >
        <div className="space-y-3 text-center">
          <div className="text-4xl">⚡👹</div>
          <h4 className="text-lg font-black text-white">CALCULATE FAST. DEFEAT MONSTERS.</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Train for Banking exams (SBI PO, IBPS, RRB) by solving speed-math questions to battle monsters!
          </p>

          <div className="grid grid-cols-3 gap-2 text-[11px] font-bold pt-2">
            <div className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">
              ⚡ CORRECT & FAST<br />YOU ATTACK
            </div>
            <div className="p-2 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300">
              ✕ WRONG ANSWER<br />MONSTER HITS
            </div>
            <div className="p-2 rounded-xl bg-amber-950/80 border border-amber-500/40 text-amber-300">
              ⏱ TIME RUNS OUT<br />MONSTER HITS
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowTutorialModal(false);
              handleStartBattle({ mode: 'campaign', level: 1 });
            }}
            className="w-full mt-4 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black text-sm tracking-wide shadow-lg shadow-cyan-500/30"
          >
            START LEVEL 1 TUTORIAL ⚔️
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default App;
