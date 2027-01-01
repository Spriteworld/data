/**
 * World dex: the species a game world has, with the world's own changes to their data, evolutions and
 * level-up learnsets, layered over the data package's tables. See docs/Dex.md.
 *
 *   const dex = createDex({
 *     game: GAMES.POKEMON_FIRE_RED,
 *     species: 'gen_1',
 *     pokemon: {
 *       HAUNTER: { evolutions: [{ method: 'LEVEL', value: 38, target: 'GENGAR' }] },
 *       PIKACHU: { types: ['ELECTRIC', 'STEEL'], learnsetAdd: [[20, 'Surf']] },
 *     },
 *   });
 *
 * A DexSpec is plain data (JSON-safe): the game keeps it in its game definition and hands the same spec to a
 * battle config (`dex`). `createDex` builds the Dex from it, once per spec object.
 *
 * A Dex rides on a generation object (`withFeatures(gen, features, dex)` → `{gen, features, dex}`); data's
 * species, evolution and learnset lookups (getBattleSpecies, getEvolutions, getLevelUpEvolution,
 * getLevelUpLearnset, getLevelUpMoves, buildMon) read it from there, so code that already passes its
 * generation object picks the world's changes up without changing.
 */
import { POKEMON_LEAF_GREEN } from '../games.js';
import { EVOLUTION_METHOD, Evolution } from '../evolution.js';
import { STATS } from '../stats.js';
import { genNumber } from '../mechanics/util.js';
import { feature } from '../mechanics/features.js';
import { GENERATION_RANGES } from '../pokedex/generations.js';
import { NATIONAL_DEXES } from '../pokedex/gameDexes.js';
import { generationForGame, dexForGame } from '../pokedex/utilities/games.js';
import { getPokedexByGeneration } from '../pokedex/utilities/getPokedexByGameId.js';
import { getBattleSpecies } from '../pokedex/battleSpecies.js';
import { getSpeciesDisplayName } from '../pokemon/utilities/getSpeciesDisplayName.js';
import { getEvolutions } from '../pokemon/evolutions/levelUpEvolution.js';
import { getLevelUpLearnset } from '../learnsets/levelUp/index.js';
import { getMachineLearnset } from '../learnsets/machines/index.js';
import { getTutorLearnset } from '../learnsets/tutors/index.js';
import { getEggMoves } from '../learnsets/eggMoves/index.js';
import { getMoveDef } from '../moves/moveDefs.js';
import { DEX_ENTRIES } from './dexEntries.js';
import { speciesFormes } from './formeLookup.js';

/**
 * @typedef {object} DexEvolution
 * @property {string} method - An EVOLUTION_METHOD value ('LEVEL', 'ITEM', 'FRIENDSHIP', 'TRADE', …)
 * @property {number|string|null} [value] - Level, item name, … as the method needs
 * @property {number|string} target - National dex id or species name of the evolved form
 */

/**
 * @typedef {object} SpeciesOverride
 * @property {number|string} [copyOf]   - Species to start from (required for a species id the data doesn't have)
 * @property {string}   [name]          - Species key, lowercase ('pikachu'); a new species needs one
 * @property {string}   [displayName]   - Name shown in menus
 * @property {string[]} [types]
 * @property {{hp?:number, attack?:number, defense?:number, spAttack?:number, spDefense?:number, speed?:number}} [baseStats]
 *   Merged over the base species' stats
 * @property {string[]} [abilities]     - Ability names, upper snake ('STATIC'); replaces the list
 * @property {string}   [growth]        - A GROWTH value
 * @property {number}   [catchRate]
 * @property {number}   [baseExp]
 * @property {{hp?:number, attack?:number, defense?:number, spAttack?:number, spDefense?:number, speed?:number}} [evYield]
 * @property {string|Array<{name:string, ratio:number}>} [gender] - A GENDERS value (fixed) or ratios
 * @property {string}   [category]      - Its Pokédex category without 'POKéMON' ('SEED')
 * @property {string}   [dexText]       - Its Pokédex description
 * @property {DexEvolution[]} [evolutions]      - Replaces the species' evolutions; [] = doesn't evolve
 * @property {DexEvolution[]} [evolutionsAdd]   - Added after the species' evolutions
 * @property {Array<[number, number|string]>} [learnset] - Replaces the level-up learnset: [[level, move], …]
 * @property {Array<[number, number|string]>} [learnsetAdd] - Added to the learnset (kept in level order)
 * @property {Array<number|string>} [learnsetRemove] - Moves taken out of the learnset
 */

