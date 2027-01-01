#!/usr/bin/env node
/**
 * Writes the egg moves (what a baby can take from its father) from the decomps:
 *
 *   src/learnsets/eggMoves/gen2.js  ← pokecrystal  data/pokemon/egg_moves.asm
 *   src/learnsets/eggMoves/gen3.js  ← pokefirered  src/data/pokemon/egg_moves.h
 *   src/learnsets/eggMoves/gen4.js … gen9.js  ← see lib/learnsetSources.mjs
 *
 *   node scripts/gen-egg-moves.mjs
 *
 * Each file exports `EGG_MOVES`: national dex id → the national move ids, in the game's order. Only the first stage of
 * a family has a list, as in the games (an egg is always one). FireRed / LeafGreen and Emerald share the table.
 */
import fs from 'node:fs';
import path from 'node:path';
import { readDecomp as read, DATA_ROOT } from './lib/dexFile.mjs';
import { LATER_SOURCES, crystalEggMoves, laterTable, writeTable } from './lib/learnsetSources.mjs';

const national = new Map();
let n = 0;
for (const [, name] of read('pokefirered/include/constants/pokedex.h').matchAll(/^\s*NATIONAL_DEX_([A-Z0-9_]+),/gm)) {
  national.set(name, n++);
}
const moves = new Map();
for (const [, name, id] of read('pokefirered/include/constants/moves.h').matchAll(/^#define MOVE_([A-Z0-9_]+)\s+(\d+)/gm)) {
  moves.set(name, Number(id));
}

const table = {};
const src = read('pokefirered/src/data/pokemon/egg_moves.h');
for (const [, species, body] of src.matchAll(/^\s+egg_moves\(([A-Z0-9_]+),([^)]*)\)/gm)) {
  const id = national.get(species);
  if (!id) throw new Error(`No national dex id for SPECIES_${species}`);
  table[id] = [...body.matchAll(/MOVE_([A-Z0-9_]+)/g)].map(([, m]) => {
    if (!moves.has(m)) throw new Error(`No id for MOVE_${m}`);
    return moves.get(m);
  });
}

const ids = Object.keys(table).map(Number).sort((a, b) => a - b);
const dir = path.join(DATA_ROOT, 'src/learnsets/eggMoves');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'gen3.js'), `/**
 * Gen 3 egg moves, generated from pokefirered src/data/pokemon/egg_moves.h by scripts/gen-egg-moves.mjs.
 * Do not edit by hand. National dex id (first stage of a family) → the move ids its egg can take from its father.
 */
export const EGG_MOVES = {
${ids.map(id => `  ${id}: ${JSON.stringify(table[id])},`).join('\n')}
};
`);
console.log(`gen3.js: ${ids.length} species`);

const more = (gen, source, eggs) => writeTable({
  dir: 'eggMoves', gen, name: 'EGG_MOVES', what: 'egg moves', source, script: 'gen-egg-moves.mjs',
  shape: 'National dex id (first stage of a family) → the move ids its egg can take from its parents.', table: eggs,
});
more(2, 'pokecrystal data/pokemon/egg_moves.asm', crystalEggMoves());
for (const gen of [4, 5, 6, 7, 8, 9]) more(gen, LATER_SOURCES[gen], laterTable(gen, 'eggMoves'));
