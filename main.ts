// Entry #502 — "BTC Tomorrow: Sharpest Price Call Wins"
// make.fun competition: u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// Writes one deterministic BTC call for tomorrow (9 December 2026) to
// /output/entry.txt. Node 22 stdlib only. No network, no randomness, no
// clock reads — the call is a frozen constant, so every run produces the
// exact same bytes.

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

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, CALL, "utf8");
chmodSync(OUT_FILE, 0o644);