/**
 * @typedef {object} DexSpec
 * @property {string}  [id]        - Name for messages
 * @property {string}  [game]      - A GAMES value: base species data and the regional dex. Default FireRed
 * @property {number}  [generation] - Base generation of evolutions, learnsets and battle data. Default the game's
 * @property {'national'|'game'|string|[number,number]|Array<number|string>} [species='national']
 *   Species the world has. 'national': every species up to the generation; 'game': the game's regional dex;
 *   'gen_N': the species introduced in generation N; [min, max]: a national id range; a list of ids / names.
 *   Species added in `pokemon` with `copyOf` always belong.
 * @property {boolean} [laterAbilities] - Gen 3 and 4: species also have the second and hidden ability later games gave
 *   them, marked `later` (buildStoredMon never gives one of those)
 * @property {Array<number|string>} [regional] - Regional dex order; members not in it follow by national id
 * @property {Object.<string, SpeciesOverride>} [pokemon] - Keyed by national dex id or species name
 */

const STAT_FIELDS = [
  [STATS.HP, 'hp'], [STATS.ATTACK, 'attack'], [STATS.DEFENSE, 'defense'],
  [STATS.SPECIAL_ATTACK, 'spAttack'], [STATS.SPECIAL_DEFENSE, 'spDefense'], [STATS.SPEED, 'speed'],
];
const METHODS = new Set(Object.values(EVOLUTION_METHOD));
const keyOf = v => String(v).replace(/♀/g, 'F').replace(/♂/g, 'M').replace(/['’.\s\-_]/g, '').toUpperCase();
const isIdKey = k => typeof k === 'number' || /^\d+$/.test(String(k));
const maxNatId = gen => GENERATION_RANGES[Math.min(9, Math.max(1, gen))].max;

const isBlank = v => v == null || v === '' || (Array.isArray(v) && !v.length);

/**
 * Raw dex entries (data/src/pokedex files) by national id: the game's dex first, then its generation's national one
 * (FireRed's Johto Pokémon are Generation 3's, with their abilities), a field that has none (gen_8 is types, stats and abilities)
 * from the generation before; then later generations' species.
 */
function rawIndex(game, gen) {
  const byId = new Map();
  const add = list => { for (const e of list) if (e?.nat_dex_id && !byId.has(e.nat_dex_id)) byId.set(e.nat_dex_id, e); };
  add(Object.values(dexForGame(game) ?? {}));
  const national = new Map();
  for (let g = genNumber(gen); g >= 1; g--) {
    for (const e of Object.values(NATIONAL_DEXES[g])) {
      const entry = national.get(e.nat_dex_id);
      if (!entry) national.set(e.nat_dex_id, { form: '', ...e });
      else for (const k of Object.keys(e)) if (isBlank(entry[k])) entry[k] = e[k];
    }
  }
  add(national.values());
  for (let g = 1; g <= 9; g++) add(getPokedexByGeneration(g));
  return byId;
}

/** The dexes that have hidden abilities, the nearest to Generation 3 first. */
const LATER_DEXES = [5, 6, 7];

/**
 * An entry's abilities with those Generations 5 to 7 gave the species besides: a second one where it has one, and a
 * hidden one. The added ones are marked `later`.
 * @param {{hidden: boolean, name: string}[]} own
 * @param {number} id - national id
 */
function withLaterAbilities(own, id) {
  const abilities = own.filter(a => a?.name);
  if (!abilities.length) return own;
  const lists = LATER_DEXES.map(g => NATIONAL_DEXES[g]).map(dex => (
    Object.values(dex).find(e => e.nat_dex_id === id && !e.form)?.abilities ?? []));
  const add = (hidden, from) => {
    const found = from.flat().find(a => !!a.hidden === hidden && !abilities.some(o => o.name === a.name));
    if (found) abilities.push({ hidden, name: found.name, later: true });
  };
  if (abilities.filter(a => !a.hidden).length < 2) add(false, lists.filter(l => l.filter(a => !a.hidden).length > 1));
  if (!abilities.some(a => a.hidden)) add(true, lists);
  return abilities;
}

const cache = new WeakMap();

/**
 * Build (or fetch the cached) Dex for a spec. A Dex passes through.
 * @param {DexSpec|Dex} spec
 * @returns {Dex}
 */
export function createDex(spec = {}) {
  if (spec instanceof Dex) return spec;
  if (spec === null || typeof spec !== 'object' || Array.isArray(spec)) throw new Error('A dex spec must be an object');
  if (!cache.has(spec)) cache.set(spec, new Dex(spec));
  return cache.get(spec);
}

export class Dex {
  /** @param {DexSpec} spec */
  constructor(spec) {
    /** The spec it was built from (what a battle config carries; toJSON returns it). */
    this.spec = spec;
    this.id = spec.id ?? spec.game ?? 'dex';
    this.game = spec.game ?? 'POKEMON FIRE';
    this.generation = spec.generation ?? generationForGame(this.game);
    this._raw = rawIndex(this.game, this.generation);
    this._battle = new Map();
    this._evos = new Map();
    this._learnsets = new Map();

    // Names → ids (base data, then the world's new species).
    this._names = new Map();
    for (const [id, e] of this._raw) {
      if (e.species && !this._names.has(keyOf(e.species))) this._names.set(keyOf(e.species), id);
    }

    // Overrides by id. A new id needs copyOf and a name.
    this._over = new Map();
    for (const [k, o] of Object.entries(spec.pokemon ?? {})) {
      if (!o || typeof o !== 'object') throw new Error(`${this._where(k)}: must be an object`);
      let id;
      if (isIdKey(k)) id = Number(k);
      else {
        id = this._names.get(keyOf(k));
        if (id == null) throw new Error(`${this._where(k)}: unknown species (give it a national id key and copyOf)`);
      }
      const known = this._raw.has(id);
      if (!known && o.copyOf == null) throw new Error(`${this._where(k)}: species ${id} isn't in the data; give copyOf`);
      if (!known && !o.name) throw new Error(`${this._where(k)}: a new species needs a name`);
      this._over.set(id, { ...o, _key: k });
      if (o.name) this._names.set(keyOf(o.name), id);
    }
    for (const [id, o] of this._over) {
      if (o.copyOf != null) {
        const from = this._baseId(o.copyOf);
        if (from == null) throw new Error(`${this._where(o._key)}: copyOf ${JSON.stringify(o.copyOf)} is unknown`);
        if (from === id) throw new Error(`${this._where(o._key)}: copyOf names itself`);
        o._from = from;
      }
    }

    this._members = this._memberSet(spec.species ?? 'national');
    this._order = this._orderList(spec.regional);
    this._regional = new Map(this._order.map((id, i) => [id, i + 1]));
    this._validate();
  }

  // ─── Species ───────────────────────────────────────────────────────────────

  /**
   * National dex id for an id or species name (any species the data or the world knows), or null.
   * @param {number|string} idOrName
   * @returns {number|null}
   */
  resolve(idOrName) {
    if (typeof idOrName === 'number') return this._raw.has(idOrName) || this._over.has(idOrName) ? idOrName : null;
    if (typeof idOrName === 'string' && idOrName) {
      if (/^\d+$/.test(idOrName)) return this.resolve(Number(idOrName));
      return this._names.get(keyOf(idOrName)) ?? null;
    }
    return null;
  }

  /** Whether the world has the species. */
  has(idOrName) {
    const id = this.resolve(idOrName);
    return id != null && this._members.has(id);
  }

  /** The world's species in regional dex order (dex entries). */
  list() {
    return this._order.map(id => this.getEntry(id));
  }

  /** National ids of the world's species, regional order. */
  ids() {
    return [...this._order];
  }

  /** 1-based number in the world's dex order (ids()), or null when the world doesn't have the species. */
  regionalNumber(idOrName) {
    return this._regional.get(this.resolve(idOrName)) ?? null;
  }

  /**
   * National ids of the regional Pokédex (the one a game shows before the National Dex): the spec's
   * `regional` list when it has one, otherwise the game's own dex (FireRed: the 151 Kanto species) followed
   * by the world's new species; members only, in that order.
   * @returns {number[]}
   */
  regionalIds() {
    if (!this._regionalIds) {
      if (this.spec.regional?.length) this._regionalIds = this._order.slice(0, new Set(this.spec.regional.map(s => this.resolve(s))).size);
      else {
        const own = Object.values(dexForGame(this.game) ?? {}).map(e => e.nat_dex_id);
        const added = [...this._over].filter(([, o]) => o._from != null).map(([id]) => id);
        this._regionalIds = [...new Set([...own, ...added])].filter(id => this._members.has(id));
      }
    }
    return [...this._regionalIds];
  }

  /**
   * The dex entry (the data's dex-file shape: nat_dex_id, species, types, base_stats, abilities, growth, …)
   * with the world's changes. Any species the data knows has one, member or not; null otherwise.
   * @param {number|string} idOrName
   * @returns {object|null}
   */
  getEntry(idOrName) {
    const id = this.resolve(idOrName);
    if (id == null) return null;
    if (!this._entries) this._entries = new Map();
    if (this._entries.has(id)) return this._entries.get(id);
    const o = this._over.get(id);
    const from = o?._from != null ? this.getEntry(o._from) : this._raw.get(id);
    const e = { ...from, nat_dex_id: id };
    if (this.spec.laterAbilities && o?._from == null && [3, 4].includes(genNumber(this.generation))) {
      e.abilities = withLaterAbilities(e.abilities ?? [], id);
    }
    if (o) {
      if (o.name) e.species = String(o.name).toLowerCase();
      if (o.displayName) e.displayName = o.displayName;
      else if (o.name && from?.displayName) delete e.displayName;
      if (o.types) e.types = [...o.types];
      if (o.baseStats) {
        e.base_stats = { ...from?.base_stats };
        for (const [k, f] of STAT_FIELDS) if (o.baseStats[f] != null) e.base_stats[k] = o.baseStats[f];
      }
      if (o.abilities) e.abilities = o.abilities.map(a => (typeof a === 'string' ? { hidden: false, name: a } : { ...a }));
      if (o.growth) e.growth = o.growth;
      if (o.catchRate != null) e.capture_rate = o.catchRate;
      if (o.baseExp != null) e.base_exp_yield = o.baseExp;
      if (o.gender != null) e.gender = o.gender;
      if (o.evYield) {
        e.effort_yield = STAT_FIELDS.filter(([, f]) => o.evYield[f]).map(([k, f]) => ({ type: [k], value: o.evYield[f] }));
      }
      if (o._from != null) e.id = id;
    }
    this._entries.set(id, e);
    return e;
  }

  /**
   * The species' Pokédex texts in this world: its category ('SEED'), its description (LeafGreen's own on that game)
   * and the size-comparison figures (see dexEntries.js). A species made `from` another has that one's; null for a
   * species with none (the tables end at #649).
   * @param {number|string} idOrName
   * @returns {{category: string, text: string, size: number[]|null}|null}
   */
  getDexText(idOrName) {
    const id = this.resolve(idOrName);
    if (id == null) return null;
    const o = this._over.get(id);
    const raw = o?._from == null && DEX_ENTRIES[id];
    const base = raw
      ? { category: raw.category, text: (this.game === POKEMON_LEAF_GREEN && raw.textLeafGreen) || raw.text, size: raw.size ?? null }
      : o?._from != null ? this.getDexText(o._from) : null;
    if (!o?.category && !o?.dexText) return base;
    return { category: o.category ?? base?.category ?? '', text: o.dexText ?? base?.text ?? '', size: base?.size ?? null };
  }

  /**
   * The formes the Pokédex can show of a species in this world's generation, the plain one first; empty for a species
   * with only one. Each has its `name` ('ATTACK'), its picture's name (`sprite`: pokemon/front/<sprite>.png) and, in
   * `entry`, the fields it has different from the species' entry (types, base_stats, abilities, height, weight).
   * @param {number|string} idOrName
   * @returns {{name: string, sprite: string, entry: object}[]}
   */
  getFormes(idOrName) {
    const id = this.resolve(idOrName);
    return this._over.get(id)?._from == null ? speciesFormes(id, this.generation) : [];
  }

  /** Pokedex-compatible: the entry for a national id; throws for an unknown species. */
  getPokemonById(id) {
    const e = this.getEntry(Number(id));
    if (!e) throw 'PokemonId "' + id + '" is invalid!';
    return e;
  }

  /** Pokedex-compatible: the entry for a species name; throws for an unknown species. */
  getPokemonBySpecies(species) {
    const e = typeof species === 'string' ? this.getEntry(species) : null;
    if (!e) throw 'Pokemon "' + species + '" is invalid!';
    return e;
  }

  /** Pokedex-compatible: the world's species' entries keyed by upper-snake species name. */
  get pokedex() {
    if (!this._pokedex) {
      this._pokedex = Object.fromEntries(this.list().map(e => [String(e.species).toUpperCase(), e]));
    }
    return this._pokedex;
  }

  /**
   * Battle species data (getBattleSpecies' shape) with the world's changes.
   * @param {number|string} idOrName
   * @param {number|object} [generation] - Defaults to the dex's; its typeChart feature picks Fairy typings
   * @param {{gender?: string}} [opts] - `gender: 'FEMALE'` gives a species' Female form (getBattleSpecies)
   * @returns {import('../pokedex/battleSpecies.js').BattleSpecies|null}
   */
  battleSpecies(idOrName, generation = this.generation, { gender } = {}) {
    const id = this.resolve(idOrName);
    if (id == null) return null;
    const plain = typeof generation === 'object' && generation
      ? { gen: genNumber(generation), features: generation.features }
      : genNumber(generation);
    const fairy = feature(plain, 'typeChart') === 'modern';
    const female = String(gender ?? '').toUpperCase().startsWith('F');
    const cacheKey = `${genNumber(plain)}${fairy ? 'f' : 'c'}|${id}${female ? '|F' : ''}`;
    if (this._battle.has(cacheKey)) return this._battle.get(cacheKey);

    const o = this._over.get(id);
    const base = o?._from != null ? this.battleSpecies(o._from, plain, { gender })
      : getBattleSpecies(id, { generation: plain, gender });
    let out = base;
    if (o && base) {
      out = { ...base, id, baseStats: { ...base.baseStats }, evYield: { ...base.evYield } };
      if (o.name) { out.species = String(o.name).toLowerCase(); out.key = String(o.name).toUpperCase(); }
      if (o.displayName || o.name) out.displayName = o.displayName ?? getSpeciesDisplayName({ species: out.species }); // as getEntry
      if (o.types) out.types = [...new Set(o.types)];
      if (o.baseStats) {
        for (const [, f] of STAT_FIELDS) if (o.baseStats[f] != null) out.baseStats[f] = o.baseStats[f];
        if (genNumber(plain) === 1) out.baseStats.special = out.baseStats.spAttack;
      }
      if (o.abilities) out.abilities = o.abilities.map(a => (typeof a === 'string' ? a : a.name));
      if (o.growth) out.growth = o.growth;
      if (o.catchRate != null) out.catchRate = o.catchRate;
      if (o.baseExp != null) out.baseExp = o.baseExp;
      if (o.evYield) for (const [, f] of STAT_FIELDS) out.evYield[f] = o.evYield[f] ?? 0;
      if (o.gender != null) {
        out.gender = typeof o.gender === 'string' ? [{ name: o.gender, ratio: 100 }] : o.gender;
        const g = out.gender;
        out.genderRatio = g.some(x => x.name === 'GENDERLESS') ? -1 : g.find(x => x.name === 'FEMALE')?.ratio ?? 0;
      }
    }
    this._battle.set(cacheKey, out ?? null);
    return out ?? null;
  }

  // ─── Evolutions ───────────────────────────────────────────────────────────

  /**
   * The species' evolutions in this world (Evolution objects, numeric targets). Evolutions into a species the
   * world doesn't have are left out.
   * @param {number|string} idOrName
   * @returns {Evolution[]}
   */
  getEvolutions(idOrName) {
    const id = this.resolve(idOrName);
    if (id == null) return [];
    if (this._evos.has(id)) return this._evos.get(id);
    const o = this._over.get(id);
    let list;
    if (o?.evolutions) list = o.evolutions.map(e => this._evo(e));
    else list = o?._from != null ? [...this.getEvolutions(o._from)] : getEvolutions(id, this.generation);
    if (o?.evolutionsAdd) list = [...list, ...o.evolutionsAdd.map(e => this._evo(e))];
    list = list.filter(e => this._members.has(e.target));
    this._evos.set(id, list);
    return list;
  }

  /**
   * Species that evolve into this one in this world.
   * @param {number|string} idOrName
   * @returns {number[]}
   */
  getPreEvolutions(idOrName) {
    const id = this.resolve(idOrName);
    if (id == null) return [];
    return this._order.filter(from => this.getEvolutions(from).some(e => e.target === id));
  }

  // ─── Learnsets ────────────────────────────────────────────────────────────

  /**
   * The species' level-up learnset in this world: [[level, moveId], …] in learn order.
   * @param {number|string} idOrName
   * @returns {Array<[number, number]>}
   */
  getLevelUpLearnset(idOrName) {
    const id = this.resolve(idOrName);
    if (id == null) return [];
    if (this._learnsets.has(id)) return this._learnsets.get(id);
    const o = this._over.get(id);
    let list;
    if (o?.learnset) list = o.learnset.map(row => this._learnRow(row, o._key));
    else list = o?._from != null ? [...this.getLevelUpLearnset(o._from)] : [...getLevelUpLearnset(id, this.generation, this.game)];
    if (o?.learnsetRemove) {
      const drop = new Set(o.learnsetRemove.map(m => this._moveId(m, o._key)));
      list = list.filter(([, m]) => !drop.has(m));
    }
    if (o?.learnsetAdd) {
      for (const row of o.learnsetAdd) {
        const [lvl, m] = this._learnRow(row, o._key);
        const at = list.findIndex(([l]) => l > lvl);
        list.splice(at === -1 ? list.length : at, 0, [lvl, m]);
      }
    }
    this._learnsets.set(id, list);
    return list;
  }

  /** Move ids the species learns on reaching exactly `level`. */
  getLevelUpMoves(idOrName, level) {
    return this.getLevelUpLearnset(idOrName).filter(([l]) => l === level).map(([, m]) => m);
  }

  /**
   * The move ids of the TMs and HMs the species can learn in this world: a species made `from` another learns what
   * that one does; the rest follow the data package's table (learnsets/machines).
   * @param {number|string} idOrName
   * @returns {number[]}
   */
  getMachineLearnset(idOrName) {
    const id = this.resolve(idOrName);
    if (id == null) return [];
    const o = this._over.get(id);
    return o?._from != null ? this.getMachineLearnset(o._from) : getMachineLearnset(id, this.generation);
  }

  /**
   * The move ids of the tutor moves the species can learn, as `getMachineLearnset` (learnsets/tutors).
   * @param {number|string} idOrName
   * @returns {number[]}
   */
  getTutorLearnset(idOrName) {
    const id = this.resolve(idOrName);
    if (id == null) return [];
    const o = this._over.get(id);
    return o?._from != null ? this.getTutorLearnset(o._from) : getTutorLearnset(id, this.generation);
  }

  /**
   * The move ids an egg of the species can take from its father in this world: a species made `from` another takes
   * what that one does; the rest follow the data package's table (learnsets/eggMoves).
   * @param {number|string} idOrName
   * @returns {number[]}
   */
  getEggMoves(idOrName) {
    const id = this.resolve(idOrName);
    if (id == null) return [];
    const o = this._over.get(id);
    return o?._from != null ? this.getEggMoves(o._from) : getEggMoves(id, this.generation);
  }

  /** The spec: a Dex inside a battle config serializes as its spec. */
  toJSON() {
    return this.spec;
  }

  // ─── Internals ────────────────────────────────────────────────────────────

  _where(key) {
    return `Dex ${this.id}: pokemon.${key}`;
  }

  /** Id for a base species (data or a new species already declared). */
  _baseId(idOrName) {
    return this.resolve(idOrName);
  }

  _memberSet(species) {
    const top = maxNatId(this.generation);
    const ids = new Set();
    const range = (min, max) => { for (const [id] of this._raw) if (id >= min && id <= max) ids.add(id); };
    if (species === 'national') range(1, top);
    else if (species === 'game') for (const e of Object.values(dexForGame(this.game) ?? {})) ids.add(e.nat_dex_id);
    else if (typeof species === 'string' && /^gen_\d$/.test(species)) {
      const r = GENERATION_RANGES[Number(species.slice(4))];
      if (!r) throw new Error(`Dex ${this.id}: unknown species set "${species}"`);
      range(r.min, r.max);
    } else if (Array.isArray(species) && species.length === 2 && species.every(n => typeof n === 'number') && species[0] < species[1]) {
      range(species[0], species[1]);
    } else if (Array.isArray(species)) {
      for (const s of species) {
        const id = this.resolve(s);
        if (id == null) throw new Error(`Dex ${this.id}: species ${JSON.stringify(s)} is unknown`);
        ids.add(id);
      }
    } else throw new Error(`Dex ${this.id}: species must be 'national', 'game', 'gen_N', [min, max] or a list`);
    for (const [id, o] of this._over) if (o._from != null) ids.add(id);
    return ids;
  }

  _orderList(regional) {
    const out = [];
    const seen = new Set();
    for (const s of regional ?? []) {
      const id = this.resolve(s);
      if (id == null) throw new Error(`Dex ${this.id}: regional entry ${JSON.stringify(s)} is unknown`);
      if (!this._members.has(id)) throw new Error(`Dex ${this.id}: regional entry ${JSON.stringify(s)} isn't one of the world's species`);
      if (!seen.has(id)) { out.push(id); seen.add(id); }
    }
    for (const id of [...this._members].sort((a, b) => a - b)) if (!seen.has(id)) out.push(id);
    return out;
  }

  _evo(e) {
    if (e instanceof Evolution) return e;
    if (!e || typeof e !== 'object') throw new Error(`Dex ${this.id}: an evolution must be { method, value, target }`);
    if (!METHODS.has(e.method)) throw new Error(`Dex ${this.id}: unknown evolution method ${JSON.stringify(e.method)}`);
    const target = this.resolve(e.target);
    if (target == null) throw new Error(`Dex ${this.id}: evolution target ${JSON.stringify(e.target)} is unknown`);
    return new Evolution(e.method, e.value ?? null, target);
  }

  _moveId(m, key) {
    const def = getMoveDef(m, this.generation);
    if (!def) throw new Error(`${this._where(key)}: move ${JSON.stringify(m)} doesn't exist in Gen ${this.generation}`);
    return def.id;
  }

  _learnRow(row, key) {
    if (!Array.isArray(row) || row.length !== 2 || !Number.isInteger(row[0]) || row[0] < 0) {
      throw new Error(`${this._where(key)}: a learnset row must be [level, move]`);
    }
    return [row[0], this._moveId(row[1], key)];
  }

  /** Resolve every override now so a mistake fails when the world loads, not mid-battle. */
  _validate() {
    for (const [id, o] of this._over) {
      if (o.types && (!Array.isArray(o.types) || !o.types.length || o.types.length > 2)) {
        throw new Error(`${this._where(o._key)}: types must be one or two type names`);
      }
      if (o.baseStats) {
        for (const k of Object.keys(o.baseStats)) {
          if (!STAT_FIELDS.some(([, f]) => f === k)) throw new Error(`${this._where(o._key)}: unknown base stat "${k}"`);
        }
      }
      this.getEvolutions(id);
      this.getLevelUpLearnset(id);
      for (const e of o.evolutionsAdd ?? []) this._evo(e);
    }
  }
}
