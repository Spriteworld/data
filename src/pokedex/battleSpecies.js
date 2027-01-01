import { withForme } from '../dex/formeLookup.js';
import { GAME_DEXES } from './gameDexes.js';
import { POKEDEX as GEN1 } from './gen_1.js';
import { POKEDEX as GEN2 } from './gen_2.js';
import { POKEDEX as GEN3 } from './gen_3.js';
import { POKEDEX as GEN4 } from './gen_4.js';
import { POKEDEX as GEN5 } from './gen_5.js';
import { POKEDEX as GEN6 } from './gen_6.js';
import { POKEDEX as GEN7 } from './gen_7.js';
import { POKEDEX as GEN8 } from './gen_8.js';
import { POKEDEX as GEN9 } from './gen_9.js';
import { getPokedexByGameId } from './utilities/getPokedexByGameId.js';
import { STATS } from '../stats.js';
import { getSpeciesDisplayName } from '../pokemon/utilities/getSpeciesDisplayName.js';
import { genNumber } from '../mechanics/util.js';
import { feature } from '../mechanics/features.js';

const {
  rby: RBY, gsc: GSC, rse: RSE, frlg: FRLG, dp: DP, plat: PLAT, hgss: HGSS, bw: BW, b2w2: B2W2,
  xy: XY, oras: ORAS, sm: SM, usum: USUM, lgpe: LGPE, swsh: SWSH, sv: SV,
} = GAME_DEXES;

/**
 * @typedef {object} BattleSpecies
 * @property {number}   id           - National dex id
 * @property {string}   key          - Dex key, e.g. 'PIKACHU'
 * @property {string}   species      - Lowercase species name
 * @property {string}   displayName  - Name shown to players: 'Nidoran♀', 'Mr. Mime', 'Bulbasaur'
 * @property {string[]} types
 * @property {{hp:number, attack:number, defense:number, spAttack:number, spDefense:number, speed:number, special?:number}} baseStats
 *   `special` is set for Gen 1 (the single Special stat).
 * @property {string[]} abilities    - Ability names as stored in the dex (upper-snake); empty before Gen 3
 * @property {number|null} catchRate
 * @property {number|null} baseExp
 * @property {string|null} growth
 * @property {{hp:number, attack:number, defense:number, spAttack:number, spDefense:number, speed:number}} evYield
 * @property {number}   [genderRatio] - Percent female, −1 genderless (set when the dex has gender data); 50 for a
 *   species whose females are a form of their own (Meowstic)
 * @property {number|null} weight    - kg
 * @property {Array}    gender
 */

/**
 * Dexes searched per generation; the first hit supplies types and base stats, later hits fill
 * fields it lacks. From Gen 4 the national file comes first: every species, every field, with
 * the generation's last games' values (HGSS, B2W2, ORAS, USUM). The regional dexes (GAME_DEXES,
 * gameDexes.js) add their forms and Megas.
 */
const SOURCES = {
  1: [RBY, GEN1],
  2: [GSC, GEN2, RBY],
  3: [RSE, FRLG, GEN3, GSC], // GSC only supplies weight for Johto species
  4: [GEN4, HGSS, PLAT, DP],
  5: [GEN5, B2W2, BW],
  6: [GEN6, ORAS, XY],
  7: [GEN7, USUM, SM, LGPE],
  8: [GEN8, SWSH],
  9: [GEN9, SV],
};

const cache = new Map();
/**
 * Lookup key for a species name: case, spaces, dots, apostrophes, hyphens and underscores are
 * ignored and ♀/♂ read as F/M, so 'Mr. Mime', 'MR_MIME', 'Nidoran-F', 'Nidoran♀' and 'Ho-Oh' resolve.
 */
