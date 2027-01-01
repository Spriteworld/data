import { genNumber } from '../mechanics/util.js';

/**
 * Moves taught by HMs, which a Pokémon can't forget to learn a new move
 * (pokered data/moves/hm_moves.asm, pokecrystal home/hm_moves.asm, pokeemerald sHMMoves).
 * Values are national move ids: Cut 15, Fly 19, Surf 57, Strength 70, Flash 148,
 * Waterfall 127, Whirlpool 250, Rock Smash 249, Dive 291.
 */
export const HM_MOVES = {
  1: [15, 19, 57, 70, 148],
  2: [15, 19, 57, 70, 148, 127, 250],
  3: [15, 19, 57, 70, 148, 249, 127, 291],
};

/**
 * True when a move is an HM move in this generation (later generations use the Gen 3 list).
 * @param {number} moveId
 * @param {number|object} [generation=3]
 */
export function isHmMove(moveId, generation = 3) {
  const gen = Math.min(3, Math.max(1, genNumber(generation)));
  return HM_MOVES[gen].includes(moveId);
}
