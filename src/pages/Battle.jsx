import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BattleArena } from '../components/battle/BattleArena';
import { QuestionCard } from '../components/battle/QuestionCard';
import { AnswerOption } from '../components/battle/AnswerOption';
import { Timer } from '../components/battle/Timer';
import { generateQuestion } from '../engine/questionGenerator';
import { validateQuestion } from '../engine/questionValidator';
import { evaluatePlayerAnswer, evaluateTimeout } from '../engine/battleEngine';
import { getLevelConfig } from '../data/levels';
import { sound } from '../utils/sound';
import { vibration } from '../utils/vibration';

export function Battle({
  battleConfig = { mode: 'campaign', level: 1 },
  gameData,
  onBattleEnd,
  onExitBattle,
}) {
  const { profile, settings } = gameData;
  const soundEnabled = settings?.sound !== false;
  const vibrationEnabled = settings?.vibration !== false;

  // Initialize level/battle configuration
  const levelInfo = getLevelConfig(battleConfig.level || 1);
  const monsterData = battleConfig.customMonster || levelInfo.monster;
  const difficultyTier = battleConfig.difficulty || levelInfo.difficulty;
  const totalQuestions = battleConfig.mode === 'quick60' ? 999 : (battleConfig.totalQuestions || levelInfo.questionsCount || 20);
  const timeLimitPerQuestion = battleConfig.mode === 'quick60' ? 6.0 : (battleConfig.timeLimit || levelInfo.timeLimit || 7.0);

  // Battle State
  const [playerHp, setPlayerHp] = useState(100);
  const [playerMaxHp] = useState(100);
  const [monsterHp, setMonsterHp] = useState(monsterData.baseHp);
  const [monsterMaxHp] = useState(monsterData.baseHp);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionHistory, setQuestionHistory] = useState([]);

  // Turn evaluation state
  const [isAnsweringLocked, setIsAnsweringLocked] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [lastOutcome, setLastOutcome] = useState(null); // 'correct' | 'wrong' | 'timeout'
  const [showCorrectHighlight, setShowCorrectHighlight] = useState(false);

  // Animations & FX State
  const [playerState, setPlayerState] = useState('idle');
  const [monsterState, setMonsterState] = useState('idle');
  const [activeEffect, setActiveEffect] = useState(null);
  const [floatingNumbers, setFloatingNumbers] = useState([]);
  const [screenShake, setScreenShake] = useState(false);

  // Streak & Session Telemetry
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [timeoutCount, setTimeoutCount] = useState(0);
  const [totalTimeTaken, setTotalTimeTaken] = useState(0);
  const [damageDealt, setDamageDealt] = useState(0);
  const [damageTaken, setDamageTaken] = useState(0);
  const [score, setScore] = useState(0);
  const [xpGained, setXpGained] = useState(0);
  const [coinsGained, setCoinsGained] = useState(0);
  const [criticalHits, setCriticalHits] = useState(0);

  // Quick 60 Rush overall clock
  const [quick60TimeRemaining, setQuick60TimeRemaining] = useState(60.0);

  // Question countdown clock
  const [timeRemaining, setTimeRemaining] = useState(timeLimitPerQuestion);
  const timerRef = useRef(null);
  const quick60TimerRef = useRef(null);

  // Helper to load next verified question
  const loadNextQuestion = useCallback(() => {
    let allowedTypes = battleConfig.allowedTypes || levelInfo.allowedTypes || ['addition', 'multiplication'];
    if (battleConfig.topic) {
      allowedTypes = [battleConfig.topic];
    }
    const randomCategory = allowedTypes[Math.floor(Math.random() * allowedTypes.length)];

    let validQ = null;
    let attempts = 0;
    while (!validQ && attempts < 10) {
      attempts++;
      const generated = generateQuestion(randomCategory, difficultyTier, questionHistory);
      const validation = validateQuestion(generated);
      if (validation.isValid) {
        validQ = generated;
      }
    }

    setCurrentQuestion(validQ);
    setSelectedOption(null);
    setLastOutcome(null);
    setShowCorrectHighlight(false);
    setIsAnsweringLocked(false);
    setTimeRemaining(timeLimitPerQuestion);
    setPlayerState('idle');
    setMonsterState('idle');
    setActiveEffect(null);

    if (validQ) {
      setQuestionHistory((prev) => [...prev, validQ.prompt]);
    }
  }, [battleConfig, levelInfo, difficultyTier, questionHistory, timeLimitPerQuestion]);

  // Load first question on mount
  useEffect(() => {
    loadNextQuestion();
  }, []);

  // Finish Battle Callback
  const handleEndBattle = useCallback((isVictory) => {
    clearInterval(timerRef.current);
    clearInterval(quick60TimerRef.current);

    const totalAnswered = correctCount + wrongCount + timeoutCount;
    const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
    const averageTime = correctCount > 0 ? Number((totalTimeTaken / correctCount).toFixed(2)) : 0;

    if (isVictory) {
      sound.victory(soundEnabled);
      vibration.victory(vibrationEnabled);
    } else {
      sound.defeat(soundEnabled);
    }

    onBattleEnd?.({
      isVictory,
      mode: battleConfig.mode,
      level: battleConfig.level,
      monster: monsterData,
      totalQuestions: totalAnswered,
      correct: correctCount,
      wrong: wrongCount,
      timedOut: timeoutCount,
      accuracy,
      averageTime,
      bestStreak,
      damageDealt,
      damageTaken,
      score,
      xp: xpGained + (isVictory ? (levelInfo.isBoss ? 500 : 250) : 50),
      coins: coinsGained + (isVictory ? (levelInfo.isBoss ? 100 : 40) : 10),
      criticalHits,
    });
  }, [correctCount, wrongCount, timeoutCount, totalTimeTaken, bestStreak, damageDealt, damageTaken, score, xpGained, coinsGained, criticalHits, soundEnabled, vibrationEnabled, onBattleEnd, battleConfig, monsterData, levelInfo]);

  // Check victory / defeat conditions
  useEffect(() => {
    if (monsterHp <= 0) {
      setMonsterState('defeat');
      setPlayerState('victory');
      const timer = setTimeout(() => {
        handleEndBattle(true);
      }, 900);
      return () => clearTimeout(timer);
    }

    if (playerHp <= 0) {
      setPlayerState('defeat');
      setMonsterState('victory');
      const timer = setTimeout(() => {
        handleEndBattle(false);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [monsterHp, playerHp, handleEndBattle]);

  // Quick 60 Master Clock
  useEffect(() => {
    if (battleConfig.mode !== 'quick60') return;

    quick60TimerRef.current = setInterval(() => {
      setQuick60TimeRemaining((prev) => {
        if (prev <= 0.1) {
          clearInterval(quick60TimerRef.current);
          handleEndBattle(monsterHp <= 0);
          return 0;
        }
        return Number((prev - 0.1).toFixed(1));
      });
    }, 100);

    return () => clearInterval(quick60TimerRef.current);
  }, [battleConfig.mode, handleEndBattle, monsterHp]);

  // Handle Timeout resolution
  const handleTimeout = useCallback(() => {
    if (isAnsweringLocked) return;
    setIsAnsweringLocked(true);
    setLastOutcome('timeout');
    setShowCorrectHighlight(true);

    const result = evaluateTimeout(difficultyTier);
    setTimeoutCount((c) => c + 1);
    setStreak(0);
    setDamageTaken((d) => d + result.playerDamageTaken);

    // Sound & Vibration
    sound.wrong(soundEnabled);
    sound.monsterAttack(soundEnabled);
    vibration.monsterAttack(vibrationEnabled);

    // Animations
    setMonsterState('attack');
    setPlayerState('hurt');
    setActiveEffect({ type: 'monster_hit', position: 'player' });
    setScreenShake(true);

    // Floating combat text
    const fnId = Date.now();
    setFloatingNumbers((prev) => [
      ...prev,
      { id: fnId, text: `-${result.playerDamageTaken} HP`, type: 'player_hurt', position: 'player' },
    ]);

    // Apply player damage
    setPlayerHp((hp) => Math.max(0, hp - result.playerDamageTaken));

    // Next turn timer
    setTimeout(() => {
      setScreenShake(false);
      setFloatingNumbers((prev) => prev.filter((f) => f.id !== fnId));

      if (questionIndex + 1 >= totalQuestions && battleConfig.mode !== 'quick60') {
        handleEndBattle(false);
      } else {
        setQuestionIndex((i) => i + 1);
        loadNextQuestion();
      }
    }, 900);
  }, [isAnsweringLocked, difficultyTier, soundEnabled, vibrationEnabled, questionIndex, totalQuestions, battleConfig.mode, handleEndBattle, loadNextQuestion]);

  // Question Per-Turn Countdown Timer
  useEffect(() => {
    if (isAnsweringLocked || !currentQuestion) return;

    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0.1) {
          clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        // Warning sound tick at low time
        if (prev <= 3.0 && Math.round(prev * 10) % 10 === 0) {
          sound.timerTick(soundEnabled, prev <= 1.5);
        }
        return Number((prev - 0.1).toFixed(1));
      });
    }, 100);

    return () => clearInterval(timerRef.current);
  }, [isAnsweringLocked, currentQuestion, handleTimeout, soundEnabled]);

  // Handle Player Answer Selection
  const handleSelectAnswer = useCallback((selectedOptionValue) => {
    if (isAnsweringLocked || !currentQuestion) return;

    clearInterval(timerRef.current);
    setIsAnsweringLocked(true);
    setSelectedOption(selectedOptionValue);

    const result = evaluatePlayerAnswer(
      currentQuestion,
      selectedOptionValue,
      timeRemaining,
      timeLimitPerQuestion,
      difficultyTier,
      streak
    );

    setTotalTimeTaken((t) => t + result.timeTaken);

    if (result.isCorrect) {
      // OUTCOME 1: CORRECT + WITHIN TIME
      setLastOutcome('correct');
      setCorrectCount((c) => c + 1);
      setStreak(result.streak);
      setBestStreak((b) => Math.max(b, result.streak));
      setDamageDealt((d) => d + result.playerDamageDealt);
      setScore((s) => s + result.scoreGained);
      setXpGained((x) => x + result.xpGained);
      setCoinsGained((c) => c + result.coinsGained);

      const isCrit = result.hitType === 'critical';
      if (isCrit) {
        setCriticalHits((ch) => ch + 1);
        sound.critical(soundEnabled);
        vibration.critical(vibrationEnabled);
      } else {
        sound.correct(soundEnabled);
        sound.slash(soundEnabled);
        vibration.correct(vibrationEnabled);
      }

      // Trigger Player Attack Animation
      setPlayerState(isCrit ? 'critical' : 'attack');
      setMonsterState('hurt');
      setActiveEffect({ type: isCrit ? 'critical' : 'slash', position: 'monster' });

      // Floating damage number
      const fnId = Date.now();
      const damageText = isCrit
        ? `⚡ -${result.playerDamageDealt} CRIT!`
        : `⚔️ -${result.playerDamageDealt}`;

      setFloatingNumbers((prev) => [
        ...prev,
        { id: fnId, text: damageText, type: isCrit ? 'critical' : 'damage', position: 'monster' },
      ]);

      // Apply monster damage
      setMonsterHp((hp) => Math.max(0, hp - result.playerDamageDealt));

      setTimeout(() => {
        setFloatingNumbers((prev) => prev.filter((f) => f.id !== fnId));
        if (monsterHp - result.playerDamageDealt <= 0) {
          // Monster dead - battle end triggered by effect
          return;
        }

        if (questionIndex + 1 >= totalQuestions && battleConfig.mode !== 'quick60') {
          handleEndBattle(true);
        } else {
          setQuestionIndex((i) => i + 1);
          loadNextQuestion();
        }
      }, 850);
    } else {
      // OUTCOME 2: WRONG ANSWER
      setLastOutcome('wrong');
      setShowCorrectHighlight(true);
      setWrongCount((w) => w + 1);
      setStreak(0);
      setDamageTaken((d) => d + result.playerDamageTaken);

      sound.wrong(soundEnabled);
      sound.monsterAttack(soundEnabled);
      vibration.wrong(vibrationEnabled);

      setMonsterState('attack');
      setPlayerState('hurt');
      setActiveEffect({ type: 'monster_hit', position: 'player' });
      setScreenShake(true);

      const fnId = Date.now();
      setFloatingNumbers((prev) => [
        ...prev,
        { id: fnId, text: `-${result.playerDamageTaken} HP`, type: 'player_hurt', position: 'player' },
      ]);

      setPlayerHp((hp) => Math.max(0, hp - result.playerDamageTaken));

      setTimeout(() => {
        setScreenShake(false);
        setFloatingNumbers((prev) => prev.filter((f) => f.id !== fnId));
        if (playerHp - result.playerDamageTaken <= 0) {
          // Player dead
          return;
        }

        if (questionIndex + 1 >= totalQuestions && battleConfig.mode !== 'quick60') {
          handleEndBattle(false);
        } else {
          setQuestionIndex((i) => i + 1);
          loadNextQuestion();
        }
      }, 950);
    }
  }, [isAnsweringLocked, currentQuestion, timeRemaining, timeLimitPerQuestion, difficultyTier, streak, soundEnabled, vibrationEnabled, monsterHp, questionIndex, totalQuestions, battleConfig.mode, handleEndBattle, loadNextQuestion, playerHp]);

  // Desktop Keyboard Bindings (1, 2, 3, 4)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isAnsweringLocked || !currentQuestion) return;
      const keyIndexMap = { '1': 0, '2': 1, '3': 2, '4': 3 };
      if (keyIndexMap[e.key] !== undefined) {
        const option = currentQuestion.options[keyIndexMap[e.key]];
        if (option !== undefined) {
          handleSelectAnswer(option);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnsweringLocked, currentQuestion, handleSelectAnswer]);

  return (
    <div className={`battle-screen-container w-full max-w-lg mx-auto min-h-screen flex flex-col justify-between p-3 sm:p-4 animate-fadeIn ${screenShake ? 'animate-shake' : ''}`}>
      {/* Top Header: Battle Title & Exit / 60s clock */}
      <div className="flex items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExitBattle}
            className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-bold hover:text-white hover:bg-slate-700 transition-colors"
          >
            ← Exit
          </button>
          <span className="text-xs sm:text-sm font-bold text-white tracking-wide truncate max-w-[160px] sm:max-w-[220px]">
            {levelInfo.title}
          </span>
        </div>

        {battleConfig.mode === 'quick60' ? (
          <div className="px-3 py-1 bg-cyan-950 border border-cyan-500 rounded-full font-mono text-cyan-300 font-black text-sm animate-pulse">
            ⏱ {quick60TimeRemaining}s
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-400">
              SCORE: <span className="text-cyan-400">{score}</span>
            </span>
          </div>
        )}
      </div>

      {/* Battle Arena View (Characters, HP, Floating combat text) */}
      <div className="my-1">
        <BattleArena
          playerHp={playerHp}
          playerMaxHp={playerMaxHp}
          monsterHp={monsterHp}
          monsterMaxHp={monsterMaxHp}
          monster={monsterData}
          playerState={playerState}
          monsterState={monsterState}
          playerOutfit={profile.outfit}
          playerAura={profile.aura}
          activeEffect={activeEffect}
          floatingNumbers={floatingNumbers}
          streak={streak}
        />
      </div>

      {/* Center Section: Timer & Question Card */}
      <div className="flex items-center gap-3 my-2">
        <Timer
          timeRemaining={timeRemaining}
          maxTime={timeLimitPerQuestion}
          isPaused={isAnsweringLocked}
        />
        <div className="flex-1">
          <QuestionCard
            question={currentQuestion}
            questionNumber={questionIndex + 1}
            totalQuestions={totalQuestions}
            streak={streak}
          />
        </div>
      </div>

      {/* Bottom Section: 4 Answer Option Buttons */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1 pb-3">
        {currentQuestion?.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrect = isSelected && lastOutcome === 'correct';
          const isWrong = isSelected && (lastOutcome === 'wrong' || lastOutcome === 'timeout');
          const isTrueAnswer = option === currentQuestion.correctAnswer;

          return (
            <AnswerOption
              key={`${currentQuestion.id}_opt_${idx}`}
              option={option}
              index={idx}
              onSelect={handleSelectAnswer}
              disabled={isAnsweringLocked}
              isSelected={isSelected}
              isCorrect={isCorrect}
              isWrong={isWrong}
              showCorrectHighlight={showCorrectHighlight && isTrueAnswer}
            />
          );
        })}
      </div>
    </div>
  );
}
