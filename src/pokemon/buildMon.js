/**
 * Wild / trainer / gift Pokémon spec builder.
 *
 * Minimum call: `buildMon(species, level)`.
 * Every output field can be overridden via the third argument. A handful of
 * generation hints (`rng`, `movesMode`, `movePool`, `learnsets`, `ot`, `shiny`,
 * `generation`, `features`, `trainer`) are read from the overrides object but stripped from the output.
 *
 * Gen 3+ Pokémon are built personality-first, as pokeemerald's CreateMon does:
 * nature, gender, ability slot and shininess come from the personality and the
 * OT's IDs (personality.js). The output still uses character's old field names
 * (`heldItem`, `ability: {name}`, `moves: [{name, pp: {max, current}}]`,
 * `isShiny`); `normalizeMon` turns it into the stored shape (docs/StoredMon.md).
 *
 * Returns null when `species` can't be resolved.
 */

import { NATURES } from './natures/definitions';
import { STATS } from '../stats';
import { GENDERS } from '../genders';
import * as GAMES from '../games';
import { Pokedex } from '../pokedex/pokedex.js';
import * as Moves from '../moves';
import { STATUS as STATUS_CATEGORY } from '../moves/definitions.js';
import { normalizeMoveKey, MOVE_NAME_ALIASES } from '../moves/moveDefs.js';
import { FRLG_LEARNSETS } from '../learnsets/frlg.js';
import { getLevelUpLearnset } from '../learnsets/levelUp/index.js';
import { generationForGame } from '../pokedex/utilities/games.js';
import { genNumber } from '../mechanics/util.js';
import { feature, withFeatures } from '../mechanics/features.js';
import {
  solvePersonality, natureFromPersonality, genderFromPersonality, abilitySlotFromPersonality, isShiny, shinyValue,
  shinyThreshold,
} from './personality.js';
import { normalizeMon } from './storedMon.js';
import { createDex } from '../dex/dex.js';
import { femaleFormEntry, GENDER_FORM_RATIO } from '../pokedex/battleSpecies.js';

export const STAT_KEYS = [
  STATS.HP, STATS.ATTACK, STATS.DEFENSE,
  STATS.SPECIAL_ATTACK, STATS.SPECIAL_DEFENSE, STATS.SPEED,
];

export const NATURE_LIST = Object.values(NATURES);

const _dexCache      = new Map();
const _movePoolCache = new Map();
const _movePPCache   = new Map();

function getDex(game) {
  if (!_dexCache.has(game)) _dexCache.set(game, new Pokedex(game));
  return _dexCache.get(game);
}

export function buildMovePool(game) {
  if (!_movePoolCache.has(game)) {
    _movePoolCache.set(
      game,
      Moves.getMovesByGameId(game).filter(
        m => m.pp > 0 && (m.power !== null || m.category === STATUS_CATEGORY)
      )
    );
  }
  return _movePoolCache.get(game);
}

/**
 * Max PP of a move in a game, looked up by name (case, spaces and hyphens
 * ignored; old spellings such as 'Faint Attack' go through MOVE_NAME_ALIASES). Uses the game's full move list, so moves that `buildMovePool`
 * leaves out (fixed or variable damage, such as Sonic Boom or Magnitude)
 * still get their real PP.
 * @param {string} name - move name, e.g. 'Sonic Boom' or 'sonic boom'
 * @param {string} game - a GAMES value
 * @returns {number|null} max PP, or null when the game has no such move
 */
export function getMoveMaxPP(name, game) {
  if (!_movePPCache.has(game)) {
    _movePPCache.set(game, new Map(Moves.getMovesByGameId(game).map(m => [normalizeMoveKey(m.name), m.pp])));
  }
  const byKey = _movePPCache.get(game);
  const key = normalizeMoveKey(name);
  return byKey.get(key) ?? byKey.get(MOVE_NAME_ALIASES[key]) ?? null;
}

/**
 * The game, generation and rules a buildMon call works in, from its overrides: `dex` (or a dex on the
 * `generation` object), `game`, `generation` and `features`. `learnGen` is the generation the level-up
 * learnset is read with: it carries the dex when there is one.
 */
