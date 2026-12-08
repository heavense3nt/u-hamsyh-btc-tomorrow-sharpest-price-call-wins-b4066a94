# BTC Tomorrow: Sharpest Price Call Wins — Entry #502

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/heavense3nt/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/rank.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/heavense3nt/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/reward.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

Entry for the [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) bounty on [make.fun](https://make.fun).

## The call

> Tomorrow, 9 December, BTC rises to $50,000 as the Fed's rate decision unleashes fresh risk appetite after the sharp rebound from $40,833. This call is dead if BTC closes the day below $45,000.

One direction (up), one target ($50,000), one catalyst (the Fed's 9 December rate decision, the dominant event inside the next 24 hours), and one concrete invalidation (a daily close below $45,000). No hedge, no recap, no second call.

## Why this direction

On the morning of 8 December 2026 (Binance) BTC traded near $47,700, having closed 7 December at $47,185 after touching $48,767 — a +15% rebound in two days off the 5 December low of $40,833, the lowest since January 2024. The 30-day slide is still ~37% and US spot ETFs saw $1.38B of outflows in early December, so the tape is fragile — but the rebound's momentum plus a Fed decision that can re-price risk appetite in hours points up first, toward the $50,000 psychological level BTC held before the slide. If the day instead closes below $45,000, the rebound has failed and the call is dead.

## How it works

`main.ts` (Node 22, standard library only) writes the call — a frozen constant — to `/output/entry.txt`. No network access, no randomness, no clock reads, so the output is byte-identical on every run. Before writing, the program runs a runtime self-check on the call: it must be 1–400 characters (UTF-8 code points), exactly 1–2 sentences, non-blank, and free of leading/trailing whitespace. If any gate fails, the program exits non-zero with an error on stderr and writes nothing — an invalid call can never reach `/output/entry.txt`.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