const keyOf = v => String(v).replace(/♀/g, 'F').replace(/♂/g, 'M').replace(/['’.\s\-_]/g, '').toUpperCase();

/** A species' Gen 3 abilities by national dex id (for Gen 1–2, whose dexes have none). */
function gen3Abilities(id) {
  for (const dex of SOURCES[3]) {
    const list = findIn(dex, id)?.[1]?.abilities;
    if (list?.length) return list;
  }
  return null;
}

function findIn(dex, idOrName) {
  if (!dex) return null;
  if (typeof idOrName === 'number') {
    for (const [key, e] of Object.entries(dex)) if (e?.nat_dex_id === idOrName) return [key, e];
    return null;
  }
  const want = keyOf(idOrName);
  for (const [key, e] of Object.entries(dex)) {
    if (keyOf(key) === want || keyOf(e?.species ?? '') === want) return [key, e];
  }
  return null;
}

const EV_KEYS = {
  [STATS.HP]: 'hp', [STATS.ATTACK]: 'attack', [STATS.DEFENSE]: 'defense',
  [STATS.SPECIAL_ATTACK]: 'spAttack', [STATS.SPECIAL_DEFENSE]: 'spDefense', [STATS.SPEED]: 'speed',
};

/**
 * The gender roll of a species whose females are a form of their own (Meowstic): the dexes list the male default
 * as 100% male and the Female form as 100% female; the species is half each (every such species is 50:50).
 */
export const GENDER_FORM_RATIO = Object.freeze([
  Object.freeze({ name: 'MALE', ratio: 50 }), Object.freeze({ name: 'FEMALE', ratio: 50 }),
]);

const isFemale = g => ['FEMALE', 'F'].includes(String(g ?? '').toUpperCase());

/** [key, entry] of a species' 'Female' form in the dexes, or null. */
function femaleIn(dexes, natId) {
  for (const dex of dexes) {
    for (const [key, e] of Object.entries(dex ?? {})) if (e?.nat_dex_id === natId && e.form === 'Female') return [key, e];
  }
  return null;
}

const femaleCache = new Map();
/**
 * A species' Female form (gender forms come with Gen 6): from the dexes searched (`sources`), else the latest
 * earlier generation that lists it (Gen 7–9's dexes leave Meowstic out, XY has it). `sameGen` says which.
 */
function findFemaleForm(natId, gen, sources) {
  if (gen < 6) return null;
  const same = femaleIn(sources, natId);
  if (same) return { hit: same, sameGen: true };
  const cacheKey = `${gen}|${natId}`;
  if (!femaleCache.has(cacheKey)) {
    let hit = null;
    for (let g = gen - 1; g >= 6 && !hit; g--) hit = femaleIn(SOURCES[g], natId);
    femaleCache.set(cacheKey, hit && { hit, sameGen: false });
  }
  return femaleCache.get(cacheKey);
}

/**
 * The dex entry (dex-file shape, abilities with their `hidden` flags) of a species' Female form in a generation,
 * or null when its females aren't a form of their own. buildMon takes a female's abilities from it.
 * @param {number} natId - National dex id
 * @param {number|object} [generation]
 * @returns {object|null}
 */
export function femaleFormEntry(natId, generation = 3) {
  const gen = genNumber(generation);
  return findFemaleForm(natId, gen, SOURCES[Math.min(gen, 9)] ?? [])?.hit[1] ?? null;
}

/** Dex effort_yield ([{type: [STATS.X], value}]) → {hp, attack, …}. */
function toEvYield(list) {
  const out = { hp: 0, attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0 };
  for (const { type, value } of Array.isArray(list) ? list : []) {
    const k = EV_KEYS[[].concat(type)[0]];
    if (k) out[k] += value;
  }
  return out;
}

/** Dex gender ([{name, ratio}]) → percent female, −1 genderless; undefined without data. */
function toGenderRatio(gender) {
  if (!Array.isArray(gender) || !gender.length) return undefined;
  if (gender.some(g => g.name === 'GENDERLESS')) return -1;
  return gender.find(g => g.name === 'FEMALE')?.ratio ?? 0;
}

/**
 * Battle-relevant species data for a generation (or a specific game's dex).
 * The generation's dexes (SOURCES) are merged so missing fields are filled from the next source.
 * Gen 3–7 battle fields are generated (scripts/gen-species-gen{3,4,5,67}.mjs), so the first hit
 * is complete; Gen 8–9 have types, stats and abilities (gen-species-gen89.mjs). Returns null when the species does not exist there.
 * A generation object carrying a world dex (`withFeatures(gen, features, dex)`) gives that world's species,
 * changes included (docs/Dex.md); `game` is then ignored.
 * A species whose females are a form of their own (Meowstic) has a 50:50 `gender` (GENDER_FORM_RATIO); with
 * `gender: 'FEMALE'` the result is its Female form (key MEOWSTIC_F, her abilities). When only an earlier
 * generation's dex lists the form, just her abilities are taken from it.
 *
 * `forme` ('ATTACK', in any case) gives that forme of the species, its name in the result's `forme`; one the
 * generation doesn't have gives the plain species.
 *
 * @param {number|string} idOrName - National dex id or species name / dex key
 * @param {{game?: string, generation?: number|object, gender?: string, forme?: string|null}} [opts]
 * @returns {BattleSpecies|null}
 */
export function getBattleSpecies(idOrName, opts = {}) {
  if (opts.forme) return withForme(getBattleSpecies(idOrName, { ...opts, forme: null }), opts.forme, opts.generation);
  // A world dex (dex/dex.js) on the generation object has the world's species data.
  const dex = typeof opts.generation === 'object' ? opts.generation?.dex : null;
  if (dex?.battleSpecies) return dex.battleSpecies(idOrName, opts.generation, { gender: opts.gender });
  const gen = genNumber(opts.generation ?? 3);
  // typeChart battle feature: 'modern' gives species their Gen 6 Fairy typing, 'gen1' / 'gen2' their pre-Fairy one.
  const fairy = feature(opts.generation ?? 3, 'typeChart') === 'modern';
  const female = isFemale(opts.gender);
  const cacheKey = `${opts.game ?? ''}|${gen}${fairy ? 'f' : 'c'}|${idOrName}${female ? '|F' : ''}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const sources = opts.game ? [getPokedexByGameId(opts.game)] : SOURCES[Math.min(gen, 9)];

  const hits = sources.map(d => findIn(d, idOrName)).filter(Boolean);
  if (!hits.length) { cache.set(cacheKey, null); return null; }
  const formOf = hits[0][1].form ? null : findFemaleForm(hits[0][1].nat_dex_id, gen, sources);
  const asFemale = female && formOf;
  if (asFemale && formOf.sameGen) hits.unshift(formOf.hit);
  const [key, entry] = hits[0];
  const pick = field => {
    for (const [, e] of hits) {
      const v = e[field];
      if (v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && !v.length)) return v;
    }
    return null;
  };

  const bs = entry.base_stats ?? {};
  const baseStats = {
    hp: bs[STATS.HP],
    attack: bs[STATS.ATTACK],
    defense: bs[STATS.DEFENSE],
    spAttack: bs[STATS.SPECIAL_ATTACK],
    spDefense: bs[STATS.SPECIAL_DEFENSE],
    speed: bs[STATS.SPEED],
  };
  if (gen === 1) baseStats.special = baseStats.spAttack;

  const result = {
    id: entry.nat_dex_id,
    key,
    species: entry.species,
    displayName: pick('displayName') ?? getSpeciesDisplayName(entry),
    types: [...new Set(entry.types ?? [])],
    baseStats,
    // Gen 1–2 dexes have no abilities: they come from the Gen 3 dex, for the abilities battle feature.
    abilities: ((asFemale && !formOf.sameGen ? formOf.hit[1].abilities : null)
      ?? pick('abilities') ?? gen3Abilities(entry.nat_dex_id) ?? []).map(a => a.name ?? a),
    catchRate: pick('capture_rate'),
    baseExp: pick('base_exp_yield'),
    growth: pick('growth'),
    evYield: toEvYield(pick('effort_yield')),
    weight: pick('weight'),
    gender: formOf ? GENDER_FORM_RATIO.map(g => ({ ...g })) : pick('gender') ?? [],
  };
  const modern = () => findIn(GEN6, entry.nat_dex_id)?.[1]?.types ?? [];
  if (!result.types.length) result.types = [...new Set(modern())]; // safety net for a dex entry without types
  if (fairy && !result.types.includes('FAIRY')) {
    if (modern().includes('FAIRY')) result.types = [...new Set(modern())];
  } else if (!fairy && result.types.includes('FAIRY')) {
    // Gen 5 typing; species new in Gen 6 (Sylveon, Flabébé) swap Fairy for Normal.
    const old = findIn(GEN5, entry.nat_dex_id)?.[1]?.types;
    result.types = old?.length ? [...new Set(old)] : [...new Set(result.types.map(t => (t === 'FAIRY' ? 'NORMAL' : t)))];
  }
  const genderRatio = toGenderRatio(result.gender);
  if (genderRatio !== undefined) result.genderRatio = genderRatio;
  cache.set(cacheKey, result);
  return result;
}
