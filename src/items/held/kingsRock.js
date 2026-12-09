import { KINGS_ROCK_MOVES_GEN2 } from './gen_2.js';
import { genNumber } from '../../mechanics/util.js';
import { hasFlag } from '../../moves/flags.js';

/**
 * Whether King's Rock works with a move: Gen 3 the KINGS_ROCK move flag (pokeemerald
 * FLAG_KINGS_ROCK_AFFECTED), Gen 2 moves whose effect script runs `kingsrock`.
 * @param {import('../../moves/moveDefs.js').MoveDef} move
 * @param {number|object} generation
 */
export function kingsRockAffects(move, generation) {
  if (genNumber(generation) === 2) return KINGS_ROCK_MOVES_GEN2.has(move.id);
  return hasFlag(move, 'KINGS_ROCK');
}
