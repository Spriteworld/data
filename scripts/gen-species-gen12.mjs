#!/usr/bin/env node
/**
 * Writes Gen 1 and Gen 2 species data from the decomps into the existing dex files:
 *
 *   src/pokedex/gen_1.js, rby.js  ← pokered      types, base_stats, capture_rate, base_exp_yield, growth
 *   src/pokedex/gen_2.js, gsc.js  ← pokecrystal  the Gen 1 fields + gender, base_egg_steps, egg_groups, happiness
 *
 * The national file is written first: a game file stores only where it differs from it
 * (scripts/lib/dexFile.mjs), so with both from one decomp rby.js / gsc.js are just the regional ids.
 *
 *   node scripts/gen-species-gen12.mjs [decompsDir]
 *
 * Gen 1 has a single Special stat; it is written to both SPECIAL_ATTACK and
 * SPECIAL_DEFENSE. Gen 1 has no genders, abilities, egg groups or EV yields, so
 * those stay empty in rby.js, except Nidoran♀/♂, whose gender is the species
 * itself. Gen 2 has no per-species base happiness: every caught Pokémon starts at
 * BASE_HAPPINESS (70).
 *
 * Entries are never added or removed; other fields (id, form, color, height,
 * weight, evolutions …) are kept. The files are re-emitted in one format
 * (scripts/lib/dexFile.mjs).
 */
import {
  readDecomp, loadDex, writeDex, setFields, c,
  genderField, baseStatsField, eggGroupsField,
} from './lib/dexFile.mjs';

const GEN2_BASE_HAPPINESS = 70; // pokecrystal constants/pokemon_data_constants.asm
const GEN2_FEMALE = { GENDER_F0: 0, GENDER_F12_5: 12.5, GENDER_F25: 25, GENDER_F50: 50, GENDER_F75: 75, GENDER_F100: 100, GENDER_UNKNOWN: -1 };

const type = t => t.replace(/_TYPE$/, ''); // PSYCHIC_TYPE → PSYCHIC

/** national id → fields, from data/pokemon/base_stats/*.asm in base_stats.asm include order. */
function parseBaseStats(decomp, gen) {
  const files = [...readDecomp(`${decomp}/data/pokemon/base_stats.asm`).matchAll(/INCLUDE "(data\/pokemon\/base_stats\/[a-z0-9_]+\.asm)"/g)].map(m => m[1]);
  if (gen === 1) files.push('data/pokemon/base_stats/mew.asm'); // pokered includes Mew separately
  const out = new Map();
  files.forEach((file, i) => {
    const src = readDecomp(`${decomp}/${file}`);
    const line = re => (src.match(re) ?? [])[1];
    const nums = line(/^\s*db\s+([\d,\s]+)\n\s*;\s*hp/m).split(',').map(Number);
    const [hp, atk, def, spe, spa, spd = spa] = nums; // Gen 1: hp atk def spd spc
    const s = {
      types: [...new Set(line(/^\s*db\s+([A-Z_]+,\s*[A-Z_]+)\s*;\s*type/m).split(',').map(t => type(t.trim())))],
      stats: { HP: hp, ATTACK: atk, DEFENSE: def, SPECIAL_ATTACK: spa, SPECIAL_DEFENSE: spd, SPEED: spe },
      catchRate: Number(line(/^\s*db\s+(\d+)\s*;\s*catch rate/m)),
      baseExp: Number(line(/^\s*db\s+(\d+)\s*;\s*base exp/m)),
      growth: line(/^\s*db\s+GROWTH_([A-Z_]+)/m),
    };
    if (gen === 2) {
      s.female = GEN2_FEMALE[line(/^\s*db\s+(GENDER_[A-Z0-9_]+)/m)];
      s.eggCycles = Number(line(/^\s*db\s+(\d+)\s*;\s*step cycles/m));
      s.eggGroups = line(/^\s*dn\s+(EGG_[A-Z_0-9]+,\s*EGG_[A-Z_0-9]+)/m).split(',').map(x => x.trim());
    }
    for (const [k, v] of Object.entries(s)) {
      if (v === undefined || Number.isNaN(v)) throw new Error(`${file}: could not read ${k}`);
    }
    out.set(i + 1, s);
  });
  return out;
}

/** Nidoran♀/♂: the only Gen 1 species whose gender is fixed by the species. */
const NIDORAN = { 29: 100, 32: 0 };

function fill(file, species, gen) {
  const dex = loadDex(file);
  for (const [name, entry] of Object.entries(dex)) {
    const s = species.get(entry.nat_dex_id);
    if (!s) throw new Error(`${file}: ${name} (#${entry.nat_dex_id}) not in decomp`);
    const fields = {
      types: s.types.map(t => c('TYPES', t)), base_stats: baseStatsField(s.stats),
      capture_rate: s.catchRate, base_exp_yield: s.baseExp, growth: c('GROWTH', s.growth),
    };
    if (gen === 2) {
      Object.assign(fields, {
        gender: genderField(s.female),
        base_egg_steps: s.eggCycles * 256,
        egg_groups: eggGroupsField(s.eggGroups),
        happiness: GEN2_BASE_HAPPINESS,
      });
    } else if (entry.nat_dex_id in NIDORAN) {
      fields.gender = genderField(NIDORAN[entry.nat_dex_id]);
    }
    setFields(entry, fields);
  }
  writeDex(file, dex);
  console.log(`${file}: ${Object.keys(dex).length} species`);
}

const red = parseBaseStats('pokered', 1);
const crystal = parseBaseStats('pokecrystal', 2);
fill('gen_1.js', red, 1);
fill('rby.js', red, 1);
fill('gen_2.js', crystal, 2);
fill('gsc.js', crystal, 2);
