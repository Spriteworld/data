import { EGG_MOVES as GEN_3 } from './gen3.js';

/**
 * The moves an egg of this species can take from its father, in the game's order. Generated from the decomps
 * (scripts/gen-egg-moves.mjs): Gen 3 pokefirered, which every generation uses until another is added. A generation
 * object carrying a world dex (`withFeatures(gen, features, dex)`) gives that world's list (docs/Dex.md).
 * @param {number} speciesId - National dex id
 * @param {number|object} [generation=3]
 * @returns {number[]} ([] if none, as for every species that isn't the first of its family)
 */
export function getEggMoves(speciesId, generation = 3) {
  if (typeof generation === 'object' && generation?.dex?.getEggMoves) return generation.dex.getEggMoves(speciesId);
  return GEN_3[speciesId] ?? [];
}
