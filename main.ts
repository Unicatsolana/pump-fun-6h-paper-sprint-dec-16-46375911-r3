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
// 2.5 SOL seed floor. Dev grade-local: +85.48 SOL, max
// drawdown 0.187, 2,707 fills over 110 coins, guardrails met,
// +0.84 SOL over the +84.64 cutoff. The final is a fresh 6h
// window; TEST_RESULTS.md has the rolling-window numbers.
//
// Harness terms: 10 SOL paper capital, at most 5 open
// positions, buys capped at 1% of a coin's real reserve per
// batch, 2-slot fill latency, guardrails of 20 round-tripped
// coins and max drawdown at most 50%. No clock, environment,
// randomness, or network reads anywhere in the entry.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot({ onBatch: createStrategy(DEFAULT_PARAMS) });
