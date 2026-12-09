/**
 * Move flags. Stored on move meta as arrays of keys (e.g. ['CONTACT', 'PROTECT']).
 * Gen 3 flags come from pokeemerald battle_moves.h; SOUND from sSoundMovesTable.
 */
export const MOVE_FLAG = Object.freeze({
  CONTACT: 'CONTACT',
  PROTECT: 'PROTECT',
  MAGIC_COAT: 'MAGIC_COAT',
  SNATCH: 'SNATCH',
  MIRROR_MOVE: 'MIRROR_MOVE',
  KINGS_ROCK: 'KINGS_ROCK',
  SOUND: 'SOUND',
  PUNCH: 'PUNCH',
  BITE: 'BITE',
  BALLBOMB: 'BALLBOMB',
  POWDER: 'POWDER',
  PULSE: 'PULSE',
  DANCE: 'DANCE',
  WIND: 'WIND',
  SLICE: 'SLICE',
  IGNORE_PROTECT: 'IGNORE_PROTECT',
  IGNORE_SUBSTITUTE: 'IGNORE_SUBSTITUTE',
});

/**
 * Whether a move (or move meta, or flags array) has a flag.
 * @param {{flags?: string[]}|string[]|null|undefined} moveOrFlags
 * @param {string} flag - MOVE_FLAG value
 * @returns {boolean}
 */
export function hasFlag(moveOrFlags, flag) {
  if (!moveOrFlags) return false;
  const flags = Array.isArray(moveOrFlags) ? moveOrFlags : moveOrFlags.flags;
  return Array.isArray(flags) && flags.includes(flag);
}
