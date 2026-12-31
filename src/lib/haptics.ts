/**
 * Centralized haptic feedback helper for Mobile Web.
 *
 * Uses the standard Web Vibration API (`navigator.vibrate`).
 * IMPORTANT: `expo-haptics` requires the Expo / React Native runtime and cannot
 * run in a Vite web app. On iPhone browsers (Safari / Chrome on iOS), the Web
 * Vibration API is not supported by Apple, so haptics intentionally no-op there
 * instead of faking feedback. Supported Android browsers (e.g. Chrome) will
 * trigger real subtle vibration.
 */

const STORAGE_KEY = 'aa_haptics_enabled';

function canUseVibration(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.vibrate === 'function'
  );
}

export function isHapticsSupported(): boolean {
  return canUseVibration();
}

export function isHapticsEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'false') return false;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return true;
}

export function setHapticsEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage access errors
  }
}

function vibrate(pattern: number | number[]): void {
  if (!isHapticsEnabled() || !canUseVibration()) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // Never break UI interactions if the browser blocks vibration
  }
}

/** Light pulse: picking a card, toggling chips, switching tabs/steps, modal buttons. */
export function hapticLight(): void {
  vibrate(10);
}

/** Confirmed success pattern: after an action (like copying a link or brief) succeeds. */
export function hapticSuccess(): void {
  vibrate([12, 40, 18]);
}

/** Warning / error pattern: when an action fails (e.g. clipboard write blocked). */
export function hapticWarning(): void {
  vibrate([22, 36, 22]);
}
