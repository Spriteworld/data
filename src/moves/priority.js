/**
 * Move priority tiers for Gen 3.
 * Moves with higher priority act before lower-priority moves regardless of Speed.
 * Moves not listed default to 0 (normal priority).
 *
 * @type {Object.<string, number>}
 */
export const MOVE_PRIORITIES = {
  // +3 — protection moves
  'protect':     3,
  'detect':      3,
  'endure':      3,
  'snatch':      3,
  'magic coat':  3,

  // +2
  'extreme speed': 2,

  // +1 — fast attacking moves
  'quick attack': 1,
  'fake out':     1,
  'mach punch':   1,

  // -1 — slow moves
  'vital throw': -1,
  'bide':        -1,

  // -5 — reactive moves (always go last)
  'counter':     -5,
  'mirror coat': -5,
  'metal burst': -5,
};

/**
 * Returns the priority tier for an action.
 * Non-attack actions (items, switches) get Infinity so they always go first.
 * @param {object} action
 * @param {string[]} attackTypes - Action type constants for ATTACK and NPC_ATTACK
 * @return {number}
 */
export function getActionPriority(action, attackTypes) {
  if (!attackTypes.includes(action.type)) return Infinity;
  const name = action.config?.move?.name?.toLowerCase() ?? '';
  return MOVE_PRIORITIES[name] ?? 0;
}
