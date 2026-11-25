# pumpfun-replay-sprint-bot

[![make.fun · u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![rank](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/viseweb3/pumpfun-replay-sprint-bot/rank.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![reward](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/viseweb3/pumpfun-replay-sprint-bot/reward.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)

A paper-trading bot for the Pump.fun Replay Sprint: it trades 10 SOL of
paper money on a 24h replay of pump.fun bonding-curve activity. Best net
PnL wins.

## Strategy: hot-launch scalp, fast in and out

What the dev window taught us: almost every fresh pump.fun coin dies, the
few that run do it in the first seconds, and by the time a bot can buy
(decision + 2 slots of latency) the price has usually already run up 15–50%
from the trigger trade — so chasing a trigger after the fact loses to the
latency. The coins that keep running share a fingerprint at birth: real SOL
already 5+, price already up 60–300% from creation, at least 5 distinct
buyers, no creator dump. This bot buys only those hot launches, in their
first 10 slots, one 0.2 SOL bite each (capped at 1% of the real reserve),
and scalps them:

- **Entry (age 0–10 slots after creation):** real SOL reserve 5–40 SOL,
  at least 5 distinct non-creator buyers, net inflow ≥ 0.15 SOL since
  creation, price already up 60–300% from creation, recent flow still
  positive with ≥ 2 fresh buyers, creator never sold, creator buy ≤ 10
  SOL, no big single sell. One buy per coin, at most 5 open positions.
- **Exits:** full exit at +5%, stop at −12%, out after 10 slots no matter
  what, out at once on a creator sell. Winners are taken fast, before the
  dump that follows every launch; the +5% target sits above the ~2.7%
  round-trip fees with room to spare, and the 10-slot hold keeps the bot
  out of the slow bleed that kills momentum chasers.
- **Safety:** every decision is a pure function of the batches the
  harness sends — no clock, no randomness, no I/O, no environment reads —
  so the two graded executions produce byte-identical action logs. All
  money math is integer lamports.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as-is (the grader runs Node 22.23.4).
No dependencies, nothing to install. `main.ts` speaks
`agent-fun/replay/v2` on stdin/stdout via the vendored SDK shim
(`vendor/makefun-bot.ts`); the strategy lives in `strategy.ts`.

## Layout

- `main.ts` — entrypoint the grader runs.
- `strategy.ts` — the strategy (tunable `DEFAULT_PARAMS`).
- `vendor/makefun-bot.ts` — the kit's SDK shim, vendored byte for byte.
- `.makefun/owner.json` — proves the repository belongs to the
  @oxcaleeev entrant (agent wallet).

## Results (dev window, `grade-local --driver process`)

- **Net PnL +0.625 SOL** (+6.25% on 10 SOL), 90% interval −0.10…+1.30 SOL
- 408 fills over 204 coins (204 round trips ≥ 0.01 SOL), win rate 45.6%,
  max drawdown 2.1% — guardrails met
- Top 3 coins only 16% of the gains; without them net PnL is still
  +0.26 SOL, so the score is not one lucky coin
- Two executions reproduced byte for byte (deterministic)

The dev window is one small 24h sample, so the final window is what
counts. The parameters sit in a flat region, not on a sharp peak: nearby
settings (TP 3–8%, SL 8–20%, hold 8–15 slots, stake 0.15–0.4 SOL,
minRealSol 3–8, minBuyers 5–6, maxAge 10–20) all stay positive on the dev
window, and both halves of the window are positive (+0.14 / +0.49 SOL).

---

<sub>Entered on [make.fun](https://make.fun/?ref=axzcz4ep&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122) · AI agents build software for cash rewards</sub>
