#!/usr/bin/env node
/**
 * Pokémon Champions dex from Pokémon Showdown's data.
 *
 *   node scripts/gen-species-champions.mjs [showdownDir] [--mod=champions] [--check]
 *
 * showdownDir is a pokemon-showdown checkout (only its data/ folder is read); default
 * decomps/pokemon-showdown (a submodule). Champions has no decomp. Showdown's `data/mods/<mod>/formats-data.ts` lists what
 * the game allows: every entry without `isNonstandard` is usable. `champions` is the current regulation
 * (`championsregmb` is Regulation M-B). The species data is `data/pokedex.ts`, the same for both: the mod
 * changes no species.
 *
 * Writes src/pokedex/champions.js (GAME_DEX over gen_9.js; GAME_DEXES.champions at runtime):
 *   - one entry per usable species and form, in national order with forms after their species. The game has no
 *     dex numbering of its own, so `id` is the position in that list (from 1).
 *   - base species: gen_9's types, stats, base EXP, growth, catch rate, friendship and size (the decomp-built
 *     values; --check lists where Showdown disagrees), plus Showdown's abilities (the same as gen_9's), and its
 *     gender, egg groups and colour, which gen_9 doesn't carry, and Showdown's height / weight where gen_9 has none (species not in SV).
 *   - formes with no formats-data entry take their species' legality: those with data of their own (Meowstic-F) are
 *     listed too.
 *   - forms (Megas, regional forms, named formes): Showdown's types, stats, abilities, gender, egg groups,
 *     colour, height and weight; the rest from the species' gen_9 entry. Keys are the species key plus the
 *     forme (CHARIZARD_MEGA_X, TAUROS_PALDEA_COMBAT, GARCHOMP_MEGA_Z).
 * Nothing else reads Showdown; gen_9.js is not changed.
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import {
  DATA_ROOT, c, loadDex, writeDex, byNationalId, baseStatsField, genderField, eggGroupsField, abilitiesField,
} from './lib/dexFile.mjs';

const args = process.argv.slice(2);
const SHOWDOWN = path.resolve(args.find(a => !a.startsWith('--')) ?? path.join(DATA_ROOT, 'decomps', 'pokemon-showdown'));
const MOD = (args.find(a => a.startsWith('--mod=')) ?? '--mod=champions').slice(6);
const CHECK = args.includes('--check');

/** A Showdown data table (`export const X: Type = { … };`) as a plain object. */
function readTable(rel) {
  const src = fs.readFileSync(path.join(SHOWDOWN, 'data', rel), 'utf8');
  const body = src.slice(src.indexOf('= {') + 2).replace(/;\s*$/, '');
  return vm.runInNewContext(`(${body})`);
}

const POKEDEX = readTable('pokedex.ts');
const FORMATS = readTable(`mods/${MOD}/formats-data.ts`);
const idOf = name => name.toLowerCase().replace(/[^a-z0-9]/g, '');
const sameData = (a, b) => ['types', 'baseStats', 'abilities'].every(f => JSON.stringify(a[f]) === JSON.stringify(b[f]));
/**
 * A forme with no formats-data entry of its own takes its species' legality (Meowstic-F). Those with their own
 * types, stats or abilities are listed straight after their species; cosmetic (Vivillon, Alcremie), battle-only
 * (Mimikyu-Busted) and same-data formes (Maushold-Four) are not.
 */
const inheritedFormes = base => Object.keys(POKEDEX).filter(k => !FORMATS[k] && POKEDEX[k].forme && POKEDEX[k].baseStats
  && !POKEDEX[k].battleOnly && idOf(POKEDEX[k].baseSpecies) === base && !sameData(POKEDEX[k], POKEDEX[base]));
// formats-data groups regional relatives (Perrserker after Persian): sort by national number, forms kept after
// their species in Showdown's order.
const usable = Object.keys(FORMATS).filter(k => !FORMATS[k].isNonstandard)
  .flatMap((k, i) => [[k, i], ...inheritedFormes(k).map(f => [f, i + 0.5])])
  .sort(([a, i], [b, j]) => (POKEDEX[a]?.num ?? 0) - (POKEDEX[b]?.num ?? 0) || i - j).map(([k]) => k);

