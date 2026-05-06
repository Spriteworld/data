/**
 * Wild / trainer / gift Pokémon spec builder.
 *
 * Minimum call: `buildMon(species, level)`.
 * Every output field can be overridden via the third argument. A handful of
 * generation hints (`rng`, `movesMode`, `movePool`, `learnsets`) are read
 * from the overrides object but stripped from the output.
 *
 * Returns a plain object shaped to match what battle configs and party
 * state expect (pid/species/level/nature/gender/ability/moves/ivs/evs/...).
 * Returns null when `species` can't be resolved.
 */

import { NATURES } from './natures/definitions';
import { STATS } from '../stats';
import { GENDERS } from '../genders';
import * as GAMES from '../games';
import { Pokedex } from '../pokedex';
import * as Moves from '../moves';
import { FRLG_LEARNSETS } from '../learnsets/frlg.js';

export const STAT_KEYS = [
  STATS.HP, STATS.ATTACK, STATS.DEFENSE,
  STATS.SPECIAL_ATTACK, STATS.SPECIAL_DEFENSE, STATS.SPEED,
];

export const NATURE_LIST = Object.values(NATURES);

const _dexCache      = new Map();
const _movePoolCache = new Map();

function getDex(game) {
  if (!_dexCache.has(game)) _dexCache.set(game, new Pokedex(game));
  return _dexCache.get(game);
}

export function buildMovePool(game) {
  if (!_movePoolCache.has(game)) {
    _movePoolCache.set(
      game,
      Moves.getMovesByGameId(game).filter(
        m => m.pp > 0 && (m.power !== null || m.category === Moves.MOVE_CATEGORIES.STATUS)
      )
    );
  }
  return _movePoolCache.get(game);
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
  return move.category !== Moves.MOVE_CATEGORIES.STATUS;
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
 */
export function resolveSpecies(species, game = GAMES.POKEMON_RED) {
  const dex = getDex(game);
  if (typeof species === 'number') {
    const entry = Object.values(dex.pokedex).find(p => p.nat_dex_id === species);
    return { id: species, name: entry?.species ?? null, entry: entry ?? null };
  }
  if (typeof species === 'string') {
    const lower = species.toLowerCase();
    const entry = Object.values(dex.pokedex).find(p => p.species?.toLowerCase() === lower);
    return { id: entry?.nat_dex_id ?? null, name: entry?.species ?? species, entry: entry ?? null };
  }
  return { id: null, name: null, entry: null };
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

/**
 * Build a Pokémon spec. `species` may be a nat-dex id or a species name.
 * Any output field can be supplied via `overrides` to skip the default roll.
 *
 * Generation-only hints (read from overrides, stripped from output):
 *   - `rng`        — function returning [0,1) OR an object with `nextFloat()`
 *   - `movesMode`  — 'learnset' (default), 'random', or '4random'
 *   - `movePool`   — pre-built pool (otherwise derived from `game`)
 *   - `learnsets`  — learnset table (defaults to FRLG_LEARNSETS)
 *   - `maxIvs`     — when true, rolled IVs are all 31 (ignored if `ivs` override supplied)
 *
 * @param {number|string} species
 * @param {number} level
 * @param {object} [overrides]
 * @returns {object|null} Plain mon spec, or null if species can't be resolved.
 */
export function buildMon(species, level, overrides = {}) {
  const {
    rng:       rngOpt,
    movesMode = 'learnset',
    movePool:  movePoolOpt,
    learnsets = FRLG_LEARNSETS,
    maxIvs    = false,
    ...mon
  } = overrides;

  const rng  = coerceRng(rngOpt);
  const game = mon.game ?? GAMES.POKEMON_RED;

  const { id, name: speciesName, entry: speciesEntry } = resolveSpecies(species, game);
  if (id == null) return null;

  const pool = movePoolOpt ?? buildMovePool(game);

  const toMoveSlot = m => ({ name: m.name, pp: { max: m.pp, current: m.pp } });

  const rollMoves = () => {
    if (movesMode === '4random' || speciesName == null) {
      return pickUniqueWithDamaging(pool, 4, rng).map(toMoveSlot);
    }
    if (movesMode === 'random') {
      const learnset = learnsets[speciesName?.toUpperCase()];
      const count = learnset?.length
        ? Math.min(4, learnset.filter(([lvl]) => lvl <= level).length)
        : 4;
      return pickUniqueWithDamaging(pool, count || 1, rng).map(toMoveSlot);
    }
    return buildMovesFromLearnset(speciesName, level, pool, learnsets, rng);
  };

  const rollIVs = () => Object.fromEntries(
    STAT_KEYS.map(s => [s, maxIvs ? 31 : Math.floor(rng() * 32)])
  );
  const rollEVs = () => Object.fromEntries(STAT_KEYS.map(s => [s, 0]));

  const result = {
    game,
    pid:     mon.pid     ?? 1,
    species: id,
    level,
    nature:  mon.nature  ?? pick(NATURE_LIST, rng).name,
    // Caller override > species-fixed gender (e.g. NIDORAN_M is always MALE) > random.
    gender:  mon.gender  ?? speciesEntry?.gender ?? pick([GENDERS.MALE, GENDERS.FEMALE], rng),
    ability: mon.ability ?? { name: 'none' },
    moves:   mon.moves   ?? rollMoves(),
    ivs:     mon.ivs     ?? rollIVs(),
    evs:     mon.evs     ?? rollEVs(),
    isShiny: mon.isShiny ?? (rng() < 1 / 8192),
    pokerus: mon.pokerus ?? (rng() < 3 / 65536),
  };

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
