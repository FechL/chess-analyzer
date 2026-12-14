import { parseGame } from "./chess";
import type { GameData } from "./chess";

export type BroadcastRound = {
  id: string;
  name: string;
  slug: string;
  ongoing?: boolean;
  finished?: boolean;
  startsAt?: number;
  finishedAt?: number;
  url: string;
};

export type BroadcastTournament = {
  id: string;
  name: string;
  slug: string;
  url: string;
  tier?: number;
  location?: string;
  tc?: string;
  format?: string;
  group?: string;
  ongoing: boolean;
  round: BroadcastRound;
};

export type BroadcastGame = {
  id: string;
  boardNumber: number;
  roundLabel?: string;
  white: string;
  black: string;
  whiteElo?: string;
  blackElo?: string;
  whiteTitle?: string;
  blackTitle?: string;
  result: string;
  ongoing: boolean;
  pgn: string;
  game: GameData;
};

export type LiveBroadcastSession = {
  roundId: string;
  gameId: string;
  tournamentName: string;
  roundName: string;
};

type RawBroadcastEntry = {
  tour?: {
    id?: string;
    name?: string;
    slug?: string;
    url?: string;
    tier?: number;
    info?: {
      location?: string;
      tc?: string;
      format?: string;
    };
  };
  round?: {
    id?: string;
    name?: string;
    slug?: string;
    ongoing?: boolean;
    finished?: boolean;
    startsAt?: number;
    finishedAt?: number;
    url?: string;
  };
  roundToLink?: {
    id?: string;
    name?: string;
    slug?: string;
    ongoing?: boolean;
    finished?: boolean;
    startsAt?: number;
    finishedAt?: number;
    url?: string;
  };
  group?: string;
};

const TOP_CACHE_TTL_MS = 60_000;
let topCache: { fetchedAt: number; items: BroadcastTournament[] } | undefined;

export function clearBroadcastCache() {
  topCache = undefined;
}

export function parseTopBroadcasts(payload: unknown): BroadcastTournament[] {
  const data = payload as { active?: RawBroadcastEntry[] };
  if (!Array.isArray(data?.active)) return [];
  const items: BroadcastTournament[] = [];
  for (const entry of data.active) {
    const tour = entry?.tour;
    const round = entry?.roundToLink || entry?.round;
    if (!tour?.id || !tour.name || !round?.id || !round.name) continue;
    const ongoing = Boolean(entry.round?.ongoing || round.ongoing);
    items.push({
      id: tour.id,
      name: tour.name,
      slug: tour.slug || tour.id,
      url: tour.url || `https://lichess.org/broadcast/${tour.slug || tour.id}/${tour.id}`,
      tier: tour.tier,
      location: tour.info?.location,
      tc: tour.info?.tc,
      format: tour.info?.format,
      group: entry.group,
      ongoing,
      round: {
        id: round.id,
        name: round.name,
        slug: round.slug || round.id,
        ongoing,
        finished: round.finished,
        startsAt: round.startsAt,
        finishedAt: round.finishedAt,
        url: round.url || tour.url || "",
      },
    });
  }
  return items.sort(
    (a, b) =>
      Number(b.ongoing) - Number(a.ongoing) ||
      (b.tier ?? 0) - (a.tier ?? 0),
  );
}

export async function fetchTopBroadcasts(
  signal?: AbortSignal,
  force = false,
): Promise<BroadcastTournament[]> {
  if (
    !force &&
    topCache &&
    Date.now() - topCache.fetchedAt < TOP_CACHE_TTL_MS
  ) {
    return topCache.items;
  }
  const timeout = AbortSignal.timeout(20_000);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const response = await fetch("https://lichess.org/api/broadcast/top", {
    signal: combined,
    credentials: "omit",
    headers: { Accept: "application/json" },
  });
  if (response.status === 429) {
    throw new Error(
      "Batas permintaan Lichess tercapai. Tunggu sebentar sebelum mencoba lagi.",
    );
  }
  if (!response.ok) {
    throw new Error("Gagal memuat daftar turnamen live dari Lichess.");
  }
  const items = parseTopBroadcasts(await response.json());
  topCache = { fetchedAt: Date.now(), items };
  return items;
}

export async function fetchBroadcastRounds(
  tourId: string,
  signal?: AbortSignal,
): Promise<BroadcastRound[]> {
  const timeout = AbortSignal.timeout(20_000);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const response = await fetch(
    `https://lichess.org/api/broadcast/${encodeURIComponent(tourId)}`,
    {
      signal: combined,
      credentials: "omit",
      headers: { Accept: "application/json" },
    },
  );
  if (!response.ok) {
    throw new Error("Gagal memuat ronde turnamen dari Lichess.");
  }
  const data = (await response.json()) as {
    rounds?: Array<{
      id?: string;
      name?: string;
      slug?: string;
      ongoing?: boolean;
      finished?: boolean;
      startsAt?: number;
      finishedAt?: number;
      url?: string;
    }>;
  };
  if (!Array.isArray(data?.rounds)) return [];
  return data.rounds
    .filter((r): r is Required<Pick<BroadcastRound, "id" | "name">> & typeof r =>
      Boolean(r?.id && r?.name),
    )
    .map((r) => ({
      id: r.id,
      name: r.name,
      slug: r.slug || r.id,
      ongoing: r.ongoing,
      finished: r.finished,
      startsAt: r.startsAt,
      finishedAt: r.finishedAt,
      url: r.url || "",
    }));
}

