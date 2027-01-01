/**
 * The stored Pokémon: the one shape character keeps in its party (and later its box), battle accepts as a
 * MonSpec and returns in `result.party` / `result.catches`. See docs/StoredMon.md and
 * character/docs/BattleWiring.md.
 */
import { STATS } from '../stats';
import { GENDERS } from '../genders';
import { getMoveDef } from '../moves/moveDefs.js';
import { genNumber } from '../mechanics/util.js';
import { generationForGame } from '../pokedex/utilities/games.js';
import { getBattleSpecies } from '../pokedex/battleSpecies.js';
import { solvePersonality, natureFromPersonality, genderFromPersonality } from './personality.js';

/**
 * Pokérus: strain (1–15) and days left (0–4). `days > 0` infected; `days === 0` cured (still doubles EVs).
 * `null` = never had it. pokeemerald keeps both in one byte: strain high nibble, days low nibble.
 * @typedef {{strain:number, days:number}} Pokerus
 */

/**
 * A move slot: data move id, current PP and PP Ups applied (0–3). Max PP comes from `maxPp`.
 * @typedef {{id:number, pp:number, ppUps:number}} StoredMove
 */

/**
 * The stored Pokémon. Shininess is not stored: `isShiny(mon, generation)` works it out.
 * @typedef {object} StoredMon
 * @property {number} pid - character's identity for the Pokémon (battle passes it through)
 * @property {number} species - national dex id
 * @property {string} [forme] - which of its species' formes it is ('ATTACK', dex/formeLookup.js); unset = the plain one
 * @property {number} level
 * @property {number} [exp]
 * @property {string} [nickname]
 * @property {number} [personality] - 32-bit; Gen 3+ nature, gender, ability slot and shininess come from it
 * @property {number} [tid] - original trainer's public ID (16-bit)
 * @property {number} [sid] - original trainer's secret ID (16-bit)
 * @property {string|null} nature - NATURES name (Gen 3+: `personality % 25`)
 * @property {string|null} gender - GENDERS value
 * @property {string|null} ability - ability name (upper snake), null before Gen 3
 * @property {0|1|'hidden'} [abilitySlot] - the slot of its species' abilities its own is in, set when it evolves
 * @property {string|null} [item] - held item id
 * @property {number} [hp] - current HP; unset = full
 * @property {string|null} [status]
 * @property {StoredMove[]} moves
 * @property {{hp:number, attack:number, defense:number, spAttack:number, spDefense:number, speed:number}} ivs -
 *   Gen 1/2: DVs (0–15)
 * @property {{hp:number, attack:number, defense:number, spAttack:number, spDefense:number, speed:number,
 *   special?:number}} evs - Gen 1/2: stat exp (0–65535), Special in `special`
 * @property {Pokerus|null} pokerus
 * @property {number} friendship - for an egg, the egg cycles left
 * @property {boolean} [isEgg]
 * @property {string} [ball] - ball item id it was caught in
 * @property {number} [metLevel] - the level it was caught or received at; 0 = hatched, or an egg
 * @property {string} [metLocation] - the place name it was met at ('ROUTE 1')
 * @property {string} [otName] - its original trainer's name
 */

/** Stored stat keys, in STATS order. */
export const STORED_STAT_KEYS = Object.freeze(['hp', 'attack', 'defense', 'spAttack', 'spDefense', 'speed']);

const FROM_STATS = {
  [STATS.HP]: 'hp', [STATS.ATTACK]: 'attack', [STATS.DEFENSE]: 'defense',
  [STATS.SPECIAL_ATTACK]: 'spAttack', [STATS.SPECIAL_DEFENSE]: 'spDefense', [STATS.SPEED]: 'speed',
};

/** Default friendship (most species' base friendship). */
export const DEFAULT_FRIENDSHIP = 70;

/**
 * A stat block keyed by STATS ('ATTACK') or stored keys ('attack') → stored keys. A Gen 1/2 `special` is kept.
 * @param {object|undefined} block
 * @param {number} [fallback=0]
 * @returns {object}
 */
export function toStoredStats(block, fallback = 0) {
  const out = {};
  for (const [legacy, key] of Object.entries(FROM_STATS)) out[key] = block?.[key] ?? block?.[legacy] ?? fallback;
  const special = block?.special ?? block?.SPECIAL;
  if (special !== undefined) out.special = special;
  return out;
}

/**
 * Max PP with PP Ups.
 * - Gen 3+ (pokeemerald CalculatePPWithBonus): base + base·ups/5, rounded down.
 * - Gen 1/2 (pokecrystal ComputeMaxPP): each PP Up adds base/5, but no more than 7, so 40 PP tops out at 61.
 * @param {number} basePp
 * @param {number} ppUps - 0–3
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function maxPp(basePp, ppUps, generation = 3) {
  const ups = Math.max(0, Math.min(3, ppUps | 0));
  if (genNumber(generation) <= 2) return basePp + Math.min(7, Math.floor(basePp / 5)) * ups;
  return basePp + Math.floor((basePp * ups) / 5);
}

/**
 * PP Ups that give a max PP (an old `pp.max`), 0 when none does.
 * @param {number} basePp
 * @param {number} max
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function ppUpsFromMax(basePp, max, generation = 3) {
  for (let ups = 3; ups > 0; ups--) if (maxPp(basePp, ups, generation) === max) return ups;
  return 0;
}

/**
 * A move slot in the stored shape. Accepts `{id, pp, ppUps}`, the old `{name, pp: {max, current}}`, or a bare
 * id or name. Unknown moves keep their name as `id` so nothing is lost.
 * @param {object|number|string} move
 * @param {number|object} generation
 * @returns {StoredMove}
 */
