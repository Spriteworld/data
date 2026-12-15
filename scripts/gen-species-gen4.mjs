#!/usr/bin/env node
/**
 * Writes Gen 4 species data from the decomps into the existing dex files:
 *
 *   src/pokedex/gen_4.js  ← pokeheartgold  (national Gen 4 dex, all 493; files/poketool/personal/personal.json)
 *   src/pokedex/dp.js     ← pokeplatinum   (res/pokemon/<species>/data.json, forms/<form>/data.json)
 *   src/pokedex/plat.js   ← pokeplatinum
 *   src/pokedex/hgss.js   ← pokeheartgold
 *   height / weight for all four ← pokeheartgold files/application/zukanlist/zkn_data/zukan_data.json
 *     (pokeplatinum only stores imperial units)
 *
 *   node scripts/gen-species-gen4.mjs [decompsDir]
 *
 * Generated fields (overwritten on every run, all four files): types, base_stats, gender,
 * abilities, base_exp_yield, growth, capture_rate, effort_yield, happiness, base_egg_steps,
 * egg_groups, color, height (m), weight (kg). Species missing from gen_4.js are added.
 * gen_4.js is written first: the game files store only where they differ from it
 * (scripts/lib/dexFile.mjs), i.e. Platinum's few differences from HeartGold and the forms.
 *
 * Forms: an entry keyed <SPECIES>_<FORM> (ROTOM_HEAT, WORMADAM_SANDY …) takes that
 * form's data when the decomp has a separate record for it, else the base species'
 * (Burmy's cloaks share one record).
 *
 * gen_5.js, bw.js and b2w2.js are written by gen-species-gen5.mjs (pokebw2); gen_5 … gen_9
 * types and base stats by gen-species-national.mjs (pokeemerald-expansion).
 *
 * Field shapes are those of gen-species-gen3.mjs; files are re-emitted in one
 * format (scripts/lib/dexFile.mjs).
 */
import fs from 'fs';
import path from 'path';
import {
  DECOMPS, readDecomp, loadDex, writeDex, setFields, sortByNational, c,
  genderField, baseStatsField, effortField, eggGroupsField,
} from './lib/dexFile.mjs';

const json = p => JSON.parse(readDecomp(p));
const strip = (s, prefix) => s.replace(prefix, '');
const uniq = xs => [...new Set(xs)];

// HGSS personal.json stores body colour as an index.
const COLOR_INDEX = ['RED', 'BLUE', 'YELLOW', 'GREEN', 'BLACK', 'BROWN', 'PURPLE', 'GRAY', 'WHITE', 'PINK'];
const PT_FEMALE = {
  GENDER_RATIO_MALE_ONLY: 0, GENDER_RATIO_FEMALE_12_5: 12.5, GENDER_RATIO_FEMALE_25: 25,
  GENDER_RATIO_FEMALE_50: 50, GENDER_RATIO_FEMALE_75: 75, GENDER_RATIO_FEMALE_ONLY: 100,
  GENDER_RATIO_NO_GENDER: -1,
};
// HGSS keeps two Gen 4 ability spellings that later games (and pokeplatinum) expanded.
const HG_ABILITY_ALIASES = { COMPOUNDEYES: 'COMPOUND_EYES', LIGHTNINGROD: 'LIGHTNING_ROD' };
// HGSS names Deoxys' forms by abbreviation.
const HG_FORM_ALIASES = { ATTACK: 'ATK', DEFENSE: 'DEF', SPEED: 'SPD' };

/**
 * national id → { height (m), weight (kg) }. Giratina lists both formes; the base entry is Altered.
 * The JSON has their sizes under each other's names (its `altered` is 6.9 m / 650 kg, Origin's size), so
 * Altered's 4.5 m / 750 kg is read from `origin`.
 */
const forme = v => (typeof v === 'object' ? v.origin : v);
const sizes = json('pokeheartgold/files/application/zukanlist/zkn_data/zukan_data.json').mon_stats
  .map(m => ({ height: forme(m.height) / 10, weight: forme(m.weight) / 10 }));

// ─── pokeplatinum ───────────────────────────────────────────────────────────
/** national id → lowercase species directory name (mr_mime, ho_oh …). */
const ptNames = readDecomp('pokeplatinum/generated/species.txt').trim().split('\n')
  .map(s => strip(s.trim(), 'SPECIES_').toLowerCase());

function fromPlatinum(d) {
  const stat = o => ({
    HP: o.hp, ATTACK: o.attack, DEFENSE: o.defense,
    SPECIAL_ATTACK: o.special_attack, SPECIAL_DEFENSE: o.special_defense, SPEED: o.speed,
  });
  return {
    types: uniq(d.types.map(t => strip(t, 'TYPE_'))),
    baseStats: stat(d.base_stats),
    evYield: stat(d.ev_yields),
    catchRate: d.catch_rate,
    baseExp: d.base_exp_reward,
    growth: strip(d.exp_rate, 'EXP_RATE_'),
    female: PT_FEMALE[d.gender_ratio],
    abilities: uniq(d.abilities.map(a => strip(a, 'ABILITY_'))).filter(a => a !== 'NONE'),
    happiness: d.base_friendship,
    eggCycles: d.hatch_cycles,
    eggGroups: d.egg_groups,
    color: strip(d.body_color, 'MON_COLOR_'),
  };
}

