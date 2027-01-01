import { POKEMON_FIRE_RED, POKEMON_LEAF_GREEN } from '../../games.js';
import { genNumber } from '../../mechanics/util.js';
import { WILD_ITEMS as GEN_2 } from './gen2.js';
import { WILD_ITEMS as GEN_3 } from './gen3.js';
import { WILD_ITEMS as FIRE_RED } from './fireRed.js';
import { WILD_ITEMS as LATER } from './later.js';

/** Chances of holding nothing and of holding nothing or the common item, in 100; the rest hold the rare one. */
const ODDS = { gen2: [75, 98], usual: [45, 95], compoundEyes: [20, 80] };

function wildItems(speciesId, gen, game) {
  if (gen < 2) return null;
  if (gen === 2 && speciesId <= 251) return GEN_2[speciesId] ?? null;
  if (gen === 3 && speciesId <= 386) return ([POKEMON_FIRE_RED, POKEMON_LEAF_GREEN].includes(game) ? FIRE_RED : GEN_3)[speciesId] ?? null;
  return LATER[speciesId] ?? null;
}

/**
 * What a wild Pokémon is met holding (pokefirered src/pokemon.c SetWildMonHeldItem; pokecrystal engine/battle/core.asm
 * LoadEnemyMon). One whose common and rare items are the same always holds it.
 * @param {number} speciesId - national dex id
 * @param {object} opts
 * @param {() => number} opts.rng - a [0, 1) random source
 * @param {number|object} [opts.generation=3]
 * @param {string} [opts.game] - a GAMES value: FireRed's differ from Emerald's
 * @param {boolean} [opts.compoundEyes] - a Pokémon with Compound Eyes is in front (Emerald on)
 * @returns {string|null} an item id
 */
export function rollWildHeldItem(speciesId, { rng, generation = 3, game, compoundEyes = false }) {
  const gen = genNumber(generation);
  const items = wildItems(speciesId, gen, game);
  if (!items) return null;
  const [common, rare] = items;
  if (common && common === rare) return common;
  const [nothing, notRare] = ODDS[compoundEyes ? 'compoundEyes' : gen === 2 ? 'gen2' : 'usual'];
  const roll = rng() * 100;
  if (roll < nothing) return null;
  return roll < notRare ? common : rare;
}
