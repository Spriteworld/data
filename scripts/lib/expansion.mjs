/**
 * pokeemerald-expansion species_info.h, preprocessed for one generation.
 *
 * The expansion keeps each species' older values behind config macros
 * (`.baseSpDefense = P_UPDATED_STATS >= GEN_6 ? 95 : 85`, `#if P_UPDATED_TYPES >= GEN_6`
 * for Fairy, `P_UPDATED_ABILITIES >= GEN_7 ? ABILITY_CURSED_BODY : ABILITY_LEVITATE` …).
 * species_info.h is run through the C preprocessor (`cpp`, required) with every
 * P_UPDATED_* macro set to the generation, so each record holds what that
 * generation's games used.
 *
 *   const species = expansionSpecies(7);   // Map SPECIES_X name → record
 *   species.get('CHARIZARD_MEGA_X')        // { name, natDex, types, stats, abilities … }
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { DECOMPS } from './dexFile.mjs';

export const EXPANSION = path.join(DECOMPS, 'pokeemerald-expansion');
// Headers the expansion generates at build time; species_info.h doesn't need their contents.
const GENERATED_HEADERS = ['map_groups.h', 'constants/map_groups.h', 'constants/region_map_sections.h'];
const UPDATED = ['TYPES', 'STATS', 'ABILITIES', 'EGG_GROUPS', 'FRIENDSHIP', 'EVS', 'EXP_YIELDS'];

/** National dex order: NATIONAL_DEX_X → number. */
export function nationalNumbers() {
  const src = fs.readFileSync(path.join(EXPANSION, 'include/constants/pokedex.h'), 'utf8');
  const body = src.slice(src.indexOf('enum NationalDexOrder'));
  const names = [...body.slice(0, body.indexOf('};')).matchAll(/^\s*(NATIONAL_DEX_\w+)\s*,/gm)].map(m => m[1]);
  if (names[0] !== 'NATIONAL_DEX_NONE') throw new Error('pokedex.h: unexpected NationalDexOrder');
  return new Map(names.map((n, i) => [n, i]));
}

