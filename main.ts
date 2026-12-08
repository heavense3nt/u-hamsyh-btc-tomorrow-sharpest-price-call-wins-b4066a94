// Entry #502 — "BTC Tomorrow: Sharpest Price Call Wins"
// make.fun competition: u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// Writes one deterministic BTC call for tomorrow (9 December 2026) to
// /output/entry.txt. Node 22 stdlib only. No network, no randomness, no
// clock reads — the call is a frozen constant, so every run produces the
// exact same bytes. Before writing, a runtime self-check validates the
// call (1–400 characters, 1–2 sentences, non-blank, no surrounding
// whitespace) and aborts with a non-zero exit instead of writing output
// that fails the competition's gates.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, set at build time from live market data on 8 Dec 2026 ~07:25 WIB
// (Binance): BTC ~$47,700; closed 7 Dec at $47,185 after a $48,767 high;
// rebounded +15% in two days off the 5 Dec low of $40,833; down ~37% in
// 30 days; US spot ETF outflows of $1.38B across the first four sessions
// of December.
//
// Thesis: the Fed's 9 December rate decision is the dominant catalyst
// inside the next 24 hours. A cut — or a dovish hold — re-prices risk
// appetite and extends the rebound toward the $50,000 psychological
// level, which BTC last held before the slide. One direction, one
// target, one checkable invalidation. No hedge, no second call.
const CALL =
  "Tomorrow, 9 December, BTC rises to $50,000 as the Fed's rate decision " +
  "unleashes fresh risk appetite after the sharp rebound from $40,833. " +
  "This call is dead if BTC closes the day below $45,000.";

// Runtime self-check: refuse to write an invalid call instead of blindly
// writing a constant. The competition requires exactly one text of
// 1–400 characters, 1–2 sentences, and non-blank content; any failure is
// a hard error (exit code 1, message on stderr) so no bad output is
// ever produced.
function countSentences(text: string): number {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  return sentences.length;
}

function validateCall(text: string): void {
  const length = [...text].length; // UTF-8 code points, not bytes
  if (text.trim().length === 0) {
    throw new Error("call must not be blank or whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("call must not start or end with whitespace");
  }
  if (length < 1 || length > 400) {
    throw new Error(`call length ${length} is outside the 1–400 character range`);
  }
  const sentences = countSentences(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error(`call has ${sentences} sentences, expected 1–2`);
  }
}

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

try {
  validateCall(CALL);
} catch (err) {
  console.error(`error: invalid call — ${(err as Error).message}`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, CALL, "utf8");
chmodSync(OUT_FILE, 0o644);
