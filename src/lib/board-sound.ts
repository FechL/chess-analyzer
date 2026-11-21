import { persistUserStorageValue, readUserStorageValue } from "./user-state";
import { useSyncExternalStore } from "react";
import type { BoardTransition } from "./board-effects";

const key = "kuda-board-sound";
const event = "kuda-board-sound-change";
const volumeKey = "kuda-board-volume";
const themeKey = "kuda-board-sound-theme";
export const SOUND_THEMES = ["classic", "wood", "glass", "digital"] as const;
export type SoundTheme = typeof SOUND_THEMES[number];
type SoundKind = BoardTransition["sound"] | "success" | "error" | "warning";
type Tone = readonly [frequency: number, delay: number, duration: number];
// Every event has its own timbre/rhythm in each theme, including captures.
const patterns: Record<SoundTheme, Record<SoundKind, readonly Tone[]>> = {
  classic: {
    move: [[520, 0, 0.065], [310, 0.025, 0.045]],
    capture: [[180, 0, 0.09], [110, 0.025, 0.07]],
    castle: [[420, 0, 0.06], [560, 0.065, 0.06]],
    check: [[660, 0, 0.08], [880, 0.085, 0.1]],
    success: [[523, 0.05, 0.12], [659, 0.16, 0.12], [1046, 0.27, 0.22]],
    error: [[220, 0, 0.12], [147, 0.12, 0.18]],
    warning: [[880, 0, 0.12], [880, 0.2, 0.16]],
    end: [[523, 0, 0.1], [659, 0.1, 0.1], [784, 0.2, 0.16]],
  },
  wood: {
    move: [[340, 0, 0.045], [230, 0.018, 0.035]],
    capture: [[430, 0, 0.04], [260, 0.035, 0.065], [350, 0.065, 0.035]],
    castle: [[320, 0, 0.045], [460, 0.085, 0.05]],
    check: [[620, 0, 0.055], [470, 0.07, 0.07]],
    success: [[392, 0, 0.08], [494, 0.1, 0.09], [587, 0.2, 0.15]],
    error: [[340, 0, 0.07], [230, 0.085, 0.1]],
    warning: [[700, 0, 0.065], [700, 0.13, 0.065], [700, 0.26, 0.09]],
    end: [[440, 0, 0.08], [349, 0.11, 0.08], [262, 0.22, 0.14]],
  },
  glass: {
    move: [[1046, 0, 0.14], [1568, 0.02, 0.18]],
    capture: [[880, 0, 0.16], [1320, 0.035, 0.22], [1760, 0.07, 0.14]],
    castle: [[784, 0, 0.14], [1175, 0.09, 0.18]],
    check: [[1319, 0, 0.13], [1760, 0.1, 0.2]],
    success: [[784, 0, 0.16], [1046, 0.12, 0.18], [1568, 0.24, 0.25]],
    error: [[740, 0, 0.14], [554, 0.12, 0.2]],
    warning: [[1397, 0, 0.14], [1568, 0.2, 0.18]],
    end: [[1046, 0, 0.16], [1319, 0.12, 0.18], [1568, 0.24, 0.26]],
  },
  digital: {
    move: [[660, 0, 0.035], [990, 0.04, 0.035]],
    capture: [[800, 0, 0.035], [400, 0.04, 0.035], [200, 0.08, 0.06]],
    castle: [[440, 0, 0.04], [660, 0.055, 0.04], [880, 0.11, 0.05]],
    check: [[880, 0, 0.045], [1175, 0.07, 0.08]],
    success: [[659, 0, 0.07], [988, 0.09, 0.07], [1319, 0.18, 0.13]],
    error: [[440, 0, 0.065], [220, 0.08, 0.12]],
    warning: [[1200, 0, 0.05], [1200, 0.1, 0.05], [1200, 0.2, 0.08]],
    end: [[523, 0, 0.07], [784, 0.09, 0.07], [1046, 0.18, 0.16]],
  },
};
export function boardVolume() {
  const stored = readUserStorageValue(volumeKey);
  if (readUserStorageValue(key) === "off") return 0;
  if (stored === null) return 50;
  const value = Number(stored);
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 50;
}
export function boardSoundTheme(): SoundTheme {
  const value = readUserStorageValue(themeKey);
  return SOUND_THEMES.includes(value as SoundTheme) ? value as SoundTheme : "classic";
}
export function setBoardVolume(value: number) {
  const volume = Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : 50;
  persistUserStorageValue(volumeKey, String(volume));
  setBoardSound(volume > 0);
}
export function setBoardSoundTheme(theme: SoundTheme) {
  persistUserStorageValue(themeKey, SOUND_THEMES.includes(theme) ? theme : "classic");
  window.dispatchEvent(new Event(event));
}
let context: AudioContext | undefined;
export function unlockBoardSound() {
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume().catch(() => {});
  } catch {
    /* Audio is optional on unsupported browsers. */
  }
}
function enabled() {
  try {
    return boardVolume() > 0;
  } catch {
    return true;
  }
}
export function setBoardSound(value: boolean) {
  try {
    persistUserStorageValue(key, value ? "on" : "off");
  } catch {
    /* Keep UI usable when storage is unavailable. */
  }
  window.dispatchEvent(new Event(event));
  if (value) unlockBoardSound();
}
function subscribe(listener: () => void) {
  window.addEventListener(event, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(event, listener);
    window.removeEventListener("storage", listener);
  };
}
export function useBoardSound() {
  return useSyncExternalStore(subscribe, enabled, () => true);
}
export function useBoardVolume() {
  return useSyncExternalStore(subscribe, boardVolume, () => 50);
}
export function useBoardSoundTheme() {
  return useSyncExternalStore(subscribe, boardSoundTheme, () => "classic" as SoundTheme);
}

export function playBoardSound(
  kind: SoundKind,
) {
  if (!enabled()) return;
  unlockBoardSound();
  const audio = context;
  if (!audio) return;
  const play = () => {
    if (!enabled() || audio.state !== "running") return;
    const theme = boardSoundTheme();
    const gainScale = { classic: 1, wood: 1, glass: 0.85, digital: 0.45 }[theme];
    for (const [frequency, delay, duration] of patterns[theme][kind]) {
      const start = audio.currentTime + delay;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type =
        theme === "digital" ? "square" : theme === "wood" || (theme === "classic" && (kind === "capture" || kind === "error")) ? "triangle" : "sine";
      oscillator.frequency.setValueAtTime(frequency, start);
      oscillator.frequency.exponentialRampToValueAtTime(
        frequency * (theme === "glass" || kind === "success" ? 1 : theme === "wood" ? 0.55 : 0.65),
        start + duration,
      );
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, 0.5 * boardVolume() / 100 * gainScale), start + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
      oscillator.start(start);
      oscillator.stop(start + duration + 0.01);
    }
  };
  if (audio.state === "running") play();
  else
    void audio
      .resume()
      .then(play)
      .catch(() => {});
}
