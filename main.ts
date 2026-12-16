// Pump.fun 6H Paper Sprint (Dec 16), entry e3.
//
// Wiring only. All trading decisions live in strategy.ts; this
// file hands the strategy to the kit SDK shim in
// vendor/makefun-bot.ts and does nothing else.
//
// e3 is a structural rebuild of e2, not a parameter nudge. e2
// ran one lane (violent-momentum pullback, 25%-of-equity seeds,
// 37 coins on dev) and graded +55.19 SOL against a paid-10 dev
// cutoff that has since risen to +84.64 SOL; on rolling 6h
// windows its median was -2.20 SOL with the drawdown guardrail
// breached in most windows. e3 runs four lanes (momentum,
// seed/breadth, guardrail round trips, equity-gated sniper)
// with entry-flow conviction sizing and reserve-capped,
// mark-latched compounding targets, the shape that won the
// rolling-median comparison on the Dec 15 sprint, at a
// 2.4 SOL seed floor (plateau centre; see the pin below).
// Dev grade-local: +85.482581977 SOL at both floors, same
// action log (the floor does not bind on the official dev
// tape), max drawdown 0.187, 2,707 fills over 110 coins,
// guardrails met, +0.84 SOL over the +84.64 cutoff. Rolling
// 6h median +2.86 SOL at 2.4 against +2.81 at 2.5. The final
// is a fresh 6h window; TEST_RESULTS.md has the full numbers.
//
// Harness terms: 10 SOL paper capital, at most 5 open
// positions, buys capped at 1% of a coin's real reserve per
// batch, 2-slot fill latency, guardrails of 20 round-tripped
// coins and max drawdown at most 50%. No clock, environment,
// randomness, or network reads anywhere in the entry.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS, type Params } from './strategy.ts';

// Seed floor pinned at 2.4 SOL, the centre of the measured
// plateau, instead of the 2.5 the first build shipped. On the
// kit sim (dev mean over 4 failed-tx keys, thirteen rolling 6h
// windows, key 11): 2.30–2.48 all grade dev +85.02..+85.06
// with rolling median +2.82..+2.88, while 2.55 falls off a
// cliff to dev +78.40 / median +1.56 and 2.25 to dev +78.68.
// 2.5 sat at the plateau's upper edge, 0.05 from that cliff;
// 2.4 keeps the same dev number with margin on both sides and
// lifts the rolling median +2.81 -> +2.86 (q3 +4.16 -> +4.85,
// pass 11/13 both). Across rolling keys 11/22/33/44 the median
// is 2.86/2.69/2.26/2.45 against 2.81/2.64/2.25/2.06 at 2.5,
// and the 8-key dev mean is +77.44 against +77.41. The pin
// lives here, in the entrypoint, so a later edit to the
// strategy defaults cannot silently move the shipped floor
// back onto the edge.
const PARAMS: Params = { ...DEFAULT_PARAMS, seedFloor: 2.4 };

await runBot({ onBatch: createStrategy(PARAMS) });
