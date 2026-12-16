# Test results — Pump.fun 6H Paper Sprint (Dec 16), entry e3

Cutoff being fought: live dev leaderboard 2026-12-16T21:15Z, paid 10,
field 2,578, **paid-10 dev cutoff +84.64 SOL**. Incumbent e2: dev
grade-local +55.19 SOL, **gap -29.45 SOL**, predicted dev rank outside
paid 10. The cutoff had already moved from +33.05 when e2 was built to
+84.64, so e2's shape was not enough. Target for e3: dev >= +84.64 SOL
and a rolling-window median beating e2, because the final is a fresh 6h
window and the dev schedule does not transfer.

Method: the kit pilot local engine (`tools/sim.ts` in the kit
baselines) for the tournament, dev scored as the mean over failed-tx
keys (4 keys, 8 for finalists), plus thirteen rolling 6h windows cut
from the dev tape (54,000 slots each, 3h step, fresh 10 SOL, only
mints created inside the window), median / top quartile (10th of 13
sorted) / worst, guardrail pass (≥20 round trips, drawdown ≤50%) as a
constraint. The shipped point was then verified with the kit's own
`grade-local --driver process`. Note the dev tape spans ~44.8h
(403,023 slots), not 24h; the rolling windows use a true 6h.

## Why e2 loses the final even where it won dev

e2 is one lane: violent-momentum pullback entries (ret200 ≥ +120%,
price 8–15% under peak, dipMax 0.92) seeded at 25% of equity, 37 coins,
1,075 fills on dev. On rolling 6h windows that shape is fragile:

| Entry | Roll med | Roll q3 | Worst | Pass | Dev sim 4-key | Dev grade |
|---|---|---|---|---|---|---|
| e2 | -2.20 | -0.02 | -9.66 | 5/13 | +58.79 | +55.19 |
| **e3 shipped** | **+2.81** | **+4.16** | **-3.29** | **11/13** | **+85.04** | **+85.48** |

e2 breaches the 50% drawdown guardrail in 8 of 13 windows (DD up to
0.97): five 25%-of-equity seeds with no breadth lane bleed the bankroll
in any window whose runners do not repeat. Tuning that axis was
already exhausted in e2's own tournament.

## What shipped: four lanes + conviction sizing

The structural change imports the shape that won the Dec 15 sprint's
rolling-median comparison (e11), where breadth churn, probe-promote,
scalper, breakout-pyramid, and equity-compounding structures all lost
and conviction sizing by entry flow won. e3 runs, under the same
5-position cap: (1) the momentum lane above; (2) a seed/breadth lane
on merely-active coins with decayed flow, tiny first tranche, built
toward target only while adds stay ≤1.4x average cost with flow ≥ 2;
(3) a guardrail lane of 3%-of-equity quick round trips (bank 1.06x,
stop 0.85x, 90-slot time stop) carrying the 20-coin minimum, promoted
to the seed lane at a 1.5x mark; (4) a 1%-of-equity sniper lane gated
on equity ≥ 60 SOL, banked at 1.08x, promoted at 1.8x. Cost targets
are equity fractions latched on peak mark (early seed 36%, tiers
12/35/90/180% at 1.4x/2x/3x/4.5x), scaled by entry-flow conviction
clamped to [0.7, 1.3] fading out as equity grows 15 → 30 SOL, capped
at 0.6x real reserve. Banks 40% at 1.5x/2x/3x/5x/8x, skim 20% above
1.8x, stops 0.62–0.66x, trail 25% armed at 1.8x.

Two settings on top of that structure closed the dev gap on this
tape: seed floor 1.25 → 2.5 SOL (dev sim +80.66 → +84.74, rolling
median +0.01 → +2.79) and breadth/guardrail flow gate 3 → 1 SOL
decayed (dev sim +85.04, median +2.81, q3 +4.16).

## Tournament (rolling key 11; dev sim mean over 4 failed-tx keys)

