/**
 * HP a RESTORE_HP item gives back to a holder with `maxHp` (before the cap at max HP).
 * @param {import('./heldItems.js').HeldItemDef} def
 * @param {number} maxHp
 */
export function restoredHp(def, maxHp) {
  return def.percent ? Math.max(1, Math.floor(maxHp * def.param / 100)) : def.param;
}
