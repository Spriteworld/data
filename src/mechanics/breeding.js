/**
 * The Day Care and eggs, Gen 3 rules (pokefirered `src/daycare.c`), used for every generation. Species facts (egg
 * groups, evolutions, learnsets) come from the world's Dex (docs/Dex.md), so a world's own species breed by its data.
 * Everything here is pure: Pokémon are stored Pokémon (docs/StoredMon.md) and new ones are returned.
 *
 * An egg is a stored Pokémon with `isEgg: true`, level 5, whose `friendship` counts the egg cycles left.
 *
 * Emerald's extras are not modelled: Everstone passing a nature on, and Light Ball giving Pichu Volt Tackle.
 */
import { GENDERS } from '../genders';
import { getMoveDef } from '../moves/moveDefs.js';
import { maxPp, STORED_STAT_KEYS } from '../pokemon/storedMon.js';
import { buildStoredMon } from '../pokemon/buildMon.js';
import { expForLevel, levelForExp, capExp } from './exp.js';

/** The level an egg hatches at (EGG_HATCH_LEVEL). */
export const EGG_HATCH_LEVEL = 5;
/** What the Day Care thinks of a pair: the percent chance of an egg at each check (PARENTS_*_COMPATIBILITY). */
export const COMPATIBILITY = Object.freeze({ NONE: 0, LOW: 20, MEDIUM: 50, MAX: 70 });
/** Steps between egg checks, and between the egg cycles of the eggs in the party. */
export const EGG_CHECK_STEPS = 256;

const HATCHED_FRIENDSHIP = 120;
const INHERITED_IVS = 3;
const MAX_MOVES = 4;
/** The bit of the offspring's personality that makes a Nidoran or an Illumise egg the male species. */
const EGG_GENDER_MALE = 0x8000;
/** Babies that need an incense held by a parent; without it the egg is the next stage. */
const INCENSE_BABIES = { 360: { item: 'lax_incense', otherwise: 202 }, 298: { item: 'sea_incense', otherwise: 183 } };
/** Species whose eggs can be another species' males: Nidoran♀ → Nidoran♂, Illumise → Volbeat. */
const MALE_COUNTERPART = { 29: 32, 314: 313 };

const eggGroups = (mon, dex) => dex.getEntry(mon.species)?.egg_groups ?? [];
const isDitto = (mon, dex) => eggGroups(mon, dex).includes('ditto');
const sameOt = (a, b) => a.tid === b.tid && a.sid === b.sid;
const isGendered = (mon) => mon.gender === GENDERS.MALE || mon.gender === GENDERS.FEMALE;

/**
 * How well two Pokémon get on (GetDaycareCompatibilityScore): the percent chance of an egg at each check.
 * @param {object} a
 * @param {object} b
 * @param {import('../dex/dex.js').Dex} dex
 * @returns {number} a COMPATIBILITY value
 */
export function daycareCompatibility(a, b, dex) {
  if (!a || !b || a.isEgg || b.isEgg) return COMPATIBILITY.NONE;
  const [groupsA, groupsB] = [eggGroups(a, dex), eggGroups(b, dex)];
  if (!groupsA.length || !groupsB.length) return COMPATIBILITY.NONE; // Undiscovered
  const dittos = [a, b].filter(m => isDitto(m, dex)).length;
  if (dittos === 2) return COMPATIBILITY.NONE;
  if (dittos === 1) return sameOt(a, b) ? COMPATIBILITY.LOW : COMPATIBILITY.MEDIUM;
  if (a.gender === b.gender || !isGendered(a) || !isGendered(b)) return COMPATIBILITY.NONE;
  if (!groupsA.some(g => groupsB.includes(g))) return COMPATIBILITY.NONE;
  if (a.species === b.species) return sameOt(a, b) ? COMPATIBILITY.MEDIUM : COMPATIBILITY.MAX;
  return sameOt(a, b) ? COMPATIBILITY.LOW : COMPATIBILITY.MEDIUM;
}

/** The first Pokémon of a species' family in this world (GetEggSpecies). */
export function firstStage(species, dex) {
  let id = species;
  for (let i = 0; i < 5; i++) {
    const [before] = dex.getPreEvolutions(id);
    if (before == null) break;
    id = before;
  }
  return id;
}