| Structure / variant | Pass | Roll med | Roll q3 | Dev sim |
|---|---|---|---|---|
| e2 incumbent (one lane) | 5/13 | -2.20 | -0.02 | +58.79 |
| Four-lane transplant, as-is | 10/13 | +0.01 | +3.59 | +80.66 |
| … no conviction (K=0) | 13/13 | +1.08 | +3.07 | +79.27 |
| … conviction K=0.45, cap 1.5 | 10/13 | +0.01 | +4.20 | +70.56 |
| … early seed 45% | 10/13 | +3.27 | +5.17 | +52.99 |
| … early seed 28% | 13/13 | +1.14 | +3.32 | +72.91 |
| … sniper from 15 SOL equity (breadth churn) | 10/13 | +0.01 | +3.59 | +59.15 |
| … guardrail target 30 coins | 10/13 | -0.09 | +2.90 | +62.68 |
| … early breadth 10 coins | 9/13 | -1.14 | +2.40 | +83.70 |
| … tier targets raised (0.2/0.5/1.2/2.4) | 10/13 | +0.01 | +3.59 | +59.56 |
| … breakout adds to 1.65x cost | 10/13 | +0.01 | +3.21 | +72.46 |
| … dipMax 1.0 (buy the peak print) | 10/13 | +2.77 | +3.75 | +35.47 |
| … ret200 ≥ +80% / ≥ +160% | 11/13 | +3.59 / +1.56 | +3.73 / +2.79 | +53.94 / +20.57 |
| … time stop 200 slots | 13/13 | +2.13 | +4.26 | +39.64 |
| … seed floor 2.0 / 2.25 / 2.75 / 3.0 | 11/13 | +2.05/+2.86/+1.56/+1.56 | +4.39/+4.15/+4.68/+5.01 | +80.75/+78.38/+72.50/+72.45 |
| **Shipped: seed floor 2.5, lane flow gate 1** | **11/13** | **+2.81** | **+4.16** | **+85.04** |

Rejected on numbers, not taste: breadth for its own sake (sniper
churn, guardrail-30, early-breadth-10) trades dev or median away;
bigger tiers and breakout adds buy the top; looser momentum entry
(ret200 0.8, dipMax 1.0) collapses dev; a 200-slot time stop is the
best guardrail shape measured (13/13, med +2.13) but pays for it with
dev +39.64, nowhere near the cutoff. Seed floor 2.5 is a local peak
(neighbours +78.38 / +72.50 dev) — recorded as such; its rolling
median is in line with the neighbours (+2.79 vs +2.86 / +1.56), so
the final-window case does not rest on the spike, only the dev
number does.

## Head-to-head vs e2, multiple failed-tx keys

Rolling medians over keys 11/22/33/44: e3 **+2.81 / +2.64 / +2.25 /
+2.06** vs e2 -2.20 / -1.54 / -2.47 / -2.45 — ahead on every key by
4.5–5.0 SOL. Top quartile: e3 +4.16 / +4.28 / +3.92 / +3.80 vs e2
-0.02 / +0.45 / +0.08 / -0.54. Worst window: e3 -3.29…-3.16 vs e2
-9.66…-9.33. Guardrail pass: e3 11/11/10/10 of 13 vs e2 5/4/4/5.
Dev sim 8-key mean: e3 +77.41 (worst key +53.83, ex-top-3 +37.90,
DD 0.238, 2,458 fills, 99 mints) vs e2 +50.30 (worst +28.38,
ex-top-3 +20.11, DD 0.431, 1,067 fills, 37 mints).

e3 window PnLs (key 11): +13.6, +1.6, +0.0, -3.3, +3.6, +4.2, +2.8,
-0.1, +12.6, -3.1, -1.9, +13.7, +3.7; trips 21–27 per window; the two
guardrail failures are drawdown 0.59 / 0.52 in the two worst windows,
not coin count.

## Official grade-local (kit CLI, process driver)

```
net PnL   85.482581977 SOL  (return 8.548258197, 90% interval 36.914429430 .. 141.031072684 SOL)
top coins 3 coins made 46% of the gains; without them net PnL is 42.94 SOL
trading   2707 fills over 110 coins, 113 round trips, win rate 0.353982300, max drawdown 0.187055595, 576 rejected, 60 failed
fees      6.269711804 SOL curve + 0.290955000 SOL tx; at 2x fees net PnL 70.525263422 SOL
guardrails met (coins ok: 110 hold a round trip of at least 0.010000000 SOL, over 113 such round trips, drawdown ok)
action_log_sha256 34bf7e41d8fc19e743d3e0b9467fabc1fba168db58fc21a0e2cff75accb0c42a
L1 regrade reproduced byte for byte
```

