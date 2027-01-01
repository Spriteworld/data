#!/usr/bin/env node
/**
 * Writes the battle engine's level-up learnsets from the decomps:
 *
 *   src/learnsets/levelUp/gen1.js  ← pokered      data/pokemon/base_stats/*.asm + evos_moves.asm
 *   src/learnsets/levelUp/gen2.js  ← pokecrystal  data/pokemon/evos_attacks.asm
 *   src/learnsets/levelUp/gen3.js  ← pokeemerald  src/data/pokemon/level_up_learnsets.h (+ _pointers.h)
 *   src/learnsets/levelUp/gen3FireRed.js, gen3LeafGreen.js  ← pokefirered, the same files: the species that differ from gen3.js
 *   src/learnsets/levelUp/gen4.js … gen9.js  ← see lib/learnsetSources.mjs
 *
 *   node scripts/gen-level-up-learnsets.mjs [decompsDir]
 *
 * Each file exports `LEARNSET`: national dex id → [[level, moveId], ...] in the decomp's order
 * (the order moves are offered when several share a level). Move ids are national move numbers
 * (the decomps' move constants). pokered keeps a species' starting moves outside evos_moves.asm,
 * in data/pokemon/base_stats/*.asm ("level 1 learnset"): Gen 1 lists them first as level-1 entries,
 * the shape pokecrystal and pokeemerald give their level-1 moves. From Gen 7 on, a level-0 entry is a move learned on
 * evolving into the species.
 */
import fs from 'node:fs';
import path from 'node:path';
import { readDecomp as read, DATA_ROOT, DECOMPS } from './lib/dexFile.mjs';
import { LATER_SOURCES, laterTable, writeTable } from './lib/learnsetSources.mjs';

const norm = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '');

/** `const NAME` lines after `const_def [start]` → NAME → number. */
function constTable(src, prefix = '') {
  const out = new Map();
  let n = Number((src.match(/const_def\s*(\d+)?/) ?? [])[1] ?? 0);
  for (const [, name] of src.matchAll(/^\s*const\s+([A-Z0-9_]+)/gm)) {
    out.set(name.replace(prefix, ''), n++);
  }
  return out;
}

/** dex name (normalised) → dex id. */
function dexByName(names) {
  const out = new Map();
  for (const [name, id] of names) out.set(norm(name), id);
  return out;
}

/** pokered / pokecrystal: `XEvosMoves:` blocks → evolutions skipped, learnset lines until `db 0`. */
function parseAsmLearnsets(src, suffix, dex, moves) {
  const out = {};
  const blocks = src.split(new RegExp(`^(\\w+)${suffix}:`, 'm'));
  for (let i = 1; i < blocks.length; i += 2) {
    const id = dex.get(norm(blocks[i]));
    if (!id) {
      if (/^MissingNo|^Fossil|^MonGhost/i.test(blocks[i])) continue;
      throw new Error(`No dex id for ${blocks[i]}`);
    }
    const lines = blocks[i + 1].split('\n').map(l => l.replace(/;.*/, '').trim()).filter(l => l.startsWith('db'));
    const end = lines.findIndex(l => /^db\s+0$/.test(l));
    const list = [];
    for (const l of lines.slice(end + 1)) {
      if (/^db\s+0$/.test(l)) break;
      const [, level, move] = l.match(/^db\s+(\d+),\s*([A-Z0-9_]+)$/) ?? [];
      if (!move) throw new Error(`${blocks[i]}: can't read "${l}"`);
      if (!moves.has(move)) throw new Error(`${blocks[i]}: unknown move ${move}`);
      list.push([Number(level), moves.get(move)]);
    }
    out[id] = list;
  }
  return out;
}

/** pokered base_stats: dex id → the starting moves ("level 1 learnset"), NO_MOVE left out. */
function pokeredStartingMoves(dex, moves) {
  const out = {};
  const dir = 'pokered/data/pokemon/base_stats';
  for (const file of fs.readdirSync(path.join(DECOMPS, dir)).filter(f => f.endsWith('.asm')).sort()) {
    const src = read(`${dir}/${file}`);
    const [, dexName] = src.match(/^\s*db\s+DEX_([A-Z0-9_]+)\s*;\s*pokedex id/m) ?? [];
    const [, list] = src.match(/^\s*db\s+([A-Z0-9_,\s]+?)\s*;\s*level 1 learnset/m) ?? [];
    if (!dexName || !list) throw new Error(`${file}: no pokedex id or level 1 learnset`);
    const id = dex.get(norm(dexName));
    if (!id) throw new Error(`${file}: no dex id for DEX_${dexName}`);
    out[id] = list.split(',').map(m => m.trim()).filter(m => m !== 'NO_MOVE').map((m) => {
      if (!moves.has(m)) throw new Error(`${file}: unknown move ${m}`);
      return moves.get(m);
    });
  }
  return out;
}

function gen1() {
  const dex = dexByName(constTable(read('pokered/constants/pokedex_constants.asm'), 'DEX_'));
  const moves = constTable(read('pokered/constants/move_constants.asm'));
  const learnsets = parseAsmLearnsets(read('pokered/data/pokemon/evos_moves.asm'), 'EvosMoves', dex, moves);
  const starting = pokeredStartingMoves(dex, moves);
  for (const id of Object.keys(learnsets)) {
    if (!starting[id]) throw new Error(`No base_stats starting moves for dex ${id}`);
    learnsets[id] = [...starting[id].map(move => [1, move]), ...learnsets[id]];
  }
  return learnsets;
}

