#!/usr/bin/env node
/**
 * Writes Gen 3 species battle data from the decomps into the existing dex files:
 *
 *   src/pokedex/gen_3.js  ← pokeemerald  (national Gen 3 dex, all 386)
 *   src/pokedex/rse.js    ← pokeemerald
 *   src/pokedex/frlg.js   ← pokefirered
 *
 *   node scripts/gen-species-gen3.mjs [decompsDir]
 *
 * Generated fields (overwritten on every run, all three files):
 *   types, base_stats, gender, abilities, base_exp_yield, growth, capture_rate, effort_yield,
 *   happiness, base_egg_steps, egg_groups, color   (species_info.h)
 *   height (m), weight (kg)                         (pokedex_entries.h)
 * gen_3.js is written first: rse.js / frlg.js store only where they differ from it
 * (scripts/lib/dexFile.mjs), so rse.js is the regional ids and frlg.js FireRed's differences.
 * Alternate-form entries (`form` other than '' / 'Normal') keep their own types
 * and base_stats, which species_info.h doesn't hold.
 * Everything else in an entry (id, form, evolutions …) is kept as it is. Entries
 * are never added or removed; the whole file is re-emitted in one format
 * (scripts/lib/dexFile.mjs).
 *
 * Field shapes follow the existing dexes:
 *   gender       [{ name: GENDERS.MALE, ratio: 87.5 }, { name: GENDERS.FEMALE, ratio: 12.5 }]
 *                single-gender / genderless species: one entry with ratio 100
 *   abilities    [{ hidden: false, name: 'OVERGROW' }]
 *   effort_yield [{ type: [STATS.SPECIAL_ATTACK], value: 1 }]   (non-zero stats only)
 *   egg_groups   ['monster', 'grass']; undiscovered (no eggs) is []
 *   base_egg_steps  egg cycles × 256
 */
import {
  readDecomp as read, loadDex, writeDex, setFields, c,
  genderField, baseStatsField, effortField, eggGroupsField,
} from './lib/dexFile.mjs';

// ─── Decomp parsing ─────────────────────────────────────────────────────────
const STAT_FIELDS = [
  ['HP', 'HP'], ['Attack', 'ATTACK'], ['Defense', 'DEFENSE'],
  ['SpAttack', 'SPECIAL_ATTACK'], ['SpDefense', 'SPECIAL_DEFENSE'], ['Speed', 'SPEED'],
];
const STANDARD_FRIENDSHIP = 70; // include/constants/pokemon.h

/** NATIONAL_DEX_X → { height (m), weight (kg) }, from pokedex_entries.h (decimetres / hectograms). */
function parseDexEntries(decomp) {
  const out = new Map();
  const src = read(`${decomp}/src/data/pokemon/pokedex_entries.h`);
  for (const [, name, body] of src.matchAll(/\[NATIONAL_DEX_([A-Z0-9_]+)\]\s*=\s*\{([^}]*)\}/g)) {
    const n = k => Number((body.match(new RegExp(`\\.${k}\\s*=\\s*(\\d+)`)) ?? [])[1]);
    out.set(name, { height: n('height') / 10, weight: n('weight') / 10 });
  }
  return out;
}

