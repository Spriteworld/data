/**
 * Load / re-emit the src/pokedex/*.js dex files for the species generators
 * (gen-species-gen12.mjs, gen-species-gen3.mjs, gen-species-gen4.mjs).
 *
 * A dex file is evaluated with every imported constant replaced by a symbolic
 * reference (TYPES.GRASS, STATS.HP …), so it can be re-emitted with the
 * constants intact. The output is always one format: 2-space indent, unquoted
 * keys, constants as TYPES.X / STATS.X / GENDERS.X / GROWTH.X / COLORS.X, and
 * only the imports the body uses.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_ROOT = path.resolve(here, '..', '..');
export const DEX_DIR = path.join(DATA_ROOT, 'src', 'pokedex');
export const DECOMPS = path.resolve(process.argv.slice(2).find(a => !a.startsWith('--')) ?? path.join(DATA_ROOT, 'decomps'));
export const readDecomp = p => fs.readFileSync(path.join(DECOMPS, p), 'utf8');

/** A constant reference (TYPES.GRASS …), kept symbolic through load → emit. */
export class Const { constructor(ref) { this.ref = ref; } toString() { return `\u0000${this.ref}`; } }
const constProxy = ns => new Proxy({}, { get: (_, k) => (typeof k === 'string' ? new Const(`${ns}.${k}`) : undefined) });
const NAMESPACES = ['TYPES', 'STATS', 'GENDERS', 'GROWTH', 'COLORS'];

/** `c('TYPES', 'GRASS')` → TYPES.GRASS */
export const c = (ns, k) => new Const(`${ns}.${k}`);
/** Object key for a STATS constant: `{ [statKey('HP')]: 45 }` emits `[STATS.HP]: 45`. */
export const statKey = s => `\u0000STATS.${s}`;
export const STAT_ORDER = ['HP', 'ATTACK', 'DEFENSE', 'SPECIAL_ATTACK', 'SPECIAL_DEFENSE', 'SPEED'];

/**
 * Game (regional) dex files → the generation whose national file (gen_N.js) holds their species data.
 * A game file stores only `GAME_DEX`: each entry's regional `id`, `nat_dex_id`, `form` (when not '') and
 * the fields that differ from the national entry (src/pokedex/gameDexes.js merges them at runtime).
 */
export const GAME_DEX_GEN = {
  rby: 1, gsc: 2, rse: 3, frlg: 3, dp: 4, plat: 4, hgss: 4, bw: 5, b2w2: 5,
  xy: 6, oras: 6, sm: 7, usum: 7, lgpe: 7, swsh: 8, sv: 9, champions: 9,
};
const gameGen = file => GAME_DEX_GEN[file.replace(/\.js$/, '')];

function evalDex(file) {
  const src = fs.readFileSync(path.join(DEX_DIR, file), 'utf8');
  const name = (src.match(/^export const (POKEDEX|GAME_DEX) =/m) ?? [])[1];
  if (!name) throw new Error(`${file}: no POKEDEX / GAME_DEX export`);
  const body = src.replace(/^import .*$/gm, '').replace(`export const ${name} =`, 'return');
  // eslint-disable-next-line no-new-func
  return { name, dex: new Function(...NAMESPACES, body)(...NAMESPACES.map(constProxy)) };
}

const clone = v => (v === null || typeof v !== 'object' || v instanceof Const ? v
  : Array.isArray(v) ? v.map(clone) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clone(x)])));
const plain = v => JSON.stringify(v, (k, x) => (x instanceof Const ? x.ref : x));

/** National entries by national id. */
export const byNationalId = dex => new Map(Object.values(dex).map(e => [e.nat_dex_id, e]));

/** A full game entry from its stored (thin) entry and the species' national entry. Same rule as src/pokedex/gameDexes.js. */
export function mergeGameEntry(thin, national) {
  const { id, nat_dex_id, form = '', ...over } = thin;
  return { id, ...clone(national ?? {}), nat_dex_id, form, ...clone(over) };
}

/** Field order of a stored game entry's overrides (other fields follow, in entry order). */
const OVERRIDE_ORDER = [
  'species', 'displayName', 'types', 'base_stats', 'gender', 'abilities', 'base_exp_yield', 'growth', 'capture_rate',
  'effort_yield', 'happiness', 'base_egg_steps', 'egg_groups', 'color', 'height', 'weight',
];
const rank = k => (OVERRIDE_ORDER.includes(k) ? OVERRIDE_ORDER.indexOf(k) : OVERRIDE_ORDER.length);

