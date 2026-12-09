# Pump.fun Dip Bot

[![make.fun](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/breaky443-sudo/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8-makefun/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/breaky443-sudo/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8-makefun/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)

A paper-trading bot for the [Pump.fun 6H Paper Bot Sprint](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8) (free, $2 top 3). Pure paper trading — no real money, no network, no keys.

## Strategy

One idea, done carefully: **buy the dip on a strong curve**. A bonding curve holding at
least 50 SOL of real reserves that fell 25–45% off its 2500-slot high while buyers are
stepping back in (last trade a buy, recent net flow not negative) tends to bounce part
of the way back. One 0.6 SOL tranche per signal, take-profit at +30%, hard stop at −15%,
trailing stop once up 30%, max hold 600 slots, exit on any single recorded sell of
2 SOL or more. No chasing momentum, no pyramiding into strength, no adding to losers.

Total exposure is capped at 2.5 SOL across at most 5 positions, so a bad window cannot
blow up the account (the guardrail is a 50% max drawdown). Tiny 0.01 SOL guardrail
probes keep the run above 20 coins when the dip sleeve runs dry.

## Files

- `main.ts` — entrypoint: runs the strategy through the kit's TypeScript SDK.
- `strategy.ts` — the strategy (pure function of the batches: no clock, no randomness, no I/O).
- `vendor/makefun-bot.ts` — the kit's TypeScript SDK, copied verbatim.

## Local verification (dev window)

`grade-local --driver process`: **net PnL +0.809 SOL** (return 8.1%), 221 fills over
45 coins, 111 round trips, max drawdown 0.022, guardrails met, two executions
reproduced byte for byte. At 2x fees net PnL is still +0.559 SOL; the fail-key mean
is +0.808 (worst +0.807 across four seeded failure draws). A 20-copy stress run
was also done (see the submission notes).

For comparison on the same dev window: the house equal-weight baseline scores
−0.019 SOL, the pilot momentum bot −9.39 SOL, the pilot reversion bot −4.02 SOL,
and the pilot sniper −0.49 SOL.
