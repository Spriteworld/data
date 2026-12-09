/**
 * Shared battle enums used by the battle engine and its UI.
 */

export const BATTLE_TYPE = Object.freeze({ WILD: 'wild', TRAINER: 'trainer' });

/**
 * @typedef {object} FormatLayout
 * @property {number} player - Player slots
 * @property {number} enemy  - Enemy slots
 * @property {'all'|'line'} adjacency - `all`: every battler can reach every other. `line` (triples, Gen 5
 *   rules): only neighbouring slots and the foes facing them (see `isAdjacentIndex`)
 */

/**
 * Field layout of each format. Which formats a battle may use, and against which battle types, is the battle
 * ruleset's call (mechanics/ruleset.js), not the layout's. The engine builds its field from it; battler indexes have gaps when the
 * sides differ (see Field positions below).
 * @type {Readonly<Record<string, FormatLayout>>}
 */
export const FORMAT_LAYOUT = Object.freeze({
  single: Object.freeze({ player: 1, enemy: 1, adjacency: 'all' }),
  double: Object.freeze({ player: 2, enemy: 2, adjacency: 'all' }),
  /** 3v3, not rotation. */
  triple: Object.freeze({ player: 3, enemy: 3, adjacency: 'line' }),
  /** One Pokémon against five wild ones. */
  horde: Object.freeze({ player: 1, enemy: 5, adjacency: 'all' }),
  /** Two Pokémon against one boss. */
  boss: Object.freeze({ player: 2, enemy: 1, adjacency: 'all' }),
  /** Four player slots (one trainer each from M7b) against one wild boss. */
  raid: Object.freeze({ player: 4, enemy: 1, adjacency: 'all' }),
  /** Six on the field a side (our own format: no game has it). Battlers 0, 2 … 10 against 1, 3 … 11. */
  sextuple: Object.freeze({ player: 6, enemy: 6, adjacency: 'all' }),
});

/**
 * The layout of a format id, or null for an unknown one.
 * @param {string} format
 * @returns {FormatLayout|null}
 */
export const formatLayout = format => (Object.hasOwn(FORMAT_LAYOUT, format) ? FORMAT_LAYOUT[format] : null);

/** Field side. Battler indexes: 0 player slot 0, 1 enemy slot 0, 2 player slot 1, 3 enemy slot 1. */
export const SIDE = Object.freeze({ PLAYER: 0, ENEMY: 1 });

// ─── Field positions ────────────────────────────────────────────────────────

/**
 * A battler index is `slot * 2 + side` (pokeemerald's battler ids). When the sides have different slot
 * counts the indexes have gaps: a 1v5 horde is 0 against 1, 3, 5, 7, 9. Decode an index only with these
 * helpers; battle-pr's engine re-exports them from `field/BattleField.js`.
 */
export const battlerIndexOf = (side, slot) => slot * 2 + side;
/** SIDE of a battler index (0 player, 1 enemy). */
export const sideOfIndex = i => i % 2;
/** Slot of a battler index on its side. */
export const slotOfIndex = i => Math.floor(i / 2);
/** `{ side, slot }` of a battler index. */
export const positionOf = i => ({ side: sideOfIndex(i), slot: slotOfIndex(i) });
/**
 * Field order of two battler indexes: slot by slot, the player's battler first (pokeemerald's
 * `for (battler = 0; battler < gBattlersCount; battler++)` loops). Equals ascending index.
 */
export const compareFieldIndex = (i, j) => slotOfIndex(i) - slotOfIndex(j) || sideOfIndex(i) - sideOfIndex(j);

/**
 * Whether two battlers are adjacent (they can reach each other with a `NEAR_*` or spread move).
 * - `all`: every battler is adjacent to every other.
 * - `line` (triples, Gen 5; Showdown `validTargetLoc`): allies in neighbouring slots; foes whose slot,
 *   mirrored (the sides face each other), is at most one away: `|slotA − (n − 1 − slotB)| ≤ 1`. The left
 *   Pokémon can't reach the foe on the far side; the centre reaches everyone.
 * A battler is never adjacent to itself.
 * @param {number} i - battler index
 * @param {number} j - battler index
 * @param {'all'|'line'} [adjacency='all']
 * @param {number} [slots=3] - slots per side (`line` only)
 * @returns {boolean}
 */
export function isAdjacentIndex(i, j, adjacency = 'all', slots = 3) {
  if (i === j) return false;
  if (adjacency !== 'line') return true;
  const a = slotOfIndex(i);
  const b = slotOfIndex(j);
  if (sideOfIndex(i) === sideOfIndex(j)) return Math.abs(a - b) === 1;
  return Math.abs(a - (slots - 1 - b)) <= 1;
}

/**
 * The battlers in `list` adjacent to `from`, by the context's optional `isAdjacent` port method (a
 * context without one puts everyone next to everyone).
 * @template T
 * @param {{isAdjacent?: function(T, T): boolean}} ctx
 * @param {T} from
 * @param {T[]} list
 * @returns {T[]}
 */
export const adjacentTo = (ctx, from, list) => (ctx.isAdjacent ? list.filter(b => ctx.isAdjacent(from, b)) : list);