/**
 * What the egg of two Pokémon is, and which of them passes its moves on as the father
 * (DetermineEggSpeciesAndParentSlots, AlterEggSpeciesWithIncenseItem).
 * @param {object[]} parents - the two Pokémon
 * @param {number} personality - the offspring's; its low half picks Nidoran♂ / Volbeat
 * @param {import('../dex/dex.js').Dex} dex
 * @returns {{species:number, mother:object, father:object}}
 */
export function eggOf(parents, personality, dex) {
  const ditto = parents.find(m => isDitto(m, dex));
  let mother = ditto ? parents.find(m => m !== ditto) : parents.find(m => m.gender === GENDERS.FEMALE) ?? parents[0];
  let father = parents.find(m => m !== mother);

  let species = firstStage(mother.species, dex);
  const male = MALE_COUNTERPART[species];
  if (male && (personality & EGG_GENDER_MALE) && dex.has(male)) species = male;
  const incense = INCENSE_BABIES[species];
  if (incense && dex.has(incense.otherwise) && !parents.some(m => m.item === incense.item)) species = incense.otherwise;

  // With a Ditto, a Pokémon that isn't female is the father, and Ditto the "mother".
  if (ditto && mother.gender !== GENDERS.FEMALE) [mother, father] = [father, mother];
  return { species, mother, father };
}

/** Add a move, dropping the first when four are known (GiveMoveToMon, DeleteFirstMoveAndGiveMoveToMon). */
function learn(ids, id) {
  if (ids.includes(id)) return;
  if (ids.length === MAX_MOVES) ids.shift();
  ids.push(id);
}

const moveIds = (mon) => (mon.moves ?? []).map(m => m?.id).filter(id => id != null);

/**
 * The moves an egg has (BuildEggMoveset): its own up to level 5, then the father's that are egg moves, then the
 * father's it could learn from a TM or HM, then those both parents know that it learns by level. Later ones push the
 * first out.
 * @returns {number[]} move ids
 */
export function eggMoveset(species, father, mother, dex) {
  const ids = [];
  const learnset = dex.getLevelUpLearnset(species);
  for (const [level, id] of learnset) if (level <= EGG_HATCH_LEVEL) learn(ids, id);
  const fathers = moveIds(father);
  const mothers = moveIds(mother);
  const [egg, machines] = [dex.getEggMoves(species), dex.getMachineLearnset(species)];
  for (const id of fathers) if (egg.includes(id)) learn(ids, id);
  for (const id of fathers) if (machines.includes(id)) learn(ids, id);
  for (const id of fathers) if (mothers.includes(id) && learnset.some(([, m]) => m === id)) learn(ids, id);
  return ids;
}

const fullPp = (id, generation) => ({ id, pp: maxPp(getMoveDef(id, generation)?.pp ?? 5, 0, generation), ppUps: 0 });

/** Egg cycles a species takes (gSpeciesInfo.eggCycles). */
export const eggCycles = (species, dex) => Math.floor((dex.getEntry(species)?.base_egg_steps ?? 5120) / 256);

/**
 * An egg of a species, as a gift (CreateEgg): random IVs, its own moves.
 * @param {number|string} species
 * @param {{dex: object, ot?: {tid:number, sid:number}, rng?: () => number}} opts - and any stored field to set
 * @returns {object|null} null for a species the world doesn't have
 */
export function createEgg(species, { dex, ot, rng = Math.random, ...fields }) {
  const id = dex.resolve(species);
  if (id == null || !dex.has(id)) return null;
  const mon = buildStoredMon(id, EGG_HATCH_LEVEL, { dex, game: dex.game, ot, rng, ball: 'poke_ball', ...fields });
  const entry = dex.getEntry(id);
  return {
    ...mon,
    exp: expForLevel(entry.growth, EGG_HATCH_LEVEL),
    friendship: eggCycles(id, dex),
    metLevel: 0,
    isEgg: true,
  };
}

/**
 * The egg two Pokémon had (_GiveEggFromDaycare): the species, moves and three IVs come from them.
 * @param {object[]} parents - the two Pokémon in the Day Care
 * @param {number} offspring - what `offspringRoll` gave when the egg was made: the low half of its personality
 * @param {{dex: object, ot?: {tid:number, sid:number}, rng?: () => number}} opts - and any stored field to set
 * @returns {object}
 */
