// Quiet haptics — tuned like iOS system ticks. Uses the standard Vibration
// API; engages wherever the browser/OS exposes it (Android everywhere,
// iPhone when the OS supports vibration for web apps). Never throws.

export type HapticPattern = 'selection' | 'light' | 'medium' | 'success' | 'warning';

const PATTERNS: Record<HapticPattern, number | number[]> = {
  selection: 7,
  light: 12,
  medium: 24,
  success: [12, 40, 12],
  warning: [20, 60, 20],
};

let enabled = true;

export function setHapticsEnabled(value: boolean) {
  enabled = value;
}

export function haptic(pattern: HapticPattern = 'light') {
  if (!enabled) return;
  try {
    const nav = navigator as Navigator & { vibrate?: (p: number | number[]) => boolean };
    if (typeof nav.vibrate === 'function') nav.vibrate(PATTERNS[pattern]);
  } catch {
    /* haptics must never break an interaction */
  }
}
