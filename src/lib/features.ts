/**
 * Feature flags for static non-commercial vs. full-stack (account + PostgreSQL) deployments.
 *
 * Static mode (default, e.g. Cloudflare Pages):
 * - VITE_ENABLE_AUTH is unset/false -> hides login/profile UI, stores data in localStorage only.
 * - VITE_ENABLE_FULL_ENGINE is unset/false -> uses Stockfish Lite (~1.8 MB) to stay well under Cloudflare Pages' 25 MiB per-file limit.
 *
 * Full-stack / VPS mode (future commercial):
 * - Set VITE_ENABLE_AUTH=true to re-enable AuthGate, Profile, and PostgreSQL sync.
 * - Set VITE_ENABLE_FULL_ENGINE=true to include the 95 MB Stockfish Full NNUE build.
 */
export const AUTH_ENABLED = import.meta.env.VITE_ENABLE_AUTH === "true";
export const FULL_ENGINE_ENABLED = import.meta.env.VITE_ENABLE_FULL_ENGINE === "true";
