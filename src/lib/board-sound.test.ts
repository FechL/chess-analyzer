import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

let sound: typeof import("./board-sound");
let storage: Map<string, string>;
let oscillators: { type: string; frequency: { setValueAtTime: ReturnType<typeof vi.fn>; exponentialRampToValueAtTime: ReturnType<typeof vi.fn> }; connect: ReturnType<typeof vi.fn>; start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn> }[];
let gains: { gain: { setValueAtTime: ReturnType<typeof vi.fn>; exponentialRampToValueAtTime: ReturnType<typeof vi.fn> }; connect: ReturnType<typeof vi.fn> }[];

describe("board sound preferences", () => {
  beforeEach(async () => {
    vi.resetModules();
    storage = new Map();
    oscillators = [];
    gains = [];
    vi.stubGlobal("window", new EventTarget());
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    });
    vi.stubGlobal("AudioContext", class {
      state = "running";
      currentTime = 0;
      destination = {};
      createOscillator() {
        const oscillator = { type: "sine", frequency: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() }, connect: vi.fn(node => node), start: vi.fn(), stop: vi.fn(), disconnect: vi.fn() };
        oscillators.push(oscillator);
        return oscillator;
      }
      createGain() {
        const node = { gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() }, connect: vi.fn(), disconnect: vi.fn() };
        gains.push(node);
        return node;
      }
    });
    sound = await import("./board-sound");
  });
  afterEach(() => vi.unstubAllGlobals());

  it("defaults to 50% and Classic, while respecting an existing mute setting", () => {
    expect(sound.boardVolume()).toBe(50);
    expect(sound.boardSoundTheme()).toBe("classic");
    storage.set("kuda-board-sound", "off");
    expect(sound.boardVolume()).toBe(0);
  });

  it("persists volume, clamps its range, and mutes every sound at zero", () => {
    sound.setBoardVolume(80);
    expect(sound.boardVolume()).toBe(80);
    expect(storage.get("kuda-board-volume")).toBe("80");
    sound.setBoardVolume(150);
    expect(sound.boardVolume()).toBe(100);
    sound.setBoardVolume(0);
    for (const kind of ["move", "capture", "check", "success", "error", "warning"] as const) sound.playBoardSound(kind);
    expect(oscillators).toHaveLength(0);
    sound.setBoardVolume(50);
    sound.playBoardSound("move");
    expect(oscillators).toHaveLength(2);
  });

  it("scales the actual playback gain with the selected volume", () => {
    sound.setBoardVolume(25);
    sound.playBoardSound("move");
    expect(gains[0].gain.exponentialRampToValueAtTime.mock.calls[0][0]).toBeCloseTo(0.125);
    sound.setBoardVolume(75);
    sound.playBoardSound("error");
    expect(gains[2].gain.exponentialRampToValueAtTime.mock.calls[0][0]).toBeCloseTo(0.375);
    sound.setBoardVolume(100);
    sound.playBoardSound("move");
    expect(gains[4].gain.exponentialRampToValueAtTime.mock.calls[0][0]).toBeCloseTo(0.5);
  });

  it.each([
    ["classic", "sine", 520],
    ["wood", "triangle", 340],
    ["glass", "sine", 1046],
    ["digital", "square", 660],
  ] as const)("uses a distinct %s sound profile", (theme, waveform, frequency) => {
    sound.setBoardSoundTheme(theme);
    expect(sound.boardSoundTheme()).toBe(theme);
    sound.playBoardSound("move");
    expect(oscillators[0].type).toBe(waveform);
    expect(oscillators[0].frequency.setValueAtTime.mock.calls[0][0]).toBeCloseTo(frequency);
    expect(storage.get("kuda-board-sound-theme")).toBe(theme);
  });

  it("recovers invalid saved preferences", () => {
    storage.set("kuda-board-volume", "invalid");
    storage.set("kuda-board-sound-theme", "invalid");
    expect(sound.boardVolume()).toBe(50);
    expect(sound.boardSoundTheme()).toBe("classic");
  });
  it.each(["move", "capture", "castle", "check", "success", "error", "warning", "end"] as const)("changes the actual %s playback for every selected theme", kind => {
    const signatures = sound.SOUND_THEMES.map(theme => {
      sound.setBoardSoundTheme(theme);
      const start = oscillators.length;
      sound.playBoardSound(kind);
      return JSON.stringify(oscillators.slice(start).map(oscillator => ({
        waveform: oscillator.type,
        frequency: oscillator.frequency.setValueAtTime.mock.calls,
        sweep: oscillator.frequency.exponentialRampToValueAtTime.mock.calls,
        start: oscillator.start.mock.calls,
        stop: oscillator.stop.mock.calls,
      })));
    });
    expect(new Set(signatures).size).toBe(sound.SOUND_THEMES.length);
  });
});