function gen2() {
  const species = constTable(read('pokecrystal/constants/pokemon_constants.asm'));
  const dex = new Map([...species].filter(([, id]) => id >= 1 && id <= 251).map(([n, id]) => [norm(n), id]));
  const moves = constTable(read('pokecrystal/constants/move_constants.asm'));
  return parseAsmLearnsets(read('pokecrystal/data/pokemon/evos_attacks.asm'), 'EvosAttacks', dex, moves);
}

/** C source with only the `#if defined(X)` / `#elif defined(X)` / `#endif` branches of one game (`FIRERED`). */
function forGame(src, game) {
  let on = true;
  return src.split('\n').filter((line) => {
    const [, word, name] = line.match(/^#(if|elif|endif)\b(?:\s+defined\((\w+)\))?/) ?? [];
    if (word) on = word === 'endif' || name === game;
    return on && !word;
  }).join('\n');
}

/** @param {string} decomp - pokeemerald or pokefirered  @param {string} [game] - the build, where the decomp has two */
function gen3(decomp, game) {
  const national = new Map();
  let n = 0;
  for (const [, name] of read(`${decomp}/include/constants/pokedex.h`).matchAll(/^\s*NATIONAL_DEX_([A-Z0-9_]+),/gm)) {
    national.set(name, n++);
  }
  const moves = new Map();
  for (const [, name, id] of read(`${decomp}/include/constants/moves.h`).matchAll(/^#define MOVE_([A-Z0-9_]+)\s+(\d+)/gm)) {
    moves.set(name, Number(id));
  }
  const arrays = new Map();
  const src = forGame(read(`${decomp}/src/data/pokemon/level_up_learnsets.h`), game);
  for (const [, name, body] of src.matchAll(/static const u16 (\w+)\[\] = \{([\s\S]*?)\};/g)) {
    arrays.set(name, [...body.matchAll(/LEVEL_UP_MOVE\(\s*(\d+),\s*MOVE_([A-Z0-9_]+)\)/g)].map(([, lvl, mv]) => {
      if (!moves.has(mv)) throw new Error(`${name}: unknown move ${mv}`);
      return [Number(lvl), moves.get(mv)];
    }));
  }
  const out = {};
  const pointers = read(`${decomp}/src/data/pokemon/level_up_learnset_pointers.h`);
  for (const [, species, array] of pointers.matchAll(/\[SPECIES_([A-Z0-9_]+)\]\s*=\s*(\w+)/g)) {
    const id = national.get(species);
    if (!id || species.startsWith('OLD_UNOWN')) continue; // eggs, the unused old Unown slots
    if (!arrays.has(array)) throw new Error(`No learnset array ${array}`);
    out[id] = arrays.get(array);
  }
  return out;
}

/** The species of `table` whose learnset isn't the one in `base`. */
const differing = (table, base) => Object.fromEntries(Object.entries(table).filter(([id, list]) => JSON.stringify(list) !== JSON.stringify(base[id])));

function write(file, gen, source, table, note = '') {
  const ids = Object.keys(table).map(Number).sort((a, b) => a - b);
  const body = ids.map(id => `  ${id}: ${JSON.stringify(table[id])},`).join('\n');
  const text = `/**
 * Gen ${gen} level-up learnsets, generated from ${source} by scripts/gen-level-up-learnsets.mjs.
 * Do not edit by hand. National dex id → [[level, moveId], ...] in the decomp's order.${note && `\n * ${note}`}
 */
export const LEARNSET = {
${body}
};
`;
  fs.writeFileSync(path.join(DATA_ROOT, 'src/learnsets/levelUp', file), text);
  console.log(`${file}: ${ids.length} species`);
}

fs.mkdirSync(path.join(DATA_ROOT, 'src/learnsets/levelUp'), { recursive: true });
write('gen1.js', 1, 'pokered data/pokemon/base_stats/*.asm (level 1) + evos_moves.asm', gen1());
write('gen2.js', 2, 'pokecrystal data/pokemon/evos_attacks.asm', gen2());
const emerald = gen3('pokeemerald');
write('gen3.js', 3, 'pokeemerald src/data/pokemon/level_up_learnsets.h', emerald);
for (const [file, game] of [['gen3FireRed.js', 'FIRERED'], ['gen3LeafGreen.js', 'LEAFGREEN']]) {
  write(file, 3, `pokefirered src/data/pokemon/level_up_learnsets.h (${game})`, differing(gen3('pokefirered', game), emerald),
    'Only the species whose learnset is not the one in gen3.js (Emerald).');
}
for (const gen of [4, 5, 6, 7, 8, 9]) {
  writeTable({
    dir: 'levelUp', gen, name: 'LEARNSET', what: 'level-up learnsets', source: LATER_SOURCES[gen], script: 'gen-level-up-learnsets.mjs',
    shape: "National dex id → [[level, moveId], ...] in the game's order.", table: laterTable(gen, 'levelUp'),
  });
}
