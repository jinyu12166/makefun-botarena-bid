// Deterministic BotArena bidding strategy.
// Idea: winning below itemValue is always profit, so bid a high fraction
// of value, shaded by how aggressive the opponent has been so far.
// Bid more on high-value items, more when behind, and most in the last
// round (no future rounds to save bankroll for). A per-round cap keeps
// enough bankroll for remaining rounds. Odd bids avoid exact ties.
export function bid(state: any): number {
  const v = state.itemValue;
  const r = state.round;
  const my = state.myBankroll;
  const raw = state.opponentBids || [];
  const ob: number[] = raw.map((x: any) =>
    typeof x === "number" ? x : (x && typeof x.bid === "number" ? x.bid : 0));
  let frac = 0.88 + 0.06 * (v - 175) / 125;
  if (ob.length > 0) {
    const avg = ob.reduce((a: number, b: number) => a + b, 0) / ob.length;
    frac += 0.35 * (avg / 175 - 0.75);
  }
  frac += 0.02 * (state.opponentWins - state.myWins) + 0.015 * r;
  if (r === 4) frac += 0.05;
  frac = Math.max(0.55, Math.min(0.98, frac));
  let b = Math.round(v * frac);
  const cap = Math.floor(my / (5 - r) * 1.7);
  b = Math.min(b, cap, my);
  if (b > 0 && b % 2 === 0) b += 1;
  return Math.max(0, Math.min(my, b));
}
