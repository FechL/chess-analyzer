import {
  exportUserStateValues,
  isUserStateKey,
  replaceUserStateValues,
} from "./user-state";
import type { StoredValues } from "./user-state";

export type UserDataBackup = {
  app: "kuda-chess-studio";
  version: 1;
  exportedAt: string;
  data: StoredValues;
};

export function backupFileName(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `kuda-chess-backup-${year}-${month}-${day}.json`;
}

export function createUserDataBackup(now = new Date()): UserDataBackup {
  return {
    app: "kuda-chess-studio",
    version: 1,
    exportedAt: now.toISOString(),
    data: exportUserStateValues(),
  };
}

export function serializeUserDataBackup(now = new Date()): string {
  return JSON.stringify(createUserDataBackup(now), null, 2);
}

export function parseUserDataBackup(text: string): StoredValues {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("File cadangan tidak valid.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("File cadangan tidak valid.");
  }
  const record = parsed as Record<string, unknown>;
  if (
    record.app !== "kuda-chess-studio" ||
    record.version !== 1 ||
    !record.data ||
    typeof record.data !== "object" ||
    Array.isArray(record.data)
  ) {
    throw new Error("File cadangan tidak valid.");
  }
  const data: StoredValues = {};
  for (const [key, value] of Object.entries(
    record.data as Record<string, unknown>,
  )) {
    if (isUserStateKey(key) && typeof value === "string") {
      data[key] = value;
    }
  }
  if (!Object.keys(data).length) {
    throw new Error("File cadangan tidak valid.");
  }
  return data;
}

export function importUserDataBackup(text: string): number {
  const data = parseUserDataBackup(text);
  return replaceUserStateValues(data, { preserveKeys: ["kuda-route"] });
}
