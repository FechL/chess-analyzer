import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearBroadcastCache,
  fetchTopBroadcasts,
  parseBroadcastPgn,
  parseTopBroadcasts,
  splitMultiGamePgn,
  streamRoundGames,
} from "./lichess-broadcasts";

const SAMPLE_MULTI_PGN = `[Event "Round 1: Carlsen, Magnus - Nakamura, Hikaru"]
[Site "https://lichess.org/broadcast/sample/round-1/r1/g1"]
[White "Carlsen, Magnus"]
[Black "Nakamura, Hikaru"]
[WhiteElo "2830"]
[WhiteTitle "GM"]
[BlackElo "2802"]
[BlackTitle "GM"]
[Result "*"]
[Round "1.1"]

1. e4 e5 2. Nf3 Nc6 *

[Event "Round 1: Caruana, Fabiano - Firouzja, Alireza"]
[Site "https://lichess.org/broadcast/sample/round-1/r1/g2"]
[White "Caruana, Fabiano"]
[Black "Firouzja, Alireza"]
[WhiteElo "2805"]
[WhiteTitle "GM"]
[BlackElo "2760"]
[BlackTitle "GM"]
[Result "1-0"]
[Round "1.2"]

1. d4 d5 2. c4 1-0`;

describe("Lichess Broadcasts API", () => {
  afterEach(() => {
    clearBroadcastCache();
    vi.unstubAllGlobals();
  });

  it("parses and sorts active broadcasts with ongoing tournaments first", () => {
    const items = parseTopBroadcasts({
      active: [
        {
          tour: { id: "t1", name: "Scheduled Open", slug: "scheduled-open", tier: 5 },
          round: { id: "r1", name: "Round 1", ongoing: false },
        },
        {
          tour: {
            id: "t2",
            name: "World Rapid",
            slug: "world-rapid",
            tier: 4,
            info: { location: "New York", tc: "15+10" },
          },
          round: { id: "r2", name: "Round 3", ongoing: true },
        },
      ],
    });
    expect(items).toHaveLength(2);
    expect(items[0].id).toBe("t2");
    expect(items[0].ongoing).toBe(true);
    expect(items[0].location).toBe("New York");
    expect(items[0].tc).toBe("15+10");
    expect(items[1].id).toBe("t1");
    expect(items[1].ongoing).toBe(false);
  });

  it("splits and parses multi-game broadcast PGN with titles, ratings, and live status", () => {
    expect(splitMultiGamePgn(SAMPLE_MULTI_PGN)).toHaveLength(2);
    const games = parseBroadcastPgn(SAMPLE_MULTI_PGN);
    expect(games).toHaveLength(2);
    expect(games[0].ongoing).toBe(true);
    expect(games[0].game.white).toBe("GM Carlsen, Magnus");
    expect(games[0].game.black).toBe("GM Nakamura, Hikaru");
    expect(games[0].game.whiteElo).toBe("2830");
    expect(games[0].game.source).toBe("Lichess Broadcast");
    expect(games[0].game.moves).toEqual(["e4", "e5", "Nf3", "Nc6"]);
    expect(games[1].ongoing).toBe(false);
    expect(games[1].result).toBe("1-0");
  });

  it("caches /api/broadcast/top responses unless force reload is requested", async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve(
        new Response(
          JSON.stringify({
            active: [
              {
                tour: { id: "t1", name: "Tata Steel", slug: "tata-steel" },
                round: { id: "r1", name: "Round 1", ongoing: true },
              },
            ],
          }),
        ),
      ),
    );
    vi.stubGlobal("fetch", fetchMock);
    const first = await fetchTopBroadcasts();
    const second = await fetchTopBroadcasts();
    expect(first).toHaveLength(1);
    expect(second).toEqual(first);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await fetchTopBroadcasts(undefined, true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("streams incremental PGN updates for a live round", async () => {
    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode(`${SAMPLE_MULTI_PGN}\n\n`));
        controller.close();
      },
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(stream)));
    const updates: ReturnType<typeof parseBroadcastPgn>[] = [];
    const abort = new AbortController();
    await streamRoundGames("r1", (games) => updates.push(games), abort.signal);
    expect(updates.length).toBeGreaterThanOrEqual(1);
    expect(updates[updates.length - 1]).toHaveLength(2);
    expect(updates[updates.length - 1][0].game.moves).toEqual([
      "e4",
      "e5",
      "Nf3",
      "Nc6",
    ]);
  });
});