export function breedEgg(parents, offspring, { dex, ot, rng = Math.random, ...fields }) {
  const int = n => Math.floor(rng() * n);
  const { species, mother, father } = eggOf(parents, offspring, dex);
  const personality = ((int(0x10000) << 16) | (offspring & 0xFFFF)) >>> 0;
  const egg = createEgg(species, { dex, ot, rng, personality, ...fields });
  const stats = [...STORED_STAT_KEYS];
  for (let i = 0; i < INHERITED_IVS; i++) {
    const [stat] = stats.splice(int(stats.length), 1);
    const iv = parents[int(parents.length)].ivs?.[stat];
    if (iv != null) egg.ivs[stat] = iv;
  }
  egg.moves = eggMoveset(species, father, mother, dex).map(id => fullPp(id, dex.generation));
  return egg;
}

/** The roll that makes an egg (_TriggerPendingDaycareEgg): 1–0xFFFE, so 0 can mean "no egg". */
export const offspringRoll = (rng = Math.random) => (Math.floor(rng() * 0x10000) % 0xFFFE) + 1;

/** Whether this check gives an egg, at a compatibility score. */
export const eggAppears = (score, rng = Math.random) => score > Math.floor((Math.floor(rng() * 0x10000) * 100) / 0xFFFF);

/**
 * The Pokémon that comes out of an egg (AddHatchedMonToParty).
 * @param {object} egg
 * @param {{metLocation?: string|null, otName?: string|null, generation?: number|object}} [opts]
 * @returns {object}
 */
export function hatchEgg(egg, { metLocation = null, otName = null, generation = 3 } = {}) {
  const { isEgg: _isEgg, hp: _hp, status: _status, nickname: _nickname, ...mon } = egg;
  return {
    ...mon,
    friendship: HATCHED_FRIENDSHIP,
    metLevel: 0,
    ...(metLocation ? { metLocation } : {}),
    ...(otName ? { otName } : {}),
    moves: (egg.moves ?? []).map(m => fullPp(m.id, generation)),
  };
}

/** A Pokémon as the Day Care takes it in (StorePokemonInDaycare): its PP is restored. */
export function boardMon(mon, generation = 3) {
  return {
    ...mon,
    moves: (mon.moves ?? []).map(m => ({ ...m, pp: maxPp(getMoveDef(m.id, generation)?.pp ?? m.pp, m.ppUps ?? 0, generation) })),
  };
}

const growthOf = (mon, dex) => dex.getEntry(mon.species).growth;
const expOf = (mon, dex) => mon.exp ?? expForLevel(growthOf(mon, dex), mon.level);

/**
 * Levels a boarded Pokémon has gained: 1 EXP a step.
 * @param {object} mon
 * @param {number} steps
 * @param {object} dex
 * @param {number} [maxLevel=100] - the world's level cap
 */
export function daycareLevels(mon, steps, dex, maxLevel = 100) {
  if (mon.level >= maxLevel) return 0;
  const growth = growthOf(mon, dex);
  return Math.max(0, Math.min(maxLevel, levelForExp(growth, capExp(growth, expOf(mon, dex) + steps))) - mon.level);
}

/** What the Day Care charges: ¥100 and ¥100 a level (GetDaycareCostForSelectedMon). */
export const daycareCost = (levels) => 100 + 100 * levels;

/**
 * A Pokémon as the Day Care gives it back (TakeSelectedPokemonFromDaycare): its EXP and levels, with the moves of the
 * levels it passed (each pushes the first out when it knows four). It doesn't evolve. It comes back healthy.
 * @returns {object}
 */
export function collectMon(mon, steps, dex, maxLevel = 100) {
  const { hp: _hp, status: _status, ...out } = { ...mon, moves: [...(mon.moves ?? [])] };
  if (mon.level >= maxLevel) return out;
  const growth = growthOf(mon, dex);
  const levels = daycareLevels(mon, steps, dex, maxLevel);
  out.exp = Math.min(expOf(mon, dex) + steps, expForLevel(growth, maxLevel));
  for (let i = 0; i < levels; i++) {
    out.level += 1;
    for (const id of dex.getLevelUpMoves(mon.species, out.level)) {
      if (out.moves.some(m => m.id === id)) continue;
      if (out.moves.length >= MAX_MOVES) out.moves.shift();
      out.moves.push(fullPp(id, dex.generation));
    }
  }
  return out;
}