/** species_info.h preprocessed with every P_UPDATED_* = gen. */
function preprocess(gen) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'species-expansion-'));
  try {
    for (const h of GENERATED_HEADERS) {
      fs.mkdirSync(path.dirname(path.join(tmp, h)), { recursive: true });
      fs.writeFileSync(path.join(tmp, h), '');
    }
    const wrapper = path.join(tmp, `species_gen${gen}.c`);
    fs.writeFileSync(wrapper, [
      '#include "global.h"',
      ...UPDATED.flatMap(u => [`#undef P_UPDATED_${u}`, `#define P_UPDATED_${u} GEN_${gen}`]),
      'const struct SpeciesInfo gSpeciesInfo[] = {',
      '#include "data/pokemon/species_info.h"',
      '',
    ].join('\n'));
    return execFileSync('cpp', ['-P', '-w', '-Iinclude', '-Isrc', `-I${tmp}`, wrapper], {
      cwd: EXPANSION, maxBuffer: 64 * 1024 * 1024, encoding: 'utf8',
    });
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

// Constants left as identifiers after cpp; each becomes the string after its prefix.
const SYMBOLS = /\b(?:TYPE|ABILITY|EGG_GROUP|GROWTH|BODY_COLOR)_(\w+)/g;

/** Evaluates a preprocessed constant expression; TYPE_X / ABILITY_X … become the string 'X'. */
export const evaluate = expr => {
  const js = expr.replace(SYMBOLS, "'$1'").replace(/\b0x([0-9a-f]+)\b/gi, (_, h) => String(parseInt(h, 16)));
  if (!/^[\d\s().<>=!?:|&+\-*/]+$/.test(js.replace(/'\w+'/g, '0'))) throw new Error(`not a constant expression: ${expr}`);
  return Function(`return (${js});`)(); // eslint-disable-line no-new-func
};

/** Splits `text` on commas outside (), {} and string literals. */
function splitTop(text) {
  const items = [];
  let depth = 0, quote = null, start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) { if (ch === '\\') i++; else if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(' || ch === '{') depth++;
    else if (ch === ')' || ch === '}') depth--;
    else if (ch === ',' && depth === 0) { items.push(text.slice(start, i).trim()); start = i + 1; }
  }
  items.push(text.slice(start).trim());
  return items.filter(Boolean);
}

/** Index just past the brace matching the `{` at `open`. */
function closing(text, open) {
  let depth = 0, quote = null;
  for (let i = open; i < text.length; i++) {
    const ch = text[i];
    if (quote) { if (ch === '\\') i++; else if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '{') depth++;
    else if (ch === '}' && --depth === 0) return i + 1;
  }
  throw new Error('unbalanced braces');
}

/** A designated initializer's top-level fields: `.name = value` → Map name → value text. */
const fieldsOf = body => new Map(splitTop(body).map(f => f.match(/^\.(\w+)\s*=\s*([\s\S]*)$/)).filter(Boolean).map(m => [m[1], m[2].trim()]));

/** `{ a, b, c }` → [a, b, c] evaluated; items may be `(cond ? X : Y)`. */
const list = s => splitTop(s.trim().replace(/^\{|\}$/g, '')).map(evaluate);

/** genderRatio byte → female %, -1 genderless (PERCENT_FEMALE(x) truncates x * 255 / 100). */
const FEMALE = { 0: 0, 31: 12.5, 63: 25, 127: 50, 191: 75, 223: 87.5, 254: 100, 255: -1 };

/**
 * SPECIES_ name (without the prefix) → record, in the expansion's order, for every
 * species with a national number. `base` is true for the first entry of each
 * national number (the default form).
 */
export function expansionSpecies(gen) {
  const text = preprocess(gen);
  const dexNumbers = nationalNumbers();
  const out = new Map();
  const seen = new Set();
  for (const m of text.matchAll(/\[SPECIES_(\w+)\]\s*=\s*\{/g)) {
    const open = m.index + m[0].length - 1;
    const fields = fieldsOf(text.slice(open + 1, closing(text, open) - 1));
    const raw = f => fields.get(f);
    const num = f => (raw(f) === undefined ? 0 : evaluate(raw(f)));
    const dex = raw('natDexNum');
    const natDex = dexNumbers.get(dex);
    if (!natDex) continue; // SPECIES_NONE / EGG
    const ratio = Math.trunc(num('genderRatio'));
    if (!(ratio in FEMALE)) throw new Error(`SPECIES_${m[1]}: gender ratio ${ratio}`);
    const stats = (p, keys) => Object.fromEntries(Object.entries(keys).map(([k, f]) => [k, num(`${p}${f}`)]));
    out.set(m[1], {
      name: m[1],
      dexName: dex.replace(/^NATIONAL_DEX_/, ''), // HOOPA, not the form's HOOPA_CONFINED
      natDex,
      base: !seen.has(natDex),
      types: [...new Set(list(raw('types')))],
      stats: stats('base', { HP: 'HP', ATTACK: 'Attack', DEFENSE: 'Defense', SPECIAL_ATTACK: 'SpAttack', SPECIAL_DEFENSE: 'SpDefense', SPEED: 'Speed' }),
      evYield: stats('evYield_', { HP: 'HP', ATTACK: 'Attack', DEFENSE: 'Defense', SPECIAL_ATTACK: 'SpAttack', SPECIAL_DEFENSE: 'SpDefense', SPEED: 'Speed' }),
      catchRate: num('catchRate'),
      baseExp: num('expYield'),
      female: FEMALE[ratio],
      eggCycles: num('eggCycles'),
      happiness: num('friendship'),
      growth: evaluate(raw('growthRate')),
      eggGroups: list(raw('eggGroups')),
      abilities: list(raw('abilities')), // [slot 1, slot 2, hidden]; 'NONE' when empty
      color: evaluate(raw('bodyColor')),
      height: num('height') / 10, // dm → m
      weight: num('weight') / 10, // hg → kg
      mega: raw('isMegaEvolution') === 'TRUE',
    });
    seen.add(natDex);
  }
  return out;
}
