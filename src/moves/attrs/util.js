/**
 * Wrap a ctx rng so every roll carries `label` (BattleRng uses labels for test forcing).
 * @param {{int:function(number, string=):number}} rng
 * @param {string} label
 */
export const labelled = (rng, label) => ({
  int: n => rng.int(n, label),
  chance: (num, den = 100) => rng.int(den, label) < num,
});
