#!/usr/bin/env node
/**
 * Writes the battle engine's level-up learnsets from the decomps:
 *
 *   src/learnsets/levelUp/gen1.js  ← pokered      data/pokemon/base_stats/*.asm + evos_moves.asm
 *   src/learnsets/levelUp/gen2.js  ← pokecrystal  data/pokemon/evos_attacks.asm
 *   src/learnsets/levelUp/gen3.js  ← pokeemerald  src/data/pokemon/level_up_learnsets.h (+ _pointers.h)
 *
 *   node scripts/gen-level-up-learnsets.mjs [decompsDir]
 *
 * Each file exports `LEARNSET`: national dex id → [[level, moveId], ...] in the decomp's order
 * (the order moves are offered when several share a level). Move ids are national move numbers
 * (the decomps' move constants). pokered keeps a species' starting moves outside evos_moves.asm,
 * in data/pokemon/base_stats/*.asm ("level 1 learnset"): Gen 1 lists them first as level-1 entries,
 * the shape pokecrystal and pokeemerald give their level-1 moves.
 *
 * These replace nothing: the hand-written RBY / GSC / FRLG learnsets in src/learnsets/ stay as
 * they are for their current users.
 */
import fs from 'node:fs';
import path from 'node:path';
import { readDecomp as read, DATA_ROOT, DECOMPS } from './lib/dexFile.mjs';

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

function gen3() {
  const national = new Map();
  let n = 0;
  for (const [, name] of read('pokeemerald/include/constants/pokedex.h').matchAll(/^\s*NATIONAL_DEX_([A-Z0-9_]+),/gm)) {
    national.set(name, n++);
  }
  const moves = new Map();
  for (const [, name, id] of read('pokeemerald/include/constants/moves.h').matchAll(/^#define MOVE_([A-Z0-9_]+)\s+(\d+)/gm)) {
    moves.set(name, Number(id));
  }
  const arrays = new Map();
  const src = read('pokeemerald/src/data/pokemon/level_up_learnsets.h');
  for (const [, name, body] of src.matchAll(/static const u16 (\w+)\[\] = \{([\s\S]*?)\};/g)) {
    arrays.set(name, [...body.matchAll(/LEVEL_UP_MOVE\(\s*(\d+),\s*MOVE_([A-Z0-9_]+)\)/g)].map(([, lvl, mv]) => {
      if (!moves.has(mv)) throw new Error(`${name}: unknown move ${mv}`);
      return [Number(lvl), moves.get(mv)];
    }));
  }
  const out = {};
  const pointers = read('pokeemerald/src/data/pokemon/level_up_learnset_pointers.h');
  for (const [, species, array] of pointers.matchAll(/\[SPECIES_([A-Z0-9_]+)\]\s*=\s*(\w+)/g)) {
    const id = national.get(species);
    if (!id || species.startsWith('OLD_UNOWN')) continue; // eggs, the unused old Unown slots
    if (!arrays.has(array)) throw new Error(`No learnset array ${array}`);
    out[id] = arrays.get(array);
  }
  return out;
}

function write(file, gen, source, table) {
  const ids = Object.keys(table).map(Number).sort((a, b) => a - b);
  const body = ids.map(id => `  ${id}: ${JSON.stringify(table[id])},`).join('\n');
  const text = `/**
 * Gen ${gen} level-up learnsets, generated from ${source} by scripts/gen-level-up-learnsets.mjs.
 * Do not edit by hand. National dex id → [[level, moveId], ...] in the decomp's order.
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
write('gen3.js', 3, 'pokeemerald src/data/pokemon/level_up_learnsets.h', gen3());