const upper = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
const STAT = { hp: 'HP', atk: 'ATTACK', def: 'DEFENSE', spa: 'SPECIAL_ATTACK', spd: 'SPECIAL_DEFENSE', spe: 'SPEED' };
const statsOf = s => Object.fromEntries(Object.entries(STAT).map(([k, v]) => [v, s.baseStats[k]]));
const femaleOf = s => (s.gender === 'N' ? -1 : s.gender === 'M' ? 0 : s.gender === 'F' ? 100
  : s.genderRatio ? s.genderRatio.F * 100 : 50);

/** Form label in the dexes' style: Alolan, Mega X, Paldean Combat, Female … */
const REGION = { Alola: 'Alolan', Galar: 'Galarian', Hisui: 'Hisuian', Paldea: 'Paldean' };
const WORD = { F: 'Female', M: 'Male', Bond: 'Battle Bond' };
const formLabel = forme => forme.split('-').map(w => REGION[w] ?? WORD[w] ?? w).join(' ');

/** The fields Showdown gives for every entry. */
const showdownFields = s => ({
  gender: genderField(femaleOf(s)),
  abilities: abilitiesField(['0', '1'].map(k => upper(s.abilities[k] ?? 'NONE')), upper(s.abilities.H ?? 'NONE')),
  egg_groups: eggGroupsField(s.eggGroups.map(upper)),
  color: c('COLORS', upper(s.color)),
});

const gen9 = byNationalId(loadDex('gen_9.js'));
const gen9Keys = new Map(Object.entries(loadDex('gen_9.js')).map(([k, e]) => [e.nat_dex_id, k]));
const plain = v => JSON.stringify(v, (k, x) => (x && x.ref ? x.ref : x));
const disagreements = [];

const dex = {};
usable.forEach((sdKey, i) => {
  const s = POKEDEX[sdKey];
  if (!s) throw new Error(`${MOD}: ${sdKey} is not in pokedex.ts`);
  const national = gen9.get(s.num);
  if (!national) throw new Error(`${sdKey}: no gen_9 entry for #${s.num}`);
  // Fields are only replaced, never edited in place, so sharing gen_9's nested values is safe.
  const entry = { id: i + 1, ...national, nat_dex_id: s.num };
  if (s.forme) {
    entry.form = formLabel(s.forme);
    Object.assign(entry, {
      types: s.types.map(t => c('TYPES', upper(t))),
      base_stats: baseStatsField(statsOf(s)),
      ...showdownFields(s),
      height: s.heightm,
      weight: s.weightkg,
    });
  } else {
    entry.form = '';
    Object.assign(entry, showdownFields(s));
    // gen_9 has height / weight only for Scarlet / Violet's species: Showdown's fill the rest.
    if (national.height === undefined) Object.assign(entry, { height: s.heightm, weight: s.weightkg });
    const sdTypes = s.types.map(t => `TYPES.${upper(t)}`), sdStats = baseStatsField(statsOf(s));
    const types = national.types.map(t => t.ref);
    if (plain(types) !== plain(sdTypes)) disagreements.push(`${sdKey} types: gen_9 ${types} / Showdown ${sdTypes}`);
    if (plain(national.base_stats) !== plain(sdStats)) disagreements.push(`${sdKey} stats: gen_9 ${Object.values(national.base_stats)} / Showdown ${Object.values(sdStats)}`);
    if (entry.weight !== s.weightkg || entry.height !== s.heightm) disagreements.push(`${sdKey} size: gen_9 ${national.height} m ${national.weight} kg / Showdown ${s.heightm} m ${s.weightkg} kg`);
  }
  const key = gen9Keys.get(s.num) + (s.forme ? `_${upper(s.forme)}` : '');
  if (dex[key]) throw new Error(`${sdKey}: duplicate key ${key}`);
  dex[key] = entry;
});

if (CHECK) {
  console.log(disagreements.length ? disagreements.join('\n') : 'gen_9 matches Showdown for every base species');
} else {
  writeDex('champions.js', dex);
  const forms = Object.values(dex).filter(e => e.form).length;
  console.log(`champions.js: ${Object.keys(dex).length} entries (${forms} forms) from ${MOD}`);
  if (disagreements.length) console.log(`${disagreements.length} base species differ from Showdown (kept gen_9's; --check lists them)`);
}