/** national id → species fields, from a Gen 3 decomp's species_info.h. */
function parseSpecies(decomp) {
  const national = new Map();
  let n = 0;
  for (const [, name] of read(`${decomp}/include/constants/pokedex.h`).matchAll(/^\s*NATIONAL_DEX_([A-Z0-9_]+),/gm)) {
    national.set(name, n++);
  }
  const dexEntries = parseDexEntries(decomp);
  const out = new Map();
  const src = read(`${decomp}/src/data/pokemon/species_info.h`);
  // Split per entry so one-line entries ([SPECIES_NONE] = {0}) can't swallow a neighbour.
  for (const chunk of src.split(/\n\s*\[SPECIES_/).slice(1)) {
    const [, name, body] = chunk.match(/^([A-Z0-9_]+)\]\s*=\s*([\s\S]*)$/) ?? [];
    if (!body?.trimStart().startsWith('{') || !body.includes('.baseHP')) continue;
    const id = national.get(name);
    if (!id) continue;
    const f = k => (body.match(new RegExp(`\\.${k}\\s*=\\s*([^,\\n]+)`)) ?? [])[1]?.trim();
    const list = k => (body.match(new RegExp(`\\.${k}\\s*=\\s*\\{([^}]*)\\}`)) ?? [])[1].split(',').map(s => s.trim());
    const g = f('genderRatio');
    const female = g === 'MON_GENDERLESS' ? -1 : g === 'MON_MALE' ? 0 : g === 'MON_FEMALE' ? 100
      : Number(g.match(/PERCENT_FEMALE\(([\d.]+)\)/)[1]);
    const friendship = f('friendship');
    const dexEntry = dexEntries.get(name);
    if (!dexEntry) throw new Error(`${decomp}: no pokedex entry for ${name}`);
    out.set(id, {
      types: [...new Set(list('types').map(t => t.replace(/^TYPE_/, '')))],
      baseStats: Object.fromEntries(STAT_FIELDS.map(([d, s]) => [s, Number(f(`base${d}`))])),
      evYield: Object.fromEntries(STAT_FIELDS.map(([d, s]) => [s, Number(f(`evYield_${d}`))])),
      catchRate: Number(f('catchRate')),
      baseExp: Number(f('expYield')),
      growth: f('growthRate').replace(/^GROWTH_/, ''),
      female,
      abilities: [...new Set(list('abilities').map(a => a.replace(/^ABILITY_/, '')).filter(a => a !== 'NONE'))],
      happiness: friendship === 'STANDARD_FRIENDSHIP' ? STANDARD_FRIENDSHIP : Number(friendship),
      eggCycles: Number(f('eggCycles')),
      eggGroups: list('eggGroups'),
      color: f('bodyColor').replace(/^BODY_COLOR_/, ''),
      ...dexEntry,
    });
  }
  return out;
}

// ─── Merge ──────────────────────────────────────────────────────────────────
function speciesFields(s) {
  return {
    types: s.types.map(t => c('TYPES', t)),
    base_stats: baseStatsField(s.baseStats),
    gender: genderField(s.female),
    abilities: s.abilities.map(name => ({ hidden: false, name })),
    base_exp_yield: s.baseExp,
    growth: c('GROWTH', s.growth),
    capture_rate: s.catchRate,
    effort_yield: effortField(s.evYield),
    // Regional dexes only (setFields skips keys the entry doesn't have):
    happiness: s.happiness,
    base_egg_steps: s.eggCycles * 256,
    egg_groups: eggGroupsField(s.eggGroups),
    color: c('COLORS', s.color),
    height: s.height,
    weight: s.weight,
  };
}

function fill(file, species) {
  const dex = loadDex(file);
  let n = 0;
  for (const [name, entry] of Object.entries(dex)) {
    const s = species.get(entry.nat_dex_id);
    if (!s) throw new Error(`${file}: ${name} (#${entry.nat_dex_id}) not in decomp`);
    const fields = speciesFields(s);
    if (entry.form && entry.form !== 'Normal') {
      // Alternate forms (Castform weather, Deoxys Attack/Defense/Speed) share the
      // national id; species_info.h only has the base form's types and stats.
      delete fields.types;
      delete fields.base_stats;
    }
    setFields(entry, fields, Object.keys(fields));
    n++;
  }
  writeDex(file, dex);
  console.log(`${file}: ${n} species`);
}

const emerald = parseSpecies('pokeemerald');
const firered = parseSpecies('pokefirered');
fill('gen_3.js', emerald);
fill('rse.js', emerald);
fill('frlg.js', firered);
