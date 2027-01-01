#!/usr/bin/env node
/**
 * Writes the TM / HM learnsets (which machines a species can learn) from the decomps:
 *
 *   src/learnsets/machines/gen1.js  ← pokered      data/pokemon/base_stats/*.asm
 *   src/learnsets/machines/gen2.js  ← pokecrystal  data/pokemon/base_stats/*.asm
 *   src/learnsets/machines/gen3.js  ← pokefirered  src/data/pokemon/tmhm_learnsets.h
 *   src/learnsets/machines/gen4.js … gen9.js  ← see lib/learnsetSources.mjs
 *
 *   node scripts/gen-machine-learnsets.mjs [decompsDir]
 *
 * Each file exports `MACHINE_LEARNSET`: national dex id → the national move ids of the TMs and HMs it can learn,
 * in machine order (TM01 … TM50, HM01 … HM08). A machine's constant names its move (`TM06_TOXIC` → MOVE_TOXIC), so
 * the table holds moves, not item numbers: the bag checks a TM by the move it teaches. FireRed / LeafGreen and
 * Emerald share the Gen 3 machines and the same compatibility.
 */
import fs from 'node:fs';
import path from 'node:path';
import { readDecomp as read, DATA_ROOT } from './lib/dexFile.mjs';
import { LATER_SOURCES, asmMachines, crystalTutorMoves, ids, laterTable, writeTable } from './lib/learnsetSources.mjs';

function gen3() {
  const national = new Map();
  let n = 0;
  for (const [, name] of read('pokefirered/include/constants/pokedex.h').matchAll(/^\s*NATIONAL_DEX_([A-Z0-9_]+),/gm)) {
    national.set(name, n++);
  }
  const moves = new Map();
  for (const [, name, id] of read('pokefirered/include/constants/moves.h').matchAll(/^#define MOVE_([A-Z0-9_]+)\s+(\d+)/gm)) {
    moves.set(name, Number(id));
  }
  const machineMove = (machine) => {
    const name = machine.replace(/^(TM|HM)\d\d_/, '');
    if (!moves.has(name)) throw new Error(`No move for machine ${machine}`);
    return moves.get(name);
  };
  const order = (machine) => (machine.startsWith('HM') ? 100 : 0) + Number(machine.slice(2, 4));

  const out = {};
  const src = read('pokefirered/src/data/pokemon/tmhm_learnsets.h');
  for (const [, species, body] of src.matchAll(/\[SPECIES_([A-Z0-9_]+)\]\s*=\s*TMHM_LEARNSET\(([\s\S]*?)\),?\s*(?=\[SPECIES_|\};)/g)) {
    if (species === 'NONE' || species.startsWith('OLD_UNOWN')) continue; // the unused old Unown slots
    const id = national.get(species);
    if (!id) throw new Error(`No national dex id for SPECIES_${species}`);
    const machines = [...body.matchAll(/TMHM\(([A-Z0-9_]+)\)/g)].map(([, m]) => m);
    out[id] = machines.sort((a, b) => order(a) - order(b)).map(machineMove);
  }
  return out;
}

function write(file, gen, source, table) {
  const ids = Object.keys(table).map(Number).sort((a, b) => a - b);
  const body = ids.map(id => `  ${id}: ${JSON.stringify(table[id])},`).join('\n');
  const text = `/**
 * Gen ${gen} TM / HM learnsets, generated from ${source} by scripts/gen-machine-learnsets.mjs.
 * Do not edit by hand. National dex id → the move ids of the TMs and HMs it can learn, in machine order.
 */
export const MACHINE_LEARNSET = {
${body}
};
`;
  fs.writeFileSync(path.join(DATA_ROOT, 'src/learnsets/machines', file), text);
  console.log(`${file}: ${ids.length} species`);
}

fs.mkdirSync(path.join(DATA_ROOT, 'src/learnsets/machines'), { recursive: true });
write('gen3.js', 3, 'pokefirered src/data/pokemon/tmhm_learnsets.h', gen3());

const more = (gen, source, table) => writeTable({
  dir: 'machines', gen, name: 'MACHINE_LEARNSET', what: 'TM / HM learnsets', source, script: 'gen-machine-learnsets.mjs',
  shape: 'National dex id → the move ids of the TMs and HMs it can learn.', table,
});
const mapLists = (table, fn) => Object.fromEntries(Object.entries(table).map(([id, list]) => [id, ids(fn(list))]));
const tutors = new Set(crystalTutorMoves()); // pokecrystal keeps the tutors' moves in the same list
more(1, 'pokered data/pokemon/base_stats', mapLists(asmMachines('pokered'), list => list));
more(2, 'pokecrystal data/pokemon/base_stats', mapLists(asmMachines('pokecrystal'), list => list.filter(m => !tutors.has(m))));
for (const gen of [4, 5, 6, 7, 8, 9]) more(gen, LATER_SOURCES[gen], laterTable(gen, 'machines', { empty: true }));
