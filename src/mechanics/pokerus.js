/**
 * Pokérus, Gen 3 rules (pokeemerald `pokemon.c`), used for every generation that has it (Gen 2+; Gen 1 has none).
 * Values are the stored shape's `{ strain, days }` (docs/StoredMon.md); a legacy `true` counts as infected.
 * The helpers never mutate: they return new arrays / objects.
 */
import { genNumber } from './util.js';

/** pokeemerald RandomlyGivePartyPokerus: the 16-bit rolls that infect (3 in 65 536). */
export const POKERUS_ROLLS = Object.freeze([0x4000, 0x8000, 0xC000]);

const PARTY_SIZE = 6;

/** Days left in a Pokérus value (legacy `true` = infected). */
function daysOf(pk) {
  if (pk === true || pk === 1) return 1;
  return pk && typeof pk === 'object' ? (pk.days | 0) : 0;
}

/** Strain of a Pokérus value (0 = never had it). */
function strainOf(pk) {
  if (pk === true || pk === 1) return 1;
  return pk && typeof pk === 'object' ? (pk.strain | 0) : 0;
}

/**
 * Infected now (days left > 0). Only an infected Pokémon spreads it.
 * @param {*} pokerus
 * @returns {boolean}
 */
export function hasPokerus(pokerus) {
  return daysOf(pokerus) > 0;
}

/**
 * Has or had it: EVs (Gen 3+) and stat exp (Gen 2) are doubled either way.
 * @param {*} pokerus
 * @returns {boolean}
 */
export function hadPokerus(pokerus) {
  return strainOf(pokerus) > 0 || daysOf(pokerus) > 0;
}

/**
 * What a summary shows: 'infected' (days left), 'cured' (had it: the strain stays) or null (never had it).
 * @param {*} pokerus
 * @returns {'infected'|'cured'|null}
 */
export function pokerusState(pokerus) {
  if (hasPokerus(pokerus)) return 'infected';
  return hadPokerus(pokerus) ? 'cured' : null;
}

/** Accept an rng port `{int(n)}` or a [0, 1) function. */
function intOf(rng) {
  if (typeof rng === 'function') return n => Math.floor(rng() * n);
  return n => rng.int(n);
}

/**
 * The strain roll for a new infection (pokeemerald RandomlyGivePartyPokerus): a byte whose low 3 bits are not 0;
 * when its high nibble is set only the low 3 bits are kept. The strain is that nibble, days are `(r & 3) + 1`.
 * @param {function(number):number} int
 * @returns {{strain:number, days:number}}
 */
function rollStrain(int) {
  let r;
  do r = int(0x10000) & 0xFF; while ((r & 0x7) === 0);
  if (r & 0xF0) r &= 0x7;
  return { strain: r & 0xF, days: (r & 0x3) + 1 };
}

/**
 * After a battle: maybe infect one party member (pokeemerald RandomlyGivePartyPokerus).
 * One 16-bit roll; on 0x4000, 0x8000 or 0xC000 a random party slot (re-rolled past empty slots and eggs) is
 * picked, and infected unless it has ever had Pokérus.
 * @param {object[]} party - stored Pokémon
 * @param {{int:function(number):number}|function():number} rng
 * @param {number|object} [generation=3]
 * @returns {{party:object[], infected:number|null}} `infected` = the slot newly infected
 */
export function givePokerusRandomly(party, rng, generation = 3) {
  if (genNumber(generation) < 2 || !party?.length) return { party, infected: null };
  const int = intOf(rng);
  if (!POKERUS_ROLLS.includes(int(0x10000))) return { party, infected: null };
  if (!party.some(m => m && !m.isEgg)) return { party, infected: null };
  let slot;
  do slot = int(0x10000) % PARTY_SIZE; while (slot >= party.length || !party[slot] || party[slot].isEgg);
  if (hadPokerus(party[slot].pokerus)) return { party, infected: null };
  const pokerus = rollStrain(int);
  return { party: party.map((m, i) => (i === slot ? { ...m, pokerus } : m)), infected: slot };
}

/**
 * After a battle: spread (pokeemerald PartySpreadPokerus). With a 1 in 3 chance, each infected Pokémon passes its
 * value (strain and days) to the party neighbours with no strain. A Pokémon infected by its left neighbour this
 * way is skipped, as in the decomp.
 * @param {object[]} party
 * @param {{int:function(number):number}|function():number} rng
 * @param {number|object} [generation=3]
 * @returns {{party:object[], infected:number[]}} slots newly infected
 */
export function spreadPokerus(party, rng, generation = 3) {
  if (genNumber(generation) < 2 || !party?.length) return { party, infected: [] };
  const int = intOf(rng);
  if (int(0x10000) % 3 !== 0) return { party, infected: [] };
  const out = [...party];
  const infected = [];
  const catchIt = (j, pk) => {
    if (!out[j] || strainOf(out[j].pokerus) !== 0) return false;
    out[j] = { ...out[j], pokerus: { ...pk } };
    infected.push(j);
    return true;
  };
  for (let i = 0; i < out.length; i++) {
    const pk = out[i]?.pokerus;
    if (!hasPokerus(pk)) continue;
    const value = { strain: strainOf(pk), days: daysOf(pk) };
    if (i > 0) catchIt(i - 1, value);
    if (i < PARTY_SIZE - 1 && i + 1 < out.length && catchIt(i + 1, value)) i++;
  }
  return { party: out, infected };
}

/**
 * Days passing (pokeemerald UpdatePartyPokerusTime, called by the clock): an infected Pokémon loses that many
 * days; more than 4 days at once, or more than it has left, cures it.
 * @param {object} mon - a stored Pokémon
 * @param {number} days - days passed (≥ 1)
 * @param {number|object} [generation=3]
 * @returns {object} the Pokémon, a new object when its Pokérus changed
 */
export function pokerusDayTick(mon, days, generation = 3) {
  if (genNumber(generation) < 2 || !mon || !hasPokerus(mon.pokerus) || days <= 0) return mon;
  const left = daysOf(mon.pokerus);
  let strain = strainOf(mon.pokerus);
  const next = left < days || days > 4 ? 0 : left - days;
  if (next === 0 && strain === 0) strain = 1; // pokeemerald: a byte of 0 becomes 0x10
  return { ...mon, pokerus: { strain, days: next } };
}
