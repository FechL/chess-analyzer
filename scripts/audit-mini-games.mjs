// Offline tests use the saved results; this explicit audit command contacts
// Lichess only for new/changed FENs. Pass --refresh to recheck all positions.
import { build } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";
import { Chess } from "chess.js";

const { outputFiles } = await build({
  entryPoints: ["src/lib/bot-mini-games.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  write: false,
});
const { BOT_MINI_GAMES } = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString("base64")}`
);
const path = "docs/mini-game-tablebase-audit.json";
const source = "https://tablebase.lichess.ovh/standard";
let cached = [];
try {
  cached = JSON.parse(await readFile(path, "utf8")).positions;
} catch {}
const byFen = new Map(cached.map((row) => [row.fen, row]));
const results = [];
let fetched = 0;
for (const game of BOT_MINI_GAMES) {
  for (const [index, fen] of game.positions.entries()) {
    if (new Chess(fen).board().flat().filter(Boolean).length > 7) continue;
    let result = process.argv.includes("--refresh")
      ? undefined
      : byFen.get(fen);
    if (!result) {
      for (let attempt = 0; attempt < 3; attempt++) {
        const response = await fetch(
          `${source}?fen=${encodeURIComponent(fen)}`,
          {
            signal: AbortSignal.timeout(30000),
          },
        );
        if (response.status === 429 && attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, 10000));
          continue;
        }
        if (!response.ok)
          throw new Error(`${game.id} ${index + 1}: HTTP ${response.status}`);
        result = await response.json();
        fetched++;
        break;
      }
    }
    const expected =
      game.target === "draw" ? "draw" : game.target === "win" ? "win" : null;
    results.push({
      id: game.id,
      position: index + 1,
      fen,
      category: result.category,
      expected,
      dtz: result.dtz,
    });
  }
}
await writeFile(
  path,
  JSON.stringify(
    { date: new Date().toISOString().slice(0, 10), source, positions: results },
    null,
    2,
  ) + "\n",
);
const mismatches = results.filter(
  (row) => row.expected && row.category !== row.expected,
);
for (const row of mismatches)
  console.error(
    `${row.id} ${row.position}: ${row.category}, expected ${row.expected}`,
  );
console.log(
  `${results.length} verified positions; ${fetched} fetched; ${mismatches.length} mismatches.`,
);
if (mismatches.length) process.exitCode = 1;
