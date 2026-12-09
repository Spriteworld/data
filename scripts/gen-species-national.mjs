#!/usr/bin/env node
/**
 * Writes the national dex files for Gen 5 – 9 from pokeemerald-expansion:
 *
 *   src/pokedex/gen_5.js … gen_9.js   every species up to that generation's last
 *                                     (#649, #721, #809, #905, #1025): nat_dex_id,
 *                                     species, types, base_stats
 *
 *   node scripts/gen-species-national.mjs [decompsDir] [--check]
 *
 * The expansion keeps each species' older values behind config macros
 * (`.baseSpDefense = P_UPDATED_STATS >= GEN_6 ? 95 : 85`, `#if P_UPDATED_TYPES >= GEN_6`
 * for Fairy). Its species_info.h is run through the C preprocessor (`cpp`, required)
 * once per generation with P_UPDATED_TYPES / P_UPDATED_STATS set to that generation,
 * so each file gets the types and stats its own games used. The default (base) form
 * of each species is used: the first entry with that national number.
 *
 * Gen 1 – 4 national files come from the original decomps (gen-species-gen12.mjs,
 * gen-species-gen3.mjs, gen-species-gen4.mjs); `--check` compares the expansion's
 * Gen 2 – 4 output against them and exits non-zero on any difference, as a test of
 * this parser.
 *
 * Existing entries keep their key, `species` and any other fields; missing species
 * are added (key = the expansion's NATIONAL_DEX_ name, species = its lowercase).
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import {
  DECOMPS, loadDex, writeDex, setFields, sortByNational, c, baseStatsField,
} from './lib/dexFile.mjs';

const EXPANSION = path.join(DECOMPS, 'pokeemerald-expansion');
const LAST_ID = { 2: 251, 3: 386, 4: 493, 5: 649, 6: 721, 7: 809, 8: 905, 9: 1025 };
// Headers the expansion generates at build time; species_info.h doesn't need their contents.
const GENERATED_HEADERS = ['map_groups.h', 'constants/map_groups.h', 'constants/region_map_sections.h'];

/** National dex order: NATIONAL_DEX_X → number. */
function nationalNumbers() {
  const src = fs.readFileSync(path.join(EXPANSION, 'include/constants/pokedex.h'), 'utf8');
  const body = src.slice(src.indexOf('enum NationalDexOrder'));
  const names = [...body.slice(0, body.indexOf('};')).matchAll(/^\s*(NATIONAL_DEX_\w+)\s*,/gm)].map(m => m[1]);
  if (names[0] !== 'NATIONAL_DEX_NONE') throw new Error('pokedex.h: unexpected NationalDexOrder');
  return new Map(names.map((n, i) => [n, i]));
}

/** species_info.h preprocessed with P_UPDATED_TYPES / P_UPDATED_STATS = gen. */
function preprocess(gen, tmp) {
  const wrapper = path.join(tmp, `species_gen${gen}.c`);
  fs.writeFileSync(wrapper, [
    '#include "global.h"',
    '#undef P_UPDATED_TYPES', '#undef P_UPDATED_STATS',
    `#define P_UPDATED_TYPES GEN_${gen}`, `#define P_UPDATED_STATS GEN_${gen}`,
    'const struct SpeciesInfo gSpeciesInfo[] = {',
    '#include "data/pokemon/species_info.h"',
    '',
  ].join('\n'));
  return execFileSync('cpp', ['-P', '-w', '-Iinclude', '-Isrc', `-I${tmp}`, wrapper], {
    cwd: EXPANSION, maxBuffer: 64 * 1024 * 1024, encoding: 'utf8',
  });
}

/** Evaluates a preprocessed constant expression; TYPE_X becomes the string 'X'. */
const evaluate = expr => {
  const js = expr.replace(/\bTYPE_(\w+)/g, "'$1'");
  if (!/^[\d\s()<>=!?:|&+\-*/]+$/.test(js.replace(/'\w+'/g, '0'))) throw new Error(`not a constant expression: ${expr}`);
  return Function(`return (${js});`)(); // eslint-disable-line no-new-func
};

