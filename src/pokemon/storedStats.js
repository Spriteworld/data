/**
 * Stats of a stored Pokémon (docs/StoredMon.md), keyed by the stored stat keys.
 */
import { STATS } from '../stats';
import { genNumber } from '../mechanics/util.js';
import { getBattleSpecies } from '../pokedex/battleSpecies.js';
import { calcStat } from './utilities/calcStat.js';
import { toStoredStats, STORED_STAT_KEYS } from './storedMon.js';

const LEGACY = {
  hp: STATS.HP, attack: STATS.ATTACK, defense: STATS.DEFENSE,
  spAttack: STATS.SPECIAL_ATTACK, spDefense: STATS.SPECIAL_DEFENSE, speed: STATS.SPEED,
};

const legacy = block => Object.fromEntries(STORED_STAT_KEYS.map(k => [LEGACY[k], block?.[k] ?? 0]));

/**
 * The six stats of a stored Pokémon at its level, from its species' base stats, IVs, EVs and nature, with the
 * generation's formula (Gen 1/2: DVs and stat exp; a Gen 1/2 `evs.special` feeds both Special stats).
 * @param {import('./storedMon.js').StoredMon} mon
 * @param {number|object} [generation=3]
 * @param {object} [opts]
 * @param {object} [opts.evs] - EVs to use instead of the Pokémon's (stored keys)
 * @returns {{hp:number, attack:number, defense:number, spAttack:number, spDefense:number, speed:number}|null}
 *   null when the species isn't known
 */
export function storedStats(mon, generation = 3, { evs } = {}) {
  const species = getBattleSpecies(mon?.species, { game: mon?.game, generation });
  if (!species?.baseStats) return null;
  const ev = toStoredStats(evs ?? mon.evs);
  const legacyEvs = legacy(ev);
  if (genNumber(generation) <= 2 && ev.special !== undefined) {
    legacyEvs[STATS.SPECIAL_ATTACK] = legacyEvs[STATS.SPECIAL_DEFENSE] = ev.special;
  }
  const base = legacy(species.baseStats);
  const ivs = legacy(toStoredStats(mon.ivs));
  const out = {};
  for (const k of STORED_STAT_KEYS) {
    out[k] = k === 'hp' && species.species === 'shedinja'
      ? 1
      : calcStat(LEGACY[k], mon.level, mon.nature, base, ivs, legacyEvs, generation);
  }
  return out;
}