/** The stored (thin) entry: id, nat_dex_id, form (when set) and the fields that differ from the national entry. */
export function thinGameEntry(entry, national, what = '') {
  const { id, nat_dex_id, form = '', ...rest } = entry;
  const out = { id, nat_dex_id, ...(form ? { form } : {}) };
  const keys = Object.keys(rest).sort((a, b) => rank(a) - rank(b));
  for (const k of keys) if (rest[k] !== undefined && plain(rest[k]) !== plain(national?.[k])) out[k] = rest[k];
  const lacking = Object.keys(national ?? {}).filter(k => !(k in entry));
  if (lacking.length) throw new Error(`${what}: lacks ${lacking.join(', ')}, which the national entry has`);
  return out;
}

/**
 * Evaluates src/pokedex/<file> and returns its POKEDEX object. A game file comes back as full
 * entries (merged with its generation's national file), so generators edit it like any dex.
 */
export function loadDex(file) {
  const { name, dex } = evalDex(file);
  if (name === 'POKEDEX') return dex;
  const national = byNationalId(loadDex(`gen_${gameGen(file)}.js`));
  return Object.fromEntries(Object.entries(dex).map(([k, e]) => [k, mergeGameEntry(e, national.get(e.nat_dex_id))]));
}

const IDENT = /^[A-Za-z_$][\w$]*$/;
const str = s => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const key = k => (k.startsWith('\u0000') ? `[${k.slice(1)}]` : IDENT.test(k) ? k : str(k));
const isScalar = v => v === null || v instanceof Const || typeof v !== 'object';

function emit(v, ind) {
  if (v instanceof Const) return v.ref;
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'string') return str(v);
  if (typeof v !== 'object') return String(v);
  const pad = '  '.repeat(ind + 1);
  if (Array.isArray(v)) {
    if (!v.length) return '[]';
    if (v.every(isScalar)) return `[${v.map(x => emit(x, ind)).join(', ')}]`;
    return `[\n${v.map(x => `${pad}${emit(x, ind + 1)},`).join('\n')}\n${'  '.repeat(ind)}]`;
  }
  const entries = Object.entries(v);
  if (!entries.length) return '{}';
  return `{\n${entries.map(([k, x]) => `${pad}${key(k)}: ${emit(x, ind + 1)},`).join('\n')}\n${'  '.repeat(ind)}}`;
}

const IMPORTS = {
  TYPES: "import * as TYPES from '../types/definitions.js';",
  STATS: "import { STATS } from '../stats.js';",
  GENDERS: "import { GENDERS } from '../genders.js';",
  GROWTH: "import { GROWTH } from '../pokemon/experience/growth.js';",
  COLORS: "import { COLORS } from '../colors.js';",
};

/** One-line literal (game file entries). */
function inline(v) {
  if (v instanceof Const) return v.ref;
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'string') return str(v);
  if (typeof v !== 'object') return String(v);
  if (Array.isArray(v)) return `[${v.map(inline).join(', ')}]`;
  const entries = Object.entries(v);
  return entries.length ? `{ ${entries.map(([k, x]) => `${key(k)}: ${inline(x)}`).join(', ')} }` : '{}';
}

/** The body with the imports it uses on top. */
const withImports = body => {
  const imports = NAMESPACES.filter(ns => body.includes(`${ns}.`)).map(ns => IMPORTS[ns]);
  return imports.length ? `${imports.join('\n')}\n\n${body}` : body;
};

const gameHeader = (file, gen) => `/**
 * ${file.replace(/\.js$/, '')}: the game's regional dex, in regional order. Each entry is the regional \`id\`, the
 * species (\`nat_dex_id\`), its \`form\` when not the default, and only the fields that differ from the
 * species' entry in gen_${gen}.js, which holds the shared species data. Read it through gameDexes.js
 * (GAME_DEXES), which merges the two. The species generators (scripts/gen-species-*.mjs) write it through
 * scripts/lib/dexFile.mjs: edit a value here only where this game differs.
 */
`;

/**
 * Writes a dex back to src/pokedex/<file>. A game file is given full entries and stores only what
 * differs from its national file as it is on disk (so write the national file first).
 */
export function writeDex(file, dex) {
  const gen = gameGen(file);
  if (!gen) {
    fs.writeFileSync(path.join(DEX_DIR, file), withImports(`export const POKEDEX = ${emit(dex, 0)};\n`));
    return;
  }
  const national = byNationalId(loadDex(`gen_${gen}.js`));
  const lines = Object.entries(dex).map(([k, e]) =>
    `  ${key(k)}: ${inline(thinGameEntry(e, national.get(e.nat_dex_id), `${file} ${k}`))},`);
  fs.writeFileSync(path.join(DEX_DIR, file),
    withImports(`${gameHeader(file, gen)}export const GAME_DEX = {\n${lines.join('\n')}\n};\n`));
}

// ─── Shared field builders ──────────────────────────────────────────────────

