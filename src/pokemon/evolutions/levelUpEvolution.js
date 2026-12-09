import { EVOLUTION_METHOD as M } from '../../evolution.js';
import { genNumber } from '../../mechanics/util.js';
import { EVOLUTIONS as GEN_1 } from './gen_1.js';
import { EVOLUTIONS as GEN_2 } from './gen_2.js';
import { EVOLUTIONS as GEN_3 } from './gen_3.js';

/** Friendship needed by friendship evolutions (pokecrystal HAPPINESS_TO_EVOLVE, pokeemerald 220). */
export const EVOLUTION_FRIENDSHIP = 220;

/**
 * Every evolution a species has in a generation: gen_1 + gen_2 (Gen 2+) + gen_3 (Gen 3+) entries, in that order.
 * A generation object carrying a world dex (`withFeatures(gen, features, dex)`) gives that world's evolutions
 * (docs/Dex.md).
 * @param {number} speciesId
 * @param {number|object} [generation=3]
 * @returns {import('../../evolution.js').Evolution[]}
 */
export function getEvolutions(speciesId, generation = 3) {
  if (typeof generation === 'object' && generation?.dex?.getEvolutions) return generation.dex.getEvolutions(speciesId);
  const gen = genNumber(generation);
  return [
    ...(GEN_1[speciesId] ?? []),
    ...(gen >= 2 ? GEN_2[speciesId] ?? [] : []),
    ...(gen >= 3 ? GEN_3[speciesId] ?? [] : []),
  ];
}

function matches(evo, mon, gen) {
  const reached = mon.level >= (evo.value ?? 0);
  const friendly = (mon.friendship ?? 0) >= EVOLUTION_FRIENDSHIP;
  const day = mon.timeOfDay === 'morning' || mon.timeOfDay === 'day';
  switch (evo.method) {
    case M.LEVEL: return reached;
    case M.LEVEL_ATK_GT_DEF: return reached && mon.attack > mon.defense;
    case M.LEVEL_ATK_EQ_DEF: return reached && mon.attack === mon.defense;
    case M.LEVEL_ATK_LT_DEF: return reached && mon.attack < mon.defense;
    case M.FRIENDSHIP: return gen >= 2 && friendly;
    case M.FRIENDSHIP_DAY: return gen >= 2 && friendly && mon.timeOfDay != null && day;
    case M.FRIENDSHIP_NIGHT: return gen >= 2 && friendly && mon.timeOfDay === 'night';
    case M.LEVEL_SILCOON: return reached && ((mon.personality ?? 0) >>> 16) % 10 <= 4;
    case M.LEVEL_CASCOON: return reached && ((mon.personality ?? 0) >>> 16) % 10 > 4;
    case M.LEVEL_NINJASK: return reached;
    case M.BEAUTY: return (mon.beauty ?? 0) >= evo.value;
    default: return false; // items, trades, Shedinja (made alongside Ninjask), Gen 4+ methods
  }
}

/**
 * The evolution a Pokémon takes after levelling up in battle, or null.
 * Gen 1 pokered EvolutionAfterBattle and Gen 2 pokecrystal EvolveAfterBattle take the first matching entry;
 * Gen 3 pokeemerald GetEvolutionTargetSpecies (EVO_MODE_NORMAL) takes the last. An Everstone
 * (holdEffect PREVENT_EVOLVE) stops it from Gen 2. Day/night friendship evolutions need `timeOfDay`
 * ('morning' | 'day' | 'night'); without it they never match. Gen 3 day is 12:00–23:59, night 00:00–11:59;
 * Gen 2 morning and day both count as day — the caller maps its clock.
 *
 * @param {number} speciesId
 * @param {object} mon
 * @param {number} mon.level
 * @param {number} [mon.friendship]
 * @param {number} [mon.attack]       - Current Attack stat (Tyrogue)
 * @param {number} [mon.defense]      - Current Defense stat (Tyrogue)
 * @param {number} [mon.personality]  - Gen 3 personality value (Wurmple)
 * @param {number} [mon.beauty]       - Gen 3 contest Beauty (Feebas)
 * @param {string} [mon.holdEffect]
 * @param {string} [mon.timeOfDay]
 * @param {number|object} [generation=3]
 * @returns {{target:number, method:string, alsoCreates?:number}|null}
 *   `alsoCreates` is Shedinja for Nincada → Ninjask (Gen 3: needs a free party slot and a Poké Ball).
 */
export function getLevelUpEvolution(speciesId, mon, generation = 3) {
  const gen = genNumber(generation);
  if (gen >= 2 && mon.holdEffect === 'PREVENT_EVOLVE') return null;
  const evolutions = getEvolutions(speciesId, generation);
  const all = evolutions.filter(e => matches(e, mon, gen));
  const evo = gen >= 3 ? all[all.length - 1] : all[0];
  if (!evo) return null;
  const out = { target: evo.target, method: evo.method };
  if (evo.method === M.LEVEL_NINJASK) {
    const shedinja = evolutions.find(e => e.method === M.LEVEL_SHEDINJA);
    if (shedinja) out.alsoCreates = shedinja.target;
  }
  return out;
}
