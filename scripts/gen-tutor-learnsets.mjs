#!/usr/bin/env node
/**
 * Writes the move tutor learnsets (which tutor moves a species can learn) from the decomps:
 *
 *   src/learnsets/tutors/gen2.js  ← pokecrystal  data/pokemon/base_stats/*.asm (Goldenrod's three)
 *   src/learnsets/tutors/gen3.js  ← pokefirered  src/data/pokemon/tutor_learnsets.h
 *   src/learnsets/tutors/gen4.js … gen8.js  ← see lib/learnsetSources.mjs (Gen 1 and Scarlet / Violet have none)
 *
 *   node scripts/gen-tutor-learnsets.mjs [decompsDir]
 *
 * Each file exports `TUTOR_LEARNSET`: national dex id → the national move ids of the tutor moves it can learn, in
 * FireRed's tutor order. Species that learn none are left out. The three starters' own tutor moves (FRENZY PLANT, BLAST
 * BURN, HYDRO CANNON) aren't in FireRed's table: src/party_menu.c CanLearnTutorMove decides them by species.
 */
import fs from 'node:fs';
import path from 'node:path';
import { readDecomp as read, DATA_ROOT } from './lib/dexFile.mjs';
import { LATER_SOURCES, asmMachines, crystalTutorMoves, ids, laterTable, writeTable } from './lib/learnsetSources.mjs';

const national = new Map();
let n = 0;
for (const [, name] of read('pokefirered/include/constants/pokedex.h').matchAll(/^\s*NATIONAL_DEX_([A-Z0-9_]+),/gm)) {
  national.set(name, n++);
}
const moves = new Map();
for (const [, name, id] of read('pokefirered/include/constants/moves.h').matchAll(/^#define MOVE_([A-Z0-9_]+)\s+(\d+)/gm)) {
  moves.set(name, Number(id));
}
const src = read('pokefirered/src/data/pokemon/tutor_learnsets.h');
const order = [...src.matchAll(/\[TUTOR_MOVE_[A-Z_]+\]\s*=\s*MOVE_([A-Z_]+)/g)].map(([, m]) => m);

const rows = [];
for (const [, species, body] of src.matchAll(/\[SPECIES_([A-Z0-9_]+)\]\s*=\s*([^,]*),/g)) {
  const list = [...body.matchAll(/TUTOR\(MOVE_([A-Z_]+)\)/g)].map(([, m]) => m);
  if (!list.length) continue;
  const id = national.get(species);
  if (!id) throw new Error(`No national dex id for SPECIES_${species}`);
  for (const m of list) if (!order.includes(m) || !moves.has(m)) throw new Error(`Unknown tutor move ${m}`);
  rows.push([id, order.filter(m => list.includes(m)).map(m => moves.get(m))]);
}
const own = read('pokefirered/src/party_menu.c').matchAll(/case TUTOR_MOVE_([A-Z_]+):\s*if \(species == SPECIES_([A-Z]+)\)/g);
let starters = 0;
for (const [, move, species] of own) {
  rows.find(([id]) => id === national.get(species))[1].push(moves.get(move));
  starters++;
}
if (starters !== 3) throw new Error(`Expected 3 starters' tutor moves, found ${starters}`);
rows.sort((a, b) => a[0] - b[0]);

const dir = path.join(DATA_ROOT, 'src/learnsets/tutors');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'gen3.js'), `/**
 * Gen 3 move tutor learnsets, generated from pokefirered src/data/pokemon/tutor_learnsets.h and src/party_menu.c by
 * scripts/gen-tutor-learnsets.mjs. Do not edit by hand. National dex id → the move ids of the tutor moves it can learn.
 */
export const TUTOR_LEARNSET = {
${rows.map(([id, list]) => `  ${id}: ${JSON.stringify(list)},`).join('\n')}
};
`);
console.log(`gen3.js: ${rows.length} species`);

const more = (gen, source, table) => writeTable({
  dir: 'tutors', gen, name: 'TUTOR_LEARNSET', what: 'move tutor learnsets', source, script: 'gen-tutor-learnsets.mjs',
  shape: 'National dex id → the move ids of the tutor moves it can learn.', table,
});
const crystal = crystalTutorMoves();
more(2, 'pokecrystal data/pokemon/base_stats', Object.fromEntries(Object.entries(asmMachines('pokecrystal'))
  .map(([id, list]) => [id, ids(crystal.filter(m => list.includes(m)))]).filter(([, list]) => list.length)));
for (const gen of [4, 5, 6, 7, 8]) more(gen, LATER_SOURCES[gen], laterTable(gen, 'tutors'));