/**
 * gender field from the female percentage: -1 genderless, 0 male-only,
 * 100 female-only, otherwise [{MALE, 100-f}, {FEMALE, f}].
 */
export function genderField(female) {
  if (female < 0) return [{ name: c('GENDERS', 'GENDERLESS'), ratio: 100 }];
  if (female === 0) return [{ name: c('GENDERS', 'MALE'), ratio: 100 }];
  if (female === 100) return [{ name: c('GENDERS', 'FEMALE'), ratio: 100 }];
  return [{ name: c('GENDERS', 'MALE'), ratio: 100 - female }, { name: c('GENDERS', 'FEMALE'), ratio: female }];
}

/** base_stats object from { HP: n, ATTACK: n, … }. */
export const baseStatsField = stats => Object.fromEntries(STAT_ORDER.map(s => [statKey(s), stats[s]]));

/** effort_yield from { HP: n, … }: non-zero stats only. */
export const effortField = ev => STAT_ORDER.filter(s => ev[s]).map(s => ({ type: [c('STATS', s)], value: ev[s] }));

/**
 * Egg groups in the dexes' lowercase vocabulary. Undiscovered ("no eggs") is
 * the empty list. Accepts any decomp spelling (EGG_GROUP_FIELD, EGG_GROUND …).
 */
const EGG_ALIASES = {
  GROUND: 'field', PLANT: 'grass', HUMANSHAPE: 'human_like', INDETERMINATE: 'amorphous',
  NO_EGGS_DISCOVERED: null, UNDISCOVERED: null, NONE: null,
};
export function eggGroupsField(groups) {
  const out = groups.map(g => g.replace(/^EGG_(GROUP_)?/, ''))
    .map(g => (g in EGG_ALIASES ? EGG_ALIASES[g] : g.toLowerCase()))
    .filter(Boolean);
  return [...new Set(out)];
}

/**
 * Replaces each listed field of `entry` with `fields[name]`, keeping key order;
 * fields the entry doesn't have yet are appended only when listed in `add`.
 */
export function setFields(entry, fields, add = []) {
  for (const [k, v] of Object.entries(fields)) {
    if (v === undefined) continue;
    if (k in entry || add.includes(k)) entry[k] = v;
  }
}

/** The species fields a national dex file carries (the battle data; no breeding, colour or size). */
export const BATTLE_FIELDS = [
  'types', 'base_stats', 'gender', 'abilities', 'base_exp_yield', 'growth', 'capture_rate', 'effort_yield',
];

/**
 * abilities from ability slots and a hidden ability (names without ABILITY_; 'NONE'
 * for an empty slot): the regular ones as `{ hidden: false }`, then the hidden one as
 * `{ hidden: true }` unless it is NONE or already a regular ability.
 */
export function abilitiesField(slots, hidden = 'NONE') {
  const regular = [...new Set(slots)].filter(a => a !== 'NONE');
  return [
    ...regular.map(name => ({ hidden: false, name })),
    ...(hidden !== 'NONE' && !regular.includes(hidden) ? [{ hidden: true, name: hidden }] : []),
  ];
}

/**
 * Every field a Gen 5+ regional dex entry carries, from
 * { types, baseStats, evYield, catchRate, baseExp, growth, female, abilities,
 *   happiness, eggCycles, eggGroups, color, height (m), weight (kg) }.
 * Throws when gender or colour didn't map.
 */
export function regionalFields(s, what) {
  if (s.female === undefined || !s.color) throw new Error(`${what}: unmapped gender or colour`);
  return {
    types: s.types.map(t => c('TYPES', t)),
    base_stats: baseStatsField(s.baseStats),
    gender: genderField(s.female),
    abilities: s.abilities,
    base_exp_yield: s.baseExp,
    growth: c('GROWTH', s.growth),
    capture_rate: s.catchRate,
    effort_yield: effortField(s.evYield),
    happiness: s.happiness,
    base_egg_steps: s.eggCycles * 256,
    egg_groups: eggGroupsField(s.eggGroups),
    color: c('COLORS', s.color),
    height: s.height,
    weight: s.weight,
  };
}
export const REGIONAL_FIELDS = [
  'types', 'base_stats', 'gender', 'abilities', 'base_exp_yield', 'growth', 'capture_rate', 'effort_yield',
  'happiness', 'base_egg_steps', 'egg_groups', 'color', 'height', 'weight',
];

/** The listed keys of `fields`, in that order. */
export const pick = (fields, keys) => Object.fromEntries(keys.map(k => [k, fields[k]]));

/** Sorts a dex's entries by national id (stable, so forms stay after their base). */
export const sortByNational = dex => Object.fromEntries(
  Object.entries(dex).sort(([, a], [, b]) => a.nat_dex_id - b.nat_dex_id),
);
