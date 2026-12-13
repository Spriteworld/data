/**
 * All six stats of a Pokémon, the one place the per-generation stat rules live: party screens
 * (storedStats) and battle (the engine's Battler) both call it, so they always agree.
 */
import { STATS } from '../stats';
import { genNumber } from '../mechanics/util.js';
import { calcStat } from './utilities/calcStat.js';

/** Output keys, in STATS order. */
const FIELDS = [
  [STATS.HP, 'hp'], [STATS.ATTACK, 'attack'], [STATS.DEFENSE, 'defense'],
  [STATS.SPECIAL_ATTACK, 'spAttack'], [STATS.SPECIAL_DEFENSE, 'spDefense'], [STATS.SPEED, 'speed'],
];

/**
 * Gen 1/2 DVs: Special is one DV (both special stats use the Special Attack DV) and the HP DV is
 * built from the low bits of the other four (pokered/pokecrystal CalcStat).
 * @param {Object<string, number>} ivs - keyed by STATS
 * @returns {Object<string, number>} keyed by STATS
 */
export function gen12Dvs(ivs) {
  const dv = k => Math.min(15, ivs?.[k] ?? 0);
  const atk = dv(STATS.ATTACK), def = dv(STATS.DEFENSE), spe = dv(STATS.SPEED), spc = dv(STATS.SPECIAL_ATTACK);
  return {
    [STATS.HP]: ((atk & 1) << 3) | ((def & 1) << 2) | ((spe & 1) << 1) | (spc & 1),
    [STATS.ATTACK]: atk, [STATS.DEFENSE]: def, [STATS.SPEED]: spe,
    [STATS.SPECIAL_ATTACK]: spc, [STATS.SPECIAL_DEFENSE]: spc,
  };
}

/**
 * The six stats at a level. Gen 1/2 derive the DVs with `gen12Dvs` (pass raw values; deriving twice
 * gives the same result) and a Gen 1 `special` base stat feeds both special stats. Shedinja always
 * has 1 HP.
 * @param {object} p
 * @param {string} [p.species] - species name, for Shedinja
 * @param {object} p.baseStats - {hp, attack, defense, spAttack, spDefense, speed, special?}
 * @param {number} p.level
 * @param {string} [p.nature]
 * @param {Object<string, number>} p.ivs - keyed by STATS
 * @param {Object<string, number>} p.evs - keyed by STATS
 * @param {number|object} [generation=3]
 * @returns {{hp:number, attack:number, defense:number, spAttack:number, spDefense:number, speed:number}}
 */
export function calcStats({ species, baseStats: bs, level, nature, ivs, evs }, generation = 3) {
  const gen = genNumber(generation);
  const base = {
    [STATS.HP]: bs.hp, [STATS.ATTACK]: bs.attack, [STATS.DEFENSE]: bs.defense,
    [STATS.SPECIAL_ATTACK]: bs.special ?? bs.spAttack,
    [STATS.SPECIAL_DEFENSE]: bs.special ?? bs.spDefense,
    [STATS.SPEED]: bs.speed,
  };
  const dvs = gen <= 2 ? gen12Dvs(ivs) : ivs;
  const out = {};
  for (const [key, field] of FIELDS) out[field] = calcStat(key, level, nature, base, dvs, evs, generation);
  if (String(species).toLowerCase() === 'shedinja') out.hp = 1;
  return out;
}