/** (nat id, form suffix | null) → species record */
function platinum(id, form) {
  const dir = path.join('pokeplatinum/res/pokemon', ptNames[id]);
  const formFile = form && path.join(dir, 'forms', form.toLowerCase(), 'data.json');
  const file = formFile && fs.existsSync(path.join(DECOMPS, formFile)) ? formFile : path.join(dir, 'data.json');
  return fromPlatinum(json(file));
}

// ─── pokeheartgold ──────────────────────────────────────────────────────────
const personal = json('pokeheartgold/files/poketool/personal/personal.json').baseStats;
const hgByName = new Map(personal.map((p, i) => [p.species, i]));

function fromHeartGold(p) {
  return {
    types: uniq(p.types.map(t => strip(t, 'TYPE_'))),
    baseStats: {
      HP: p.hp, ATTACK: p.atk, DEFENSE: p.def, SPECIAL_ATTACK: p.spatk, SPECIAL_DEFENSE: p.spdef, SPEED: p.speed,
    },
    evYield: {
      HP: p.hp_yield, ATTACK: p.atk_yield, DEFENSE: p.def_yield,
      SPECIAL_ATTACK: p.spatk_yield, SPECIAL_DEFENSE: p.spdef_yield, SPEED: p.speed_yield,
    },
    catchRate: p.catchRate,
    baseExp: p.expYield,
    growth: p.growthRate,
    // fraction female; 2 = genderless
    female: p.genderRatio === 2 ? -1 : p.genderRatio * 100,
    abilities: uniq(p.abilities.map(a => strip(a, 'ABILITY_')).map(a => HG_ABILITY_ALIASES[a] ?? a)).filter(a => a !== 'NONE'),
    happiness: p.friendship,
    eggCycles: p.eggCycles,
    eggGroups: p.eggGroups,
    color: COLOR_INDEX[p.color],
  };
}

function heartgold(id, form) {
  const base = personal[id].species;
  const formRow = form && (hgByName.get(`${base}_${form}`) ?? hgByName.get(`${base}_${HG_FORM_ALIASES[form]}`));
  return fromHeartGold(personal[formRow ?? id]);
}

// ─── Merge ──────────────────────────────────────────────────────────────────
/** The form suffix of a dex key (ROTOM_HEAT → HEAT), or null for the base species. */
function formOf(key, id) {
  const base = ptNames[id].toUpperCase();
  return key.startsWith(`${base}_`) ? key.slice(base.length + 1) : null;
}

function speciesFields(s, id) {
  if (s.female === undefined || !s.color) throw new Error(`#${id}: unmapped gender or colour`);
  return {
    types: s.types.map(t => c('TYPES', t)),
    base_stats: baseStatsField(s.baseStats),
    gender: genderField(s.female),
    abilities: s.abilities.map(name => ({ hidden: false, name })),
    base_exp_yield: s.baseExp,
    growth: c('GROWTH', s.growth),
    capture_rate: s.catchRate,
    effort_yield: effortField(s.evYield),
    happiness: s.happiness,
    base_egg_steps: s.eggCycles * 256,
    egg_groups: eggGroupsField(s.eggGroups),
    color: c('COLORS', s.color),
    ...sizes[id],
  };
}
const REGIONAL = Object.keys(speciesFields(heartgold(1), 1));

function fillRegional(file, source) {
  const dex = loadDex(file);
  for (const [key, entry] of Object.entries(dex)) {
    const id = entry.nat_dex_id;
    if (!(id >= 1 && id <= 493)) throw new Error(`${file}: ${key} has national id ${id}`);
    setFields(entry, speciesFields(source(id, formOf(key, id)), id), REGIONAL);
  }
  writeDex(file, dex);
  console.log(`${file}: ${Object.keys(dex).length} species`);
}

/** National entry: nat_dex_id, species and the generated fields. */
function nationalEntry(id) {
  return { nat_dex_id: id, species: ptNames[id], ...speciesFields(heartgold(id), id) };
}

function fillGen4National() {
  const file = 'gen_4.js';
  const dex = loadDex(file);
  const seen = new Set();
  for (const [key, entry] of Object.entries(dex)) {
    const id = entry.nat_dex_id;
    seen.add(id);
    setFields(entry, speciesFields(heartgold(id, formOf(key, id)), id), REGIONAL);
  }
  const added = [];
  for (let id = 1; id <= 493; id++) {
    if (seen.has(id)) continue;
    dex[ptNames[id].toUpperCase()] = nationalEntry(id);
    added.push(ptNames[id]);
  }
  writeDex(file, sortByNational(dex));
  console.log(`${file}: ${Object.keys(dex).length} species${added.length ? `, added ${added.join(', ')}` : ''}`);
}


// Cross-check the two decomps before writing: they should agree on Gen 4 species data.
const disagreements = [];
for (let id = 1; id <= 493; id++) {
  const a = speciesFields(platinum(id), id);
  const b = speciesFields(heartgold(id), id);
  for (const k of REGIONAL) {
    if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) disagreements.push(`${ptNames[id]}.${k}`);
  }
}
if (disagreements.length) console.log(`pokeplatinum vs pokeheartgold differ on: ${disagreements.join(', ')}`);

fillGen4National();
fillRegional('dp.js', platinum);
fillRegional('plat.js', platinum);
fillRegional('hgss.js', heartgold);
