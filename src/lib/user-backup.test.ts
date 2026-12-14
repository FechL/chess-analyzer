import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  backupFileName,
  importUserDataBackup,
  parseUserDataBackup,
  serializeUserDataBackup,
} from "./user-backup";
import { stopUserState } from "./user-state";

function createMemoryStorage(initial: Record<string, string> = {}) {
  const store = Object.assign(
    Object.create({
      getItem(this: Record<string, string>, key: string) {
        return Object.prototype.hasOwnProperty.call(this, key) ? this[key] : null;
      },
      setItem(this: Record<string, string>, key: string, item: string) {
        this[key] = item;
      },
      removeItem(this: Record<string, string>, key: string) {
        delete this[key];
      },
      clear(this: Record<string, string>) {
        for (const key of Object.keys(this)) delete this[key];
      },
    }),
    initial,
  );
  return store as Storage;
}

describe("user-backup", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", createMemoryStorage());
    stopUserState();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("exports and imports all kuda user state keys while skipping auth/internal keys", () => {
    localStorage.setItem("kuda-home-accounts", JSON.stringify([{ source: "chesscom", username: "hikaru" }]));
    localStorage.setItem("kuda-library", JSON.stringify([{ id: "g1" }]));
    localStorage.setItem("kuda-puzzle-best", "14");
    localStorage.setItem("kuda-settings", JSON.stringify({ boardTheme: "slate" }));
    localStorage.setItem("kuda-openings", JSON.stringify(["italian-game"]));
    localStorage.setItem("kuda-opening-progress-italian-game", JSON.stringify({ line1: { practiced: true } }));
    localStorage.setItem("kuda-lessons", JSON.stringify(["forks"]));
    localStorage.setItem("kuda-auth-user", "secret-user");
    localStorage.setItem("other-app-key", "keep-ignored");

    const json = serializeUserDataBackup(new Date("2026-12-14T10:00:00.000Z"));
    const parsed = parseUserDataBackup(json);

    expect(parsed["kuda-home-accounts"]).toContain("hikaru");
    expect(parsed["kuda-library"]).toContain("g1");
    expect(parsed["kuda-puzzle-best"]).toBe("14");
    expect(parsed["kuda-settings"]).toContain("slate");
    expect(parsed["kuda-openings"]).toContain("italian-game");
    expect(parsed["kuda-opening-progress-italian-game"]).toContain("practiced");
    expect(parsed["kuda-lessons"]).toContain("forks");
    expect(parsed["kuda-auth-user"]).toBeUndefined();
    expect(parsed["other-app-key"]).toBeUndefined();

    localStorage.clear();
    localStorage.setItem("kuda-route", "settings");
    localStorage.setItem("kuda-puzzle-best", "2");
    localStorage.setItem("kuda-notes", JSON.stringify({ stale: "remove-me" }));

    const count = importUserDataBackup(json);
    expect(count).toBe(7);
    expect(localStorage.getItem("kuda-puzzle-best")).toBe("14");
    expect(localStorage.getItem("kuda-notes")).toBeNull();
    expect(localStorage.getItem("kuda-route")).toBe("settings");
  });

  it("rejects invalid or empty backup payloads", () => {
    expect(() => parseUserDataBackup("not-json")).toThrow();
    expect(() => parseUserDataBackup(JSON.stringify({ app: "other", version: 1, data: {} }))).toThrow();
    expect(() =>
      parseUserDataBackup(
        JSON.stringify({ app: "kuda-chess-studio", version: 1, data: { "kuda-auth-user": "nope" } }),
      ),
    ).toThrow();
  });

  it("formats dated backup filenames", () => {
    expect(backupFileName(new Date(2026, 11, 14))).toBe("kuda-chess-backup-2026-12-14.json");
  });
});
