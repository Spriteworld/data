#!/usr/bin/env node
/**
 * Writes Gen 5 species data from pokebw2 into the existing dex files:
 *
 *   src/pokedex/gen_5.js ← B2W2, every field but types / base_stats (all 649)
 *   src/pokedex/b2w2.js  ← res/pokemon/<species>/data.json, form_<n>.json   (Black 2 / White 2)
 *   src/pokedex/bw.js    ← the same, with res/pokemon/black_white.json's differences
 *                          (Black / White's own records: starter base EXP, Watchog's EVs …)
 *
 *   node scripts/gen-species-gen5.mjs [decompsDir]
 *
 * Generated fields (overwritten on every run):
 *   bw.js, b2w2.js  types, base_stats, gender, abilities, base_exp_yield, growth,
 *                   capture_rate, effort_yield, happiness, base_egg_steps,
 *                   egg_groups, color, height (m), weight (kg)
 *   gen_5.js        the same but types and base_stats, which belong to gen-species-national.mjs
 *                   (pokeemerald-expansion); this script only reports where pokebw2 disagrees.
 * gen_5.js is written first: the game files store only where they differ from it
 * (scripts/lib/dexFile.mjs), i.e. the forms and Black / White's own records.
 *
 * Abilities: the two regular slots as `{ hidden: false }`, then the hidden (Dream
 * World) ability as `{ hidden: true }` when the species has one that isn't already
 * a regular ability.
 *
 * Forms: an entry keyed <SPECIES>_<FORM> (DARMANITAN_ZEN, KYUREM_BLACK …) takes that
 * form's record (FORM_RECORDS below gives each form's form_<n>.json). The species is
 * found from the key, so a wrong nat_dex_id is corrected and reported.
 *
 * Entries are never added or removed; other fields (id, form …) are kept. Field
 * shapes are those of gen-species-gen3.mjs; files are re-emitted in one format
 * (scripts/lib/dexFile.mjs).
 */
import {
  readDecomp, loadDex, writeDex, setFields, pick,
  abilitiesField, regionalFields, REGIONAL_FIELDS,
} from './lib/dexFile.mjs';

const ROOT = 'pokebw2/res/pokemon';
const LAST_ID = 649;
const json = p => JSON.parse(readDecomp(p));
const strip = (s, prefix) => String(s).replace(prefix, '');

/** national id → species directory name (bulbasaur, mr_mime, ho_oh …); [0] is 'none'. */
const names = readDecomp('pokebw2/generated/species.txt').split('\n')
  .filter(l => l.startsWith('SPECIES_'))
  .map(l => strip(l.split(/\s/)[0], 'SPECIES_').toLowerCase());
const idByName = new Map(names.slice(1, LAST_ID + 1).map((n, i) => [n.toUpperCase(), i + 1]));

/** gender_ratio → female %, -1 genderless. */
const FEMALE = {
  GENDER_RATIO_MALE_ONLY: 0, GENDER_RATIO_FEMALE_ONLY: 100, GENDER_RATIO_GENDERLESS: -1,
  31: 12.5, 63: 25, 127: 50, 191: 75,
};
// pokebw2 keeps the Gen 3–5 spellings that later games expanded.
const ABILITY_ALIASES = { COMPOUNDEYES: 'COMPOUND_EYES', LIGHTNINGROD: 'LIGHTNING_ROD' };
/** Dex key form suffix → form_<n>.json, per species. */
const FORM_RECORDS = {
  CASTFORM: { SUNNY: 1, RAINY: 2, SNOWY: 3 },
  DEOXYS: { ATTACK: 1, DEFENSE: 2, SPEED: 3 },
  WORMADAM: { SANDY: 1, TRASH: 2 },
  SHAYMIN: { SKY: 1 },
  GIRATINA: { ORIGIN: 1 },
  ROTOM: { HEAT: 1, WASH: 2, FROST: 3, FAN: 4, MOW: 5 },
  BASCULIN: { BLUE_STRIPED: 1 },
  DARMANITAN: { ZEN: 1 },
  TORNADUS: { THERIAN: 1 },
  THUNDURUS: { THERIAN: 1 },
  LANDORUS: { THERIAN: 1 },
  KYUREM: { WHITE: 1, BLACK: 2 },
  KELDEO: { RESOLUTE: 1 },
  MELOETTA: { PIROUETTE: 1 },
};

