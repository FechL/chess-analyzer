import { mkdir, copyFile, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
const source = path.dirname(require.resolve("stockfish/package.json"));
const pkg = JSON.parse(
  await readFile(path.join(source, "package.json"), "utf8"),
);
const major = pkg.version.split(".")[0];
const stem = `stockfish-${major}-lite-single`;
const target = new URL("../public/engine/", import.meta.url);
const includeFull = process.env.VITE_ENABLE_FULL_ENGINE === "true";
await mkdir(target, { recursive: true });
// The worker resolves the WASM from its own URL: stockfish.js -> stockfish.wasm.
await copyFile(
  path.join(source, "bin", `${stem}.js`),
  new URL("stockfish.js", target),
);
await copyFile(
  path.join(source, "bin", `${stem}.wasm`),
  new URL("stockfish.wasm", target),
);
await copyFile(
  path.join(source, "Copying.txt"),
  new URL("COPYING.txt", target),
);
await writeFile(
  new URL("version.json", target),
  JSON.stringify(
    {
      version: pkg.version,
      build: stem,
      source: "https://github.com/nmrugg/stockfish.js",
    },
    null,
    2,
  ),
);
console.log(
  `Stockfish ${pkg.version} lite single-threaded siap di public/engine.`,
);

// Optional full neural network build (~95 MB). Disabled by default so static hosts
// like Cloudflare Pages (25 MiB per-file limit) deploy cleanly.
// Set VITE_ENABLE_FULL_ENGINE=true to include it for self-hosted / VPS builds.
for (const extension of ["js", "wasm"]) {
  const destination = new URL(`stockfish-full.${extension}`, target);
  if (includeFull) {
    await copyFile(
      path.join(source, "bin", `stockfish-${major}-single.${extension}`),
      destination,
    );
  } else {
    await rm(destination, { force: true });
  }
}
