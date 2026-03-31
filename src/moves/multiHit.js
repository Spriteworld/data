/**
 * Multi-hit move definitions.
 *
 * minHits / maxHits — hit count bounds.
 *   - Fixed: minHits === maxHits (e.g. Double Kick always hits twice).
 *   - Variable 2-5: uses the standard Gen 3 distribution (see rollHitCount).
 *
 * powers (optional) — per-hit power overrides.
 *   When present, hit i uses powers[i] instead of move.power.
 *   Used by Triple Kick (10 / 20 / 30).
 *
 * Keys are lowercase move names matching the data-layer.
 *
 * @type {Object.<string, { minHits: number, maxHits: number, powers?: number[] }>}
 */
export const MULTI_HIT_MOVES = {
  // ── Always 2 hits ────────────────────────────────────────────────────────
  'double kick': { minHits: 2, maxHits: 2 },
  'twineedle':   { minHits: 2, maxHits: 2 },

  // ── Always 3 hits (escalating power) ─────────────────────────────────────
  'triple kick': { minHits: 3, maxHits: 3, powers: [10, 20, 30] },

  // ── 2–5 hits (standard distribution) ────────────────────────────────────
  'double slap':  { minHits: 2, maxHits: 5 },
  'comet punch':  { minHits: 2, maxHits: 5 },
  'fury attack':  { minHits: 2, maxHits: 5 },
  'fury swipes':  { minHits: 2, maxHits: 5 },
  'pin missile':  { minHits: 2, maxHits: 5 },
  'spike cannon': { minHits: 2, maxHits: 5 },
  'bone rush':    { minHits: 2, maxHits: 5 },
  'arm thrust':   { minHits: 2, maxHits: 5 },
  'bullet seed':  { minHits: 2, maxHits: 5 },
  'icicle spear': { minHits: 2, maxHits: 5 },
  'rock blast':   { minHits: 2, maxHits: 5 },
  'barrage':      { minHits: 2, maxHits: 5 },
};

/**
 * Rolls the number of hits for a variable multi-hit move.
 *
 * For the standard 2–5 range (Gen 3): 37.5% chance of 2 or 3 hits,
 * 12.5% chance of 4 or 5 hits — implemented by picking randomly from
 * [2, 2, 2, 3, 3, 3, 4, 5].
 *
 * Fixed-hit moves (minHits === maxHits) return that value directly.
 * Any other range uses a uniform distribution as a fallback.
 *
 * @param {number} min
 * @param {number} max
 * @return {number}
 */
export function rollHitCount(min, max) {
  if (min === max) return min;
  if (min === 2 && max === 5) {
    const table = [2, 2, 2, 3, 3, 3, 4, 5];
    return table[Math.floor(Math.random() * table.length)];
  }
  return min + Math.floor(Math.random() * (max - min + 1));
}
