// Storage utility for SpeedMath Monster Battle
const STORAGE_KEY = 'speedmath_monster_battle_v1';

const DEFAULT_DATA = {
  profile: {
    name: 'Math Warrior',
    avatar: 'warrior_default',
    title: 'Novice Calculator',
    outfit: 'hoodie_electric',
    aura: 'none',
    frame: 'frame_bronze',
    level: 1,
    xp: 0,
    coins: 100,
  },
  unlockedLevels: [1],
  completedLevels: {}, // { [levelNum]: { stars: 3, bestScore: 1850, bestTime: 3.2, accuracy: 95 } }
  stats: {
    totalQuestions: 0,
    correctQuestions: 0,
    criticalHits: 0,
    monstersDefeated: 0,
    bossesDefeated: 0,
    damageDealt: 0,
    damageTaken: 0,
    bestStreak: 0,
    totalTimeSpent: 0, // seconds
    battlesPlayed: 0,
    battlesWon: 0,
  },
  topicStats: {
    addition: { attempts: 0, correct: 0, totalTime: 0 },
    subtraction: { attempts: 0, correct: 0, totalTime: 0 },
    multiplication: { attempts: 0, correct: 0, totalTime: 0 },
    division: { attempts: 0, correct: 0, totalTime: 0 },
    squares: { attempts: 0, correct: 0, totalTime: 0 },
    cubes: { attempts: 0, correct: 0, totalTime: 0 },
    square_roots: { attempts: 0, correct: 0, totalTime: 0 },
    percentage: { attempts: 0, correct: 0, totalTime: 0 },
    fractions: { attempts: 0, correct: 0, totalTime: 0 },
    ratio: { attempts: 0, correct: 0, totalTime: 0 },
    average: { attempts: 0, correct: 0, totalTime: 0 },
    simplification: { attempts: 0, correct: 0, totalTime: 0 },
    approximation: { attempts: 0, correct: 0, totalTime: 0 },
    missing_number: { attempts: 0, correct: 0, totalTime: 0 },
    mixed: { attempts: 0, correct: 0, totalTime: 0 },
  },
  dailyStreak: {
    current: 1,
    longest: 1,
    lastActiveDate: new Date().toISOString().split('T')[0],
  },
  dailyChallenge: {
    date: '',
    completed: false,
    score: 0,
    accuracy: 0,
    bestStreak: 0,
  },
  quick60: {
    highScore: 0,
    mostQuestions: 0,
  },
  endless: {
    bestStreak: 0,
    monstersDefeated: 0,
  },
  achievements: {}, // { [id]: { unlocked: true, unlockedAt: ISOString } }
  inventory: ['warrior_default', 'hoodie_electric', 'frame_bronze'],
  sessionHistory: [], // Array of recent battles for charts (last 30)
  settings: {
    sound: true,
    vibration: true,
    animations: true,
    theme: 'dark-cyber',
    showKeyboardHints: true,
  }
};

export function loadGameData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveGameData(DEFAULT_DATA);
      return DEFAULT_DATA;
    }
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_DATA,
      ...parsed,
      profile: { ...DEFAULT_DATA.profile, ...(parsed.profile || {}) },
      stats: { ...DEFAULT_DATA.stats, ...(parsed.stats || {}) },
      topicStats: { ...DEFAULT_DATA.topicStats, ...(parsed.topicStats || {}) },
      dailyStreak: { ...DEFAULT_DATA.dailyStreak, ...(parsed.dailyStreak || {}) },
      settings: { ...DEFAULT_DATA.settings, ...(parsed.settings || {}) },
    };
  } catch (err) {
    console.error('Error loading game data:', err);
    return DEFAULT_DATA;
  }
}

export function saveGameData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving game data:', err);
  }
}

export function updateGameData(updater) {
  const current = loadGameData();
  const updated = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
  saveGameData(updated);
  return updated;
}

export function resetGameData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    saveGameData(DEFAULT_DATA);
    return DEFAULT_DATA;
  } catch (err) {
    console.error('Error resetting game data:', err);
    return DEFAULT_DATA;
  }
}