const blackWhite = json(`${ROOT}/black_white.json`);

/** A species record as the shared field builders take it. */
function fromRecord(d) {
  const stat = o => ({
    HP: o.hp, ATTACK: o.attack, DEFENSE: o.defense,
    SPECIAL_ATTACK: o.special_attack, SPECIAL_DEFENSE: o.special_defense, SPEED: o.speed,
  });
  const ability = a => { const n = strip(a, 'ABILITY_'); return ABILITY_ALIASES[n] ?? n; };
  return {
    types: [...new Set(d.types.map(t => strip(t, 'TYPE_')))],
    baseStats: stat(d.base_stats),
    evYield: stat(d.ev_yields),
    catchRate: d.catch_rate,
    baseExp: d.base_exp,
    growth: strip(d.growth_rate, 'GROWTH_'),
    female: FEMALE[d.gender_ratio],
    abilities: abilitiesField(d.abilities.map(ability), ability(d.hidden_ability)),
    happiness: d.base_friendship,
    eggCycles: d.hatch_cycles,
    eggGroups: d.egg_groups,
    color: strip(d.color, 'COLOR_'),
    height: d.height / 10,
    weight: d.weight / 10,
  };
}

/** (national id, form suffix | null, 'bw' | 'b2w2') → species record. */
function record(id, form, game) {
  const base = names[id].toUpperCase();
  let file = `${ROOT}/${names[id]}/data.json`;
  let diff = blackWhite.species[`SPECIES_${base}`];
  if (form) {
    const n = FORM_RECORDS[base]?.[form];
    if (!n) throw new Error(`${base}_${form}: no form record mapped`);
    file = `${ROOT}/${names[id]}/form_${n}.json`;
    diff = blackWhite.form_records.find(r => r.species === `SPECIES_${base}` && r.form === n)?.differences;
  }
  return fromRecord({ ...json(file), ...(game === 'bw' ? diff : {}) });
}

const speciesFields = regionalFields;

/** Dex key → [national id, form suffix | null]: the longest species name the key starts with. */
function resolve(key) {
  if (idByName.has(key)) return [idByName.get(key), null];
  const parts = key.split('_');
  for (let i = parts.length - 1; i > 0; i--) {
    const base = parts.slice(0, i).join('_');
    if (idByName.has(base)) return [idByName.get(base), parts.slice(i).join('_')];
  }
  throw new Error(`${key}: no such species in pokebw2`);
}

function fillRegional(file, game) {
  const dex = loadDex(file);
  const fixed = [];
  for (const [key, entry] of Object.entries(dex)) {
    const [id, form] = resolve(key);
    if (entry.nat_dex_id !== id) {
      fixed.push(`${key} #${entry.nat_dex_id} → #${id}`);
      entry.nat_dex_id = id;
    }
    setFields(entry, speciesFields(record(id, form, game), key), REGIONAL_FIELDS);
  }
  writeDex(file, dex);
  console.log(`${file}: ${Object.keys(dex).length} species${fixed.length ? `; nat_dex_id fixed: ${fixed.join(', ')}` : ''}`);
}

const plain = v => JSON.stringify(v, (k, x) => (x?.ref ? x.ref : x));

function fillGen5National() {
  const file = 'gen_5.js';
  const dex = loadDex(file);
  const fields = REGIONAL_FIELDS.filter(k => k !== 'types' && k !== 'base_stats');
  const disagree = [];
  for (const [key, entry] of Object.entries(dex)) {
    const id = entry.nat_dex_id;
    const f = speciesFields(record(id, null, 'b2w2'), key);
    for (const k of ['types', 'base_stats']) {
      if (plain(entry[k]) !== plain(f[k])) disagree.push(`${key}.${k}`);
    }
    setFields(entry, pick(f, fields), fields);
  }
  writeDex(file, dex);
  console.log(`${file}: ${Object.keys(dex).length} species`
    + `${disagree.length ? `; pokebw2 differs from the expansion's types/stats on: ${disagree.join(', ')}` : ''}`);
}

fillGen5National();
fillRegional('bw.js', 'bw');
fillRegional('b2w2.js', 'b2w2');
