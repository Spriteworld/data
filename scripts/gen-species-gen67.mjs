#!/usr/bin/env node
/**
 * Writes Gen 6 and Gen 7 species data from pokeemerald-expansion into the existing dex files
 * (there is no decomp of the 3DS / Switch games; the expansion keeps every species' Gen 6
 * and Gen 7 values behind its P_UPDATED_* macros, see scripts/lib/expansion.mjs):
 *
 *   src/pokedex/gen_6.js, gen_7.js      ← the expansion preprocessed for Gen 6 / 7, every field but
 *                                         types / base_stats (all species)
 *   src/pokedex/xy.js, oras.js         ← the same, Gen 6
 *   src/pokedex/sm.js, usum.js, lgpe.js ← the same, Gen 7
 *
 *   node scripts/gen-species-gen67.mjs [decompsDir] [--check]
 *
 * Generated fields (overwritten on every run):
 *   regional   types, base_stats, gender, abilities, base_exp_yield, growth, capture_rate,
 *              effort_yield, happiness, base_egg_steps, egg_groups, color, height (m), weight (kg)
 *   gen_6/7    the same but types and base_stats (gen-species-national.mjs, same source)
 * The national file is written first: the game files store only where they differ from it
 * (scripts/lib/dexFile.mjs), i.e. the forms, Megas and XY's catch rates.
 *
 * Abilities: the two regular slots as `{ hidden: false }`, then the hidden ability as
 * `{ hidden: true }` (see dexFile.mjs abilitiesField).
 *
 * Entry → expansion species: the key itself (VENUSAUR_MEGA, RATTATA_ALOLA, ROTOM_WASH …),
 * then ALIASES, then the default form of the species whose national name is the key
 * without underscores (BURMY → BURMY_PLANT, MIMEJR → MIME_JR, TAPUKOKO → TAPU_KOKO). The
 * national id comes from that species, so a wrong nat_dex_id is corrected and reported.
 *
 * gen_6.js follows ORAS and gen_7.js USUM where the games of a generation differ (as
 * gen_4.js follows HGSS and gen_5.js B2W2).
 *
 * --check runs the same parser for Gen 4 and Gen 5 and compares it against gen_4.js
 * (pokeheartgold) and gen_5.js (pokebw2), printing every difference, without writing.
 * Expected: the catch rates CATCH_RATES doesn't cover before Gen 6 (Kyogre, Groudon,
 * Dialga, Palkia, Reshiram, Zekrom), Feebas / Milotic gaining Oblivious / Competitive
 * in Gen 6, and Skarmory's Gen 4 base EXP.
 *
 * Entries are never added or removed; other fields (id, form …) are kept.
 */
import {
  loadDex, writeDex, setFields, pick, BATTLE_FIELDS,
  abilitiesField, regionalFields, REGIONAL_FIELDS,
} from './lib/dexFile.mjs';
import { expansionSpecies } from './lib/expansion.mjs';

const REGIONAL = { 6: ['xy.js', 'oras.js'], 7: ['sm.js', 'usum.js', 'lgpe.js'] };
const LAST_ID = { 4: 493, 5: 649, 6: 721, 7: 809 };
/** Dex keys whose form the expansion names differently. */
const ALIASES = {
  PIKACHU_PARTNER: 'PIKACHU_STARTER', // Let's Go partner (the expansion's PIKACHU_PARTNER is the cap)
  EEVEE_PARTNER: 'EEVEE_STARTER',
  ZYGARDE_10: 'ZYGARDE_10_AURA_BREAK',
  MINIOR: 'MINIOR_CORE_RED', // these dexes' Minior entry is the Core form
};
/**
 * Catch rates the expansion holds only at their latest value (it has no macro for them),
 * by national name: for every file, then per file. Checked against Serebii's XY and SM dexes.
 */