Process driver, not docker: score stands, result_sha256 differs from
the server's for that reason alone.

## Distance to cutoff, honestly

Dev: **+85.48 SOL is +0.84 SOL over the +84.64 paid-10 cutoff** —
inside paid places on dev numbers, predicted dev rank roughly 9–10,
with no margin worth the name: this cutoff moved +51.59 SOL while e2
sat submitted, and it can move again before entries close
2026-12-18T06:50Z. The dev gap closed; it did not close comfortably.

What carries the entry is the final-window proxy. The final is a
fresh 6h window; on thirteen such windows from this tape e3's median
is +2.81 SOL, top quartile +4.16, worst -3.29, guardrails 11/13,
against e2's -2.20 / -0.02 / -9.66 / 5-13. Predicted final outcome:
paid places need a window in the top half of that distribution with
one runner the pyramid catches (windows at +12.6 / +13.6 / +13.7 show
the shape); a median window lands small positive, mid-field; the
guardrail risk is drawdown in a bad-ordering window (2 of 13), far
thinner than e2's 8 of 13. Concentration remains: 3 coins made 46%
of dev gains, ex-top-3 dev is +42.94 — broader than e2's 52% / +22.77,
still runner-dependent, as every paid shape on this template is.

## Revision: seed floor 2.5 -> 2.4 (plateau centre)

The shipped 2.5 floor was re-measured against its neighbours on the
same kit sim (dev mean over 4 failed-tx keys; thirteen rolling 6h
windows, key 11) after the first build:

| Seed floor | Pass | Roll med | Roll q3 | Worst | Dev sim |
|---|---|---|---|---|---|
| 2.10 | 11/13 | +2.20 | +5.25 | -3.29 | +85.08 |
| 2.20 | 11/13 | +2.88 | +5.04 | -3.29 | +85.08 |
| 2.25 | 11/13 | +2.88 | +4.94 | -3.29 | +78.68 |
| 2.30 | 11/13 | +2.88 | +4.98 | -3.29 | +85.02 |
| 2.35 | 11/13 | +2.88 | +5.02 | -3.29 | +85.05 |
| **2.40 shipped** | **11/13** | **+2.86** | **+4.85** | **-3.29** | **+85.06** |
| 2.45 | 11/13 | +2.84 | +4.85 | -3.29 | +85.05 |
| 2.48 | 11/13 | +2.82 | +4.16 | -3.29 | +85.04 |
| 2.50 (first build) | 11/13 | +2.81 | +4.16 | -3.29 | +85.04 |
| 2.55 | 11/13 | +1.56 | +3.79 | -3.29 | +78.40 |
| 2.60 | 11/13 | +1.56 | +4.40 | -3.29 | +78.41 |

2.5 sat at the upper edge of a 2.30–2.48 plateau, 0.05 from a cliff
at 2.55 where dev sim drops 6.6 SOL and the rolling median drops to
+1.56; there is a matching hole at 2.25. 2.4 is the plateau centre:
same dev, margin on both sides. Across rolling keys 11/22/33/44 the
median at 2.4 is +2.86/+2.69/+2.26/+2.45 against +2.81/+2.64/+2.25/
+2.06 at 2.5, q3 +4.85/+5.04/+3.76/+4.79 against +4.16/+4.28/+3.92/
+3.80, pass 11/11/10/10 both, and the 8-key dev mean is +77.44
(worst key +53.84, ex-top-3 +37.91, DD 0.238) against +77.41
(+53.83, +37.90, 0.238). The floor is pinned in `main.ts` so a later
edit to the strategy defaults cannot move it back onto the edge.

Official grade-local re-run at 2.4 (kit CLI, process driver):
net PnL **85.482581977 SOL**, identical to the 2.5 build down to the
action log (`action_log_sha256
34bf7e41d8fc19e743d3e0b9467fabc1fba168db58fc21a0e2cff75accb0c42a`):
the floor does not bind on the official dev tape, so the dev number
is unchanged, +0.84 SOL over the +84.64 paid-10 cutoff. 2,707 fills
over 110 coins, 113 round trips, max drawdown 0.187055595,
guardrails met, L1 regrade reproduced byte for byte. What the
revision buys is the final-window side: rolling median +2.81 ->
+2.86, q3 +4.16 -> +4.85, and distance from the 2.55 cliff. It does
not buy dev margin, and the cutoff can still move.
