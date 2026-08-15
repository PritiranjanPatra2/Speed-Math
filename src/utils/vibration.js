// Mobile Vibration API helper with fallbacks
export const vibration = {
  // Short tap for correct answer
  correct(enabled = true) {
    if (!enabled || typeof navigator === 'undefined' || !navigator.vibrate) return;
    try {
      navigator.vibrate(40);
    } catch (e) {}
  },

  // Double pulse for wrong answer
  wrong(enabled = true) {
    if (!enabled || typeof navigator === 'undefined' || !navigator.vibrate) return;
    try {
      navigator.vibrate([80, 50, 80]);
    } catch (e) {}
  },

  // Strong vibration for critical attack
  critical(enabled = true) {
    if (!enabled || typeof navigator === 'undefined' || !navigator.vibrate) return;
    try {
      navigator.vibrate([60, 40, 120]);
    } catch (e) {}
  },

  // Heavy vibration when taking damage from monster
  monsterAttack(enabled = true) {
    if (!enabled || typeof navigator === 'undefined' || !navigator.vibrate) return;
    try {
      navigator.vibrate(150);
    } catch (e) {}
  },

  // Celebration vibration for victory
  victory(enabled = true) {
    if (!enabled || typeof navigator === 'undefined' || !navigator.vibrate) return;
    try {
      navigator.vibrate([100, 60, 100, 60, 200]);
    } catch (e) {}
  }
};