const CATCH_RATES = {
  all: { BASCULIN: 25 }, // 190 from Gen 8
  'xy.js': { KYOGRE: 5, GROUDON: 5, DIALGA: 30, PALKIA: 30, RESHIRAM: 45, ZEKROM: 45 }, // 3 from ORAS
};
/** gen_6 / gen_7: the fields gen-species-national.mjs doesn't write. */
const NATIONAL_FIELDS = REGIONAL_FIELDS.filter(k => k !== 'types' && k !== 'base_stats');
/** The fields --check compares. */
const CHECK_FIELDS = BATTLE_FIELDS.filter(k => k !== 'types' && k !== 'base_stats');

/** Expansion record → the shape dexFile.mjs regionalFields takes. */
const toFields = (r, key, file) => regionalFields({
  ...r,
  baseStats: r.stats,
  abilities: abilitiesField(r.abilities.slice(0, 2), r.abilities[2]),
  catchRate: CATCH_RATES[file]?.[r.dexName] ?? CATCH_RATES.all[r.dexName] ?? r.catchRate,
}, key);

/** Dex key → expansion record. */
function resolver(species) {
  const bases = new Map();
  for (const r of species.values()) if (r.base) bases.set(r.dexName.replace(/_/g, ''), r);
  return key => species.get(key) ?? species.get(ALIASES[key]) ?? bases.get(key.replace(/_/g, ''))
    ?? (() => { throw new Error(`${key}: no such species in pokeemerald-expansion`); })();
}

function fillRegional(file, resolve) {
  const dex = loadDex(file);
  const fixed = [];
  for (const [key, entry] of Object.entries(dex)) {
    const r = resolve(key);
    if (entry.nat_dex_id !== r.natDex) {
      fixed.push(`${key} #${entry.nat_dex_id} → #${r.natDex}`);
      entry.nat_dex_id = r.natDex;
    }
    setFields(entry, toFields(r, key, file), REGIONAL_FIELDS);
  }
  writeDex(file, dex);
  console.log(`${file}: ${Object.keys(dex).length} species${fixed.length ? `; nat_dex_id fixed: ${fixed.join(', ')}` : ''}`);
}

/** national id → the default-form record. */
const byNational = species => new Map([...species.values()].filter(r => r.base).map(r => [r.natDex, r]));

function fillNational(gen, species) {
  const file = `gen_${gen}.js`;
  const dex = loadDex(file);
  const base = byNational(species);
  for (const [key, entry] of Object.entries(dex)) {
    const r = base.get(entry.nat_dex_id);
    if (!r) throw new Error(`${file} ${key}: no species #${entry.nat_dex_id}`);
    setFields(entry, pick(toFields(r, key, file), NATIONAL_FIELDS), NATIONAL_FIELDS);
  }
  writeDex(file, dex);
  console.log(`${file}: ${Object.keys(dex).length} species`);
}

const plain = v => JSON.stringify(v, (k, x) => (x?.ref ? x.ref : x));

/** Prints where the expansion's Gen 4 / 5 output differs from the decomp-built national file. */
function check(gen, species) {
  const dex = loadDex(`gen_${gen}.js`);
  const base = byNational(species);
  const diffs = {};
  for (const [key, entry] of Object.entries(dex)) {
    const want = toFields(base.get(entry.nat_dex_id), key, `gen_${gen}.js`);
    if (gen < 5) want.abilities = want.abilities.filter(a => !a.hidden); // no hidden abilities before Gen 5
    for (const k of CHECK_FIELDS) {
      if (plain(entry[k]) !== plain(want[k])) (diffs[k] ??= []).push(key);
    }
  }
  const n = Object.values(diffs).flat().length;
  console.log(`gen_${gen}.js: ${n ? `${n} differences` : 'matches the expansion'}`);
  for (const [k, keys] of Object.entries(diffs)) console.log(`  ${k} (${keys.length}): ${keys.join(' ')}`);
}

if (process.argv.includes('--check')) {
  for (const gen of [4, 5]) check(gen, expansionSpecies(gen));
} else {
  for (const gen of [6, 7]) {
    const species = expansionSpecies(gen);
    const resolve = resolver(species);
    fillNational(gen, species);
    for (const file of REGIONAL[gen]) fillRegional(file, resolve);
  }
}
