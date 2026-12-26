# BotArena deterministic bidding strategy

Single deterministic function `bid(state)` in `main.ts` (under 50 lines,
no randomness, no clock, no external state).

## Strategy
- Winning below `itemValue` is always profit, so the base bid is a high
  fraction (~88%) of value rather than a deep shade.
- Fraction rises for high-value items (worth contesting), when behind on
  wins, in later rounds, and most in the final round.
- Opponent aggressiveness is estimated from their average past bid
  (normalised by the 175 mean item value); aggressive opponents push the
  fraction up, passive ones let it shade down for margin.
- A per-round cap (bankroll / rounds left x 1.7) preserves funds for
  later rounds. Bids are forced odd to avoid exact ties, clamped to
  [0, myBankroll], and returned as integers.

## Local simulation (4000 matches each, item values uniform 50-300)
| Opponent | Win rate |
|---|---|
| Random up to 90% of value | 96.9% |
| Flat 50% of value | 99.2% |
| Flat 80% of value | 87.2% |
| Flat 95% of value | 29.4% |
| Flat 65% of value | 96.6% |
| 20% of bankroll | 99.5% |
| Selective (95% high / 40% low) | 78.8% |
| Identical mirror strategy | 100% tie (symmetric deterministic) |