function buildRules(overrides) {
  const { generation: generationOpt, features: featuresOpt, dex: dexOpt } = overrides;
  const onGen = typeof generationOpt === 'object' ? generationOpt?.dex : null;
  const dex = dexOpt ? createDex(dexOpt) : onGen ? createDex(onGen) : null;
  const game = overrides.game ?? dex?.game ?? GAMES.POKEMON_RED;
  const gen  = genNumber(generationOpt ?? dex?.generation ?? generationForGame(game));
  const baseFeatures = typeof generationOpt === 'object' ? generationOpt?.features : null;
  const rules = featuresOpt
    ? withFeatures(gen, { ...baseFeatures, ...featuresOpt }, dex ?? undefined)
    : dex && !onGen ? withFeatures(gen, baseFeatures ?? {}, dex)
      : (generationOpt ?? gen);
  return { dex, game, gen, rules, learnGen: dex ? rules : gen };
}

function coerceRng(rng) {
  if (!rng) return Math.random;
  if (typeof rng === 'function') return rng;
  if (typeof rng.nextFloat === 'function') return () => rng.nextFloat();
  return Math.random;
}

function pick(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

function pickUnique(arr, n, rng) {
  return [...arr].sort(() => rng() - 0.5).slice(0, Math.min(n, arr.length));
}

function isDamaging(move) {
  return move.category !== STATUS_CATEGORY;
}

function pickUniqueWithDamaging(pool, n, rng) {
  const damagingPool = pool.filter(isDamaging);
  if (n <= 0 || !damagingPool.length) return pickUnique(pool, n, rng);

  const guaranteed = pick(damagingPool, rng);
  const rest = pool.filter(m => m.name !== guaranteed.name);
  const others = pickUnique(rest, n - 1, rng);
  return [guaranteed, ...others];
}

/**
 * Resolve a species identifier to `{ id (natDex), name, entry }`. Accepts
 * either the numeric nat-dex id or the species name (case-insensitive).
 * `entry` is the full pokedex entry — useful when the caller needs species-
 * level data such as a fixed `gender` or a `displayName`.
 * With a world dex (a Dex or DexSpec, docs/Dex.md) the species and entry come from it, the world's
 * changes and new species included; `game` is then ignored.
 */
/**
 * Pick a gender from a dex `gender` field. The field is a GENDERS value (fixed gender),
 * an array of `{ name, ratio }` (percent) to roll against, or empty/missing (random M/F).
 * @param {string|Array<{name:string, ratio:number}>|undefined} field
 * @param {function():number} rng - returns [0, 1)
 * @return {string} a GENDERS value
 */
export function rollGender(field, rng) {
  if (typeof field === 'string') return field;
  if (Array.isArray(field) && field.length) {
    const roll = rng() * 100;
    let acc = 0;
    for (const { name, ratio } of field) {
      acc += ratio;
      if (roll < acc) return name;
    }
    return field[field.length - 1].name;
  }
  return pick([GENDERS.MALE, GENDERS.FEMALE], rng);
}

export function resolveSpecies(species, game = GAMES.POKEMON_RED, worldDex = null) {
  if (worldDex) {
    const wd = createDex(worldDex);
    const entry = wd.getEntry(species);
    if (entry) return { id: entry.nat_dex_id, name: entry.species, entry };
    return { id: null, name: typeof species === 'string' ? species : null, entry: null };
  }
  const dex = getDex(game);
  if (typeof species === 'number') {
    const entry = Object.values(dex.pokedex).find(p => p.nat_dex_id === species);
    return { id: entry ? species : null, name: entry?.species ?? null, entry: entry ?? null };
  }
  if (typeof species === 'string') {
    const lower = species.toLowerCase();
    const entry = Object.values(dex.pokedex).find(p => p.species?.toLowerCase() === lower);
    return { id: entry?.nat_dex_id ?? null, name: entry?.species ?? species, entry: entry ?? null };
  }
  return { id: null, name: null, entry: null };
}

const _movesByIdCache = new Map();

function movesById(game) {
  if (!_movesByIdCache.has(game)) {
    _movesByIdCache.set(game, new Map(Moves.getMovesByGameId(game).map(m => [m.id, m])));
  }
  return _movesByIdCache.get(game);
}

/**
 * The moves a Pokémon knows when it is generated at `level`, from the generation's decomp level-up learnset
 * (learnsets/levelUp): the learnset is walked in order up to `level`, skipping moves already known, and the oldest
 * move is dropped once four are known (pokeemerald GiveBoxMonInitialMoveset, pokecrystal FillMoves, pokered
 * WriteMonMoves). Gen 1's table starts with pokered's base_stats starting moves as level-1 entries.
 * @param {number} speciesId - National dex id
 * @param {number} level
 * @param {number|object} generation
 * @param {string} game - a GAMES value; picks the move data (names, PP) and FireRed's or LeafGreen's own learnsets
 * @returns {Array<{name: string, pp: {max: number, current: number}}>|null} null when there is no learnset to use
 */
export function buildMovesFromLevelUp(speciesId, level, generation, game) {
  const learnset = getLevelUpLearnset(speciesId, generation, game);
  const byId = movesById(game);
  const known = [];
  for (const [lvl, moveId] of learnset) {
    if (lvl > level || lvl === 0) continue; // level 0: learned only on evolving
    const move = byId.get(moveId);
    if (!move || known.includes(move)) continue;
    if (known.length === 4) known.shift();
    known.push(move);
  }
  return known.length ? known.map(m => ({ name: m.name, pp: { max: m.pp, current: m.pp } })) : null;
}

/**
 * Build a 4-move list from the species' level-up learnset at `level`,
 * returning the four most recently learned moves. Falls back to 4 random
 * moves from `pool` when the learnset is missing or empty.
 */
export function buildMovesFromLearnset(speciesName, level, pool, learnsets = FRLG_LEARNSETS, rng = Math.random) {
  const learnset = learnsets[speciesName?.toUpperCase()];
  if (!learnset?.length) {
    return pickUnique(pool, 4, rng).map(m => ({ name: m.name, pp: { max: m.pp, current: m.pp } }));
  }
  const selected = learnset.filter(([lvl]) => lvl <= level).slice(-4);
  const ppByName = Object.fromEntries(pool.map(m => [m.name, m.pp]));
  return selected.map(([, name]) => {
    const pp = ppByName[name] ?? 5;
    return { name, pp: { max: pp, current: pp } };
  });
}

/** Gen 2 DVs that make a Pokémon shiny (pokecrystal CheckShininess), Attack chosen from the shiny set. */
function shinyDvs(rng) {
  const attack = pick([2, 3, 6, 7, 10, 11, 14, 15], rng);
  return {
    [STATS.HP]: 0, [STATS.ATTACK]: attack, [STATS.DEFENSE]: 10,
    [STATS.SPECIAL_ATTACK]: 10, [STATS.SPECIAL_DEFENSE]: 10, [STATS.SPEED]: 10,
  };
}

/**
 * Build a Pokémon spec. `species` may be a nat-dex id or a species name.
 * Any output field can be supplied via `overrides` to skip the default roll.
 *
 * Generation-only hints (read from overrides, stripped from output):
 *   - `rng`        — function returning [0,1) OR an object with `nextFloat()`
 *   - `movesMode`  — 'learnset' (default), 'random', or '4random'
 *   - `movePool`   — pre-built pool (otherwise derived from `game`)
 *   - `learnsets`  — a learnset table by species name. Without one, the generation's decomp learnsets are used
 *                    (buildMovesFromLevelUp; FRLG_LEARNSETS only for a species they don't cover)
 *   - `maxIvs`     — when true, rolled IVs are all 31 (ignored if `ivs` override supplied)
 *   - `generation` — defaults to the generation of `game`; a `withFeatures` object carries battle features
 *   - `features`   — battle-feature overrides on top of the generation (`resolveFeatures`)
 *   - `trainer`    — true for a trainer's Pokémon: unless `shiny` is given, it is never shiny while the
 *                    `canTrainerMonBeShiny` battle feature is off (the default, as pokeemerald's OT_ID_RANDOM_NO_SHINY)
 *   - `ot`         — `{tid, sid}` of the original trainer. Wild and gift Pokémon take the player's; without it a
 *                    random OT is rolled (an in-game trade passes its own)
 *   - `shiny`      — true / false forces it (`isShiny` is the old name); omitted, the rule decides
 *   - `dex`        — a world dex (Dex or DexSpec, docs/Dex.md): species, entry and level-up moves come from it, and
 *                    `game` / the generation default to its. A `generation` object carrying a `dex` works too
 *
 * Gen 3+: `nature` and `gender` overrides are constraints on the personality (re-rolled until they match);
 * a `personality` override is used as is.
 *
 * @param {number|string} species
 * @param {number} level
 * @param {object} [overrides]
 * @returns {object|null} Plain mon spec, or null if species can't be resolved.
 */
export function buildMon(species, level, overrides = {}) {
  const {
    rng:        rngOpt,
    movesMode = 'learnset',
    movePool:   movePoolOpt,
    learnsets:  learnsetsOpt,
    maxIvs    = false,
    generation: generationOpt,
    features:   featuresOpt,
    trainer   = false,
    ot,
    shiny:      shinyOpt,
    isShiny:    isShinyOpt,
    dex:        _dexOpt,
    ...mon
  } = overrides;

  const rng  = coerceRng(rngOpt);
  const { dex, game, gen, rules, learnGen } = buildRules(overrides);
  const forceShiny = shinyOpt ?? isShinyOpt ?? (trainer && !feature(rules, 'canTrainerMonBeShiny') ? false : undefined);

  const { id, name: speciesName, entry: speciesEntry } = resolveSpecies(species, game, dex);
  if (id == null) return null;

  const pool = movePoolOpt ?? buildMovePool(game);

  const toMoveSlot = m => ({ name: m.name, pp: { max: m.pp, current: m.pp } });

  const rollMoves = () => {
    if (movesMode === '4random' || speciesName == null) {
      return pickUniqueWithDamaging(pool, 4, rng).map(toMoveSlot);
    }
    if (movesMode === 'random') {
      const learnset = dex && !learnsetsOpt
        ? dex.getLevelUpLearnset(id)
        : (learnsetsOpt ?? FRLG_LEARNSETS)[speciesName?.toUpperCase()];
      const count = learnset?.length
        ? Math.min(4, learnset.filter(([lvl]) => lvl <= level).length)
        : 4;
      return pickUniqueWithDamaging(pool, count || 1, rng).map(toMoveSlot);
    }
    if (learnsetsOpt == null) {
      const moves = buildMovesFromLevelUp(id, level, learnGen, game);
      if (moves) return moves;
    }
    return buildMovesFromLearnset(speciesName, level, pool, learnsetsOpt ?? FRLG_LEARNSETS, rng);
  };

  const rollIVs = () => Object.fromEntries(
    STAT_KEYS.map(s => [s, maxIvs ? 31 : Math.floor(rng() * 32)])
  );
  const rollEVs = () => Object.fromEntries(STAT_KEYS.map(s => [s, 0]));
  const rng16 = () => Math.floor(rng() * 0x10000) & 0xFFFF;

  const result = gen >= 3
    ? buildGen3Plus()
    : buildGen12();

  // Gen 3+: personality first (pokeemerald CreateBoxMon), then moves and IVs.
  function buildGen3Plus() {
    const tid = ot?.tid ?? mon.tid ?? rng16();
    const sid = ot?.sid ?? mon.sid ?? rng16();
    // A species whose females are a form of their own (Meowstic) rolls 50:50; a female takes the form's abilities.
    const femaleForm = femaleFormEntry(id, gen);
    const genderField = femaleForm ? GENDER_FORM_RATIO : speciesEntry?.gender;
    let personality = mon.personality;
    if (personality == null) {
      personality = solvePersonality({
        rng16, tid, sid, shiny: forceShiny, nature: mon.nature, gender: mon.gender, genderField, generation: rules,
      });
      // A stuck rng (tests) gives no match: take one roll and let the overrides stand.
      if (personality == null) {
        personality = ((rng16() << 16) | rng16()) >>> 0;
        if (forceShiny === true) personality = ((personality & 0xFFFF0000) | ((tid ^ sid ^ (personality >>> 16)) & 0xFFFF)) >>> 0;
        if (forceShiny === false && shinyValue(tid, sid, personality) < shinyThreshold(rules)) personality ^= 0x80000000;
        personality >>>= 0;
      }
    }
    const gender = mon.gender ?? genderFromPersonality(personality, genderField) ?? rollGender(genderField, rng);
    const abilityEntry = femaleForm && gender === GENDERS.FEMALE ? femaleForm : speciesEntry;
    const abilities = (abilityEntry?.abilities ?? []).filter(a => !a.hidden && !a.later);
    const slot = abilities.length > 1 ? abilitySlotFromPersonality(personality) : 0;
    const out = {
      game,
      pid:         mon.pid ?? 1,
      species:     id,
      level,
      personality,
      tid,
      sid,
      nature:      mon.nature ?? natureFromPersonality(personality),
      gender,
      ability:     mon.ability ?? { name: abilities[slot]?.name ?? 'none' },
      moves:       mon.moves ?? rollMoves(),
      ivs:         mon.ivs ?? rollIVs(),
      evs:         mon.evs ?? rollEVs(),
    };
    out.isShiny = isShiny(out, rules);
    return out;
  }

  // Gen 1/2: no personality. Gen 2 shininess comes from the DVs.
  function buildGen12() {
    const out = {
      game,
      pid:     mon.pid     ?? 1,
      species: id,
      level,
      nature:  mon.nature  ?? pick(NATURE_LIST, rng).name,
      gender:  null,
      ability: mon.ability ?? { name: 'none' },
      moves:   mon.moves   ?? rollMoves(),
      ivs:     mon.ivs     ?? (gen === 2 && forceShiny === true ? shinyDvs(rng) : rollIVs()),
      evs:     mon.evs     ?? rollEVs(),
    };
    if (gen === 2 && forceShiny === false && !mon.ivs && isShiny(out, 2)) {
      out.ivs = { ...out.ivs, [STATS.DEFENSE]: (Math.min(15, out.ivs[STATS.DEFENSE]) + 1) % 16 };
    }
    // Caller override > species gender data (fixed, or rolled by ratio) > random M/F.
    out.gender = mon.gender ?? rollGender(speciesEntry?.gender, rng);
    out.isShiny = isShiny(out, rules);
    return out;
  }

  result.friendship = mon.friendship ?? 70;
  // Pokérus is caught after battles (mechanics/pokerus.js), never rolled on a new Pokémon.
  result.pokerus = mon.pokerus ?? null;

  // Optional fields — only emit when provided.
  if (mon.heldItem) result.heldItem = mon.heldItem;
  if (mon.nickname) result.nickname = mon.nickname;

  // Pass through any additional unknown fields so callers can smuggle extras
  // (exp, currentHp, originalTrainer, trainerId, form, etc.).
  for (const k of Object.keys(mon)) {
    if (k in result) continue;
    if (k === 'heldItem' || k === 'nickname') continue;
    result[k] = mon[k];
  }

  return result;
}

/**
 * `buildMon` in the stored shape (`StoredMon`, docs/StoredMon.md): what character keeps in its party and battle
 * takes as a MonSpec. Same arguments as `buildMon`. `game` is kept on the result (it picks the generation later).
 *
 * @param {number|string} species
 * @param {number} level
 * @param {object} [overrides]
 * @returns {import('./storedMon.js').StoredMon|null}
 */
export function buildStoredMon(species, level, overrides = {}) {
  const mon = buildMon(species, level, overrides);
  const generation = overrides.dex ? buildRules(overrides).rules : overrides.generation ?? undefined;
  return mon && normalizeMon(mon, { generation });
}