function pgnTag(pgn: string, name: string): string | undefined {
  const match = pgn.match(new RegExp(`^\\[${name}\\s+"([^"]*)"\\]`, "m"));
  const value = match?.[1]?.trim();
  return value && value !== "?" ? value : undefined;
}

export function splitMultiGamePgn(pgnText: string): string[] {
  const normalized = pgnText.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];
  return normalized
    .split(/\n(?=\[Event\s+")/g)
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.startsWith("["));
}

export function parseBroadcastPgn(pgnText: string): BroadcastGame[] {
  const chunks = splitMultiGamePgn(pgnText);
  const games: BroadcastGame[] = [];
  chunks.forEach((raw, index) => {
    const white = pgnTag(raw, "White") || "White";
    const black = pgnTag(raw, "Black") || "Black";
    const whiteElo = pgnTag(raw, "WhiteElo");
    const blackElo = pgnTag(raw, "BlackElo");
    const whiteTitle = pgnTag(raw, "WhiteTitle");
    const blackTitle = pgnTag(raw, "BlackTitle");
    const result = pgnTag(raw, "Result") || "*";
    const roundLabel = pgnTag(raw, "Round");
    const gameUrl = pgnTag(raw, "GameURL") || pgnTag(raw, "Site");
    const id = gameUrl || `${roundLabel || index + 1}:${white}:${black}`;
    let parsed: GameData;
    try {
      parsed = parseGame(raw);
    } catch {
      return;
    }
    const game: GameData = {
      ...parsed,
      white: whiteTitle ? `${whiteTitle} ${white}` : white,
      black: blackTitle ? `${blackTitle} ${black}` : black,
      whiteElo: whiteElo || parsed.whiteElo,
      blackElo: blackElo || parsed.blackElo,
      result,
      source: "Lichess Broadcast",
    };
    games.push({
      id,
      boardNumber: index + 1,
      roundLabel,
      white,
      black,
      whiteElo,
      blackElo,
      whiteTitle,
      blackTitle,
      result,
      ongoing: result === "*",
      pgn: raw,
      game,
    });
  });
  return games;
}

export async function fetchRoundGames(
  roundId: string,
  signal?: AbortSignal,
): Promise<BroadcastGame[]> {
  const timeout = AbortSignal.timeout(25_000);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const response = await fetch(
    `https://lichess.org/api/broadcast/round/${encodeURIComponent(roundId)}.pgn`,
    {
      signal: combined,
      credentials: "omit",
      headers: { Accept: "application/x-chess-pgn, text/plain" },
    },
  );
  if (response.status === 429) {
    throw new Error(
      "Batas permintaan Lichess tercapai. Tunggu sebentar sebelum mencoba lagi.",
    );
  }
  if (!response.ok) {
    throw new Error("Gagal memuat permainan ronde ini dari Lichess.");
  }
  return parseBroadcastPgn(await response.text());
}

/**
 * Streams real-time PGN updates for an ongoing Lichess broadcast round.
 * Emits the latest merged list of BroadcastGame objects as updates arrive.
 */
export async function streamRoundGames(
  roundId: string,
  onUpdate: (games: BroadcastGame[]) => void,
  signal: AbortSignal,
): Promise<void> {
  const response = await fetch(
    `https://lichess.org/api/stream/broadcast/round/${encodeURIComponent(roundId)}.pgn`,
    {
      signal,
      credentials: "omit",
      headers: { Accept: "application/x-chess-pgn, text/plain" },
    },
  );
  if (!response.ok || !response.body) return;
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  const byId = new Map<string, BroadcastGame>();

  const flushCompleteChunks = (final = false) => {
    const normalized = buffer.replace(/\r\n/g, "\n");
    const parts = normalized.split(/\n(?=\[Event\s+")/g);
    const complete = final ? parts : parts.slice(0, -1);
    buffer = final ? "" : parts[parts.length - 1] ?? "";
    let changed = false;
    for (const part of complete) {
      const trimmed = part.trim();
      if (!trimmed.startsWith("[")) continue;
      const parsed = parseBroadcastPgn(trimmed);
      for (const item of parsed) {
        const existing = byId.get(item.id);
        byId.set(item.id, {
          ...item,
          boardNumber: existing?.boardNumber ?? byId.size + 1,
        });
        changed = true;
      }
    }
    if (changed) onUpdate([...byId.values()]);
  };

  try {
    while (!signal.aborted) {
      const { value, done } = await reader.read();
      if (done) {
        flushCompleteChunks(true);
        break;
      }
      if (value) {
        buffer += decoder.decode(value, { stream: true });
        if (buffer.includes("\n\n")) {
          // A blank line after moves indicates a complete PGN game in the stream.
          const lastDouble = buffer.lastIndexOf("\n\n");
          const ready = buffer.slice(0, lastDouble);
          const rest = buffer.slice(lastDouble + 2);
          if (ready.trim().startsWith("[")) {
            const parsed = parseBroadcastPgn(ready);
            if (parsed.length) {
              for (const item of parsed) {
                const existing = byId.get(item.id);
                byId.set(item.id, {
                  ...item,
                  boardNumber: existing?.boardNumber ?? byId.size + 1,
                });
              }
              buffer = rest;
              onUpdate([...byId.values()]);
              continue;
            }
          }
          flushCompleteChunks(false);
        }
      }
    }
  } catch (error) {
    if (!signal.aborted) throw error;
  } finally {
    reader.releaseLock();
  }
}