export function toStoredMove(move, generation) {
  const m = typeof move === 'object' && move !== null ? move : { id: move };
  const def = getMoveDef(m.id ?? m.name, generation);
  if (!def) return { id: m.id ?? m.name, pp: typeof m.pp === 'number' ? m.pp : (m.pp?.current ?? 0), ppUps: m.ppUps ?? 0 };
  let ppUps = m.ppUps;
  if (ppUps == null) ppUps = typeof m.pp === 'object' && m.pp?.max != null ? ppUpsFromMax(def.pp, m.pp.max, generation) : 0;
  const max = maxPp(def.pp, ppUps, generation);
  const current = typeof m.pp === 'number' ? m.pp : (m.pp?.current ?? max);
  return { id: def.id, pp: Math.max(0, Math.min(max, current)), ppUps };
}

/**
 * Pokérus in the stored shape. `true` / `1` (old saves, debug code) become a fresh infection
 * (strain 1, 4 days); falsy becomes null.
 * @param {*} value
 * @returns {Pokerus|null}
 */
export function toStoredPokerus(value) {
  if (value && typeof value === 'object') {
    const strain = value.strain | 0;
    const days = Math.max(0, Math.min(15, value.days | 0));
    return strain > 0 || days > 0 ? { strain: strain || 1, days } : null;
  }
  return value ? { strain: 1, days: 4 } : null;
}

function upperGender(g) {
  if (g == null) return null;
  const u = String(g).toUpperCase();
  return GENDERS[u] ?? u;
}

const rand16 = rng => () => Math.floor(rng() * 0x10000) & 0xFFFF;

const LEGACY_KEYS = ['heldItem', 'currentHp', 'isShiny', 'shiny', 'generation'];

/**
 * Convert a Pokémon to the stored shape (old character party entries, `buildMon` output, battle specs).
 * Already-stored Pokémon come back unchanged in value. Fields this doesn't know are passed through.
 *
 * Old field → stored field: `heldItem` → `item`, `currentHp` (null = full) → `hp`, `ability: {name}` → `ability`,
 * `gender` upper-cased, moves → `{id, pp, ppUps}` (PP Ups worked back from `pp.max`), STATS-keyed `ivs` / `evs` →
 * stored keys, `pokerus: true` → `{strain, days}`, missing `friendship` → 70. `shiny` / `isShiny` are dropped.
 *
 * A Gen 3+ Pokémon without a personality gets one that keeps its nature, gender and old shiny flag, solved
 * against its OT IDs. A missing `sid` is the player's when `tid` is the player's, else random; a missing `tid`
 * is the player's.
 * @param {object} mon
 * @param {object} [opts]
 * @param {number|object} [opts.generation] - defaults to the generation of `mon.game`, else 3
 * @param {{tid:number, sid:number}} [opts.player] - the player's IDs
 * @param {function():number} [opts.rng=Math.random] - [0, 1)
 * @returns {StoredMon}
 */
export function normalizeMon(mon, { generation, player, rng = Math.random } = {}) {
  if (!mon) return mon;
  const gen = genNumber(generation ?? (mon.game ? generationForGame(mon.game) : 3));
  const out = {};
  for (const [k, v] of Object.entries(mon)) if (!LEGACY_KEYS.includes(k)) out[k] = v;

  if (!('item' in mon) && mon.heldItem !== undefined) out.item = mon.heldItem ?? null;
  if (!('hp' in mon) && mon.currentHp != null) out.hp = mon.currentHp;
  if (out.hp == null) delete out.hp;

  const ability = mon.ability && typeof mon.ability === 'object' ? mon.ability.name : mon.ability;
  out.ability = ability && String(ability).toLowerCase() !== 'none' ? String(ability).toUpperCase() : null;
  out.gender = upperGender(mon.gender);
  out.nature = mon.nature ?? null;
  out.moves = (mon.moves ?? []).map(m => toStoredMove(m, gen));
  out.ivs = toStoredStats(mon.ivs);
  out.evs = toStoredStats(mon.evs);
  out.pokerus = toStoredPokerus(mon.pokerus);
  out.friendship = mon.friendship ?? DEFAULT_FRIENDSHIP;

  if (gen >= 3 && mon.personality == null) {
    const r16 = rand16(rng);
    if (out.tid == null) out.tid = player?.tid ?? r16();
    if (out.sid == null) out.sid = player && out.tid === player.tid ? player.sid : r16();
    const species = getBattleSpecies(mon.species, { game: mon.game, generation: gen });
    const genderField = species?.gender;
    const wasShiny = !!(mon.shiny ?? mon.isShiny);
    const p = solvePersonality({
      rng16: r16, tid: out.tid, sid: out.sid, shiny: wasShiny,
      nature: out.nature ?? undefined, gender: out.gender ?? undefined, genderField, generation: generation ?? gen,
    });
    if (p != null) {
      out.personality = p;
      out.nature ??= natureFromPersonality(p);
      out.gender ??= genderFromPersonality(p, genderField);
    }
  }
  return out;
}