/** national number → { name, types, stats } for the first (base) entry of each species. */
function parse(text, dexNumbers) {
  const out = new Map();
  const starts = [...text.matchAll(/\[SPECIES_(\w+)\]\s*=\s*\{/g)];
  starts.forEach((m, i) => {
    const chunk = text.slice(m.index, starts[i + 1]?.index ?? text.length);
    const field = f => (chunk.match(new RegExp(`\\.${f}\\s*=\\s*([^,\\n]+(?:\\{[^}]*\\})?)`)) ?? [])[1];
    const dex = field('natDexNum')?.trim();
    const id = dexNumbers.get(dex);
    if (!id || out.has(id)) return; // forms, SPECIES_NONE / EGG
    // `.types = { a, b }`, where a and b may be `(cond ? TYPE_X : TYPE_Y)`
    const typeList = chunk.match(/\.types\s*=\s*\{([^{}]*)\}/)[1];
    const types = [...new Set(typeList.split(/,(?![^(]*\))/).map(t => evaluate(t.trim())))];
    const stat = f => evaluate(field(f).trim());
    out.set(id, {
      name: dex.replace(/^NATIONAL_DEX_/, ''), // HOOPA, not the form's SPECIES_HOOPA_CONFINED
      types,
      stats: {
        HP: stat('baseHP'), ATTACK: stat('baseAttack'), DEFENSE: stat('baseDefense'),
        SPECIAL_ATTACK: stat('baseSpAttack'), SPECIAL_DEFENSE: stat('baseSpDefense'), SPEED: stat('baseSpeed'),
      },
    });
  });
  return out;
}

const fields = s => ({ types: s.types.map(t => c('TYPES', t)), base_stats: baseStatsField(s.stats) });
const plain = v => JSON.parse(JSON.stringify(v, (k, x) => (x?.ref ? x.ref : x)));

const check = process.argv.includes('--check');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'species-national-'));
try {
  for (const h of GENERATED_HEADERS) {
    fs.mkdirSync(path.dirname(path.join(tmp, h)), { recursive: true });
    fs.writeFileSync(path.join(tmp, h), '');
  }
  const dexNumbers = nationalNumbers();
  let failures = 0;

  for (const gen of check ? [2, 3, 4] : [5, 6, 7, 8, 9]) {
    const file = `gen_${gen}.js`;
    const species = parse(preprocess(gen, tmp), dexNumbers);
    const dex = loadDex(file);
    const byId = new Map(Object.entries(dex).map(([k, e]) => [e.nat_dex_id, [k, e]]));
    const changed = [];
    const added = [];
    for (let id = 1; id <= LAST_ID[gen]; id++) {
      const s = species.get(id);
      if (!s) throw new Error(`pokeemerald-expansion has no species #${id}`);
      const want = fields(s);
      const [key, entry] = byId.get(id) ?? [];
      if (!entry) {
        added.push(s.name);
        if (!check) dex[s.name] = { nat_dex_id: id, species: s.name.toLowerCase(), ...want };
        continue;
      }
      const diff = Object.keys(want).filter(k => JSON.stringify(plain(entry[k])) !== JSON.stringify(plain(want[k])));
      if (!diff.length) continue;
      changed.push(`${key} ${diff.join('+')}`);
      if (!check) setFields(entry, want);
    }
    const extra = Object.values(dex).filter(e => e.nat_dex_id > LAST_ID[gen]).length;
    if (check) {
      failures += changed.length + added.length;
      console.log(`${file}: ${changed.length || added.length ? `differs: ${[...changed, ...added.map(n => `missing ${n}`)].join(', ')}` : 'matches the expansion'}`);
      continue;
    }
    writeDex(file, sortByNational(dex));
    console.log(`${file}: ${Object.keys(dex).length} species${extra ? ` (${extra} past #${LAST_ID[gen]})` : ''}`
      + `${added.length ? `; added ${added.join(', ')}` : ''}`
      + `${changed.length ? `; changed ${changed.length}: ${changed.join(', ')}` : ''}`);
  }
  if (failures) process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
