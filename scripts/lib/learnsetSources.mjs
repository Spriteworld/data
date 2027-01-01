/**
 * What the learnset generators (gen-level-up-learnsets, gen-machine-learnsets, gen-tutor-learnsets, gen-egg-moves)
 * share: every source read as national dex ids and the move ids of src/moves/moveTable.js.
 *
 *   Gen 4  pokeplatinum  res/pokemon/<species>/data.json `learnset`
 *   Gen 5  pokebw2       res/pokemon/<species>/data.json `learnset`
 *   Gen 6–9  no game of these has a decomp: pokeemerald-expansion's lists of what each game has
 *            (tools/learnset_helpers/porymoves_files): Omega Ruby / Alpha Sapphire, Ultra Sun / Ultra Moon
 *            (Let's Go for Meltan and Melmetal),
 *            Sword / Shield (Brilliant Diamond / Shining Pearl for a species it lacks), Scarlet / Violet
 *
 * A species a game doesn't have is left out. So is a move the move table doesn't have; each generator prints which.
 */
import fs from 'node:fs';
import path from 'node:path';
import { DATA_ROOT, DECOMPS, readDecomp as read } from './dexFile.mjs';
import { MOVE_TABLE } from '../../src/moves/moveTable.js';

const json = p => JSON.parse(read(p));
export const norm = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '');

// ─── Moves ───────────────────────────────────────────────────────────────────

/** Spellings the games' constants have for a move the table calls something else. */
const SPELLINGS = { HIJUMPKICK: 'HIGHJUMPKICK', FAINTATTACK: 'FEINTATTACK', SMELLINGSALT: 'SMELLINGSALTS', VISEGRIP: 'VICEGRIP', PSYCHICM: 'PSYCHIC' };
const moveByName = new Map(MOVE_TABLE.map(m => [norm(m.name), m.id]));

/** A move constant (`MOVE_VINE_WHIP`, `VINE_WHIP`) → its id, or undefined when the move table has no such move. */
export function moveId(constant) {
  const key = norm(constant.replace(/^MOVE_/, ''));
  return moveByName.get(SPELLINGS[key] ?? key);
}

/** `moveId`, for a source whose every move the table has. */
function knownMove(constant) {
  const id = moveId(constant);
  if (!id) throw new Error(`No move for ${constant}`);
  return id;
}

/** The move constants between `start` and the next `}` of a C file. */
const moveArray = (file, start) => {
  const src = read(file);
  const at = src.search(start);
  if (at < 0) throw new Error(`${file}: no ${start}`);
  return [...src.slice(at, src.indexOf('}', at)).matchAll(/\bMOVE_[A-Z0-9_]+/g)].map(([m]) => m);
};

// ─── Gen 1 and 2: base_stats ─────────────────────────────────────────────────

/** National dex id → the moves of its `tmhm` list, as constants, from pokered or pokecrystal. */
export function asmMachines(game) {
  const out = {};
  const dir = `${game}/data/pokemon/base_stats`;
  const consts = [...read(`${game}/constants/${game === 'pokered' ? 'pokedex' : 'pokemon'}_constants.asm`)
    .matchAll(/^\s*const\s+(?:DEX_)?([A-Z0-9_]+)/gm)].map(([, name]) => name);
  const first = consts.indexOf('BULBASAUR');
  for (const file of fs.readdirSync(path.join(DECOMPS, dir)).filter(f => f.endsWith('.asm'))) {
    const src = read(`${dir}/${file}`).replace(/;.*/g, '').replace(/\\\s*\n/g, ' ');
    const [, species] = src.match(/^\s*db\s+(?:DEX_)?([A-Z0-9_]+)\s*$/m) ?? [];
    const [, list] = src.match(/^\s*tmhm\b(.*)$/m) ?? [];
    const id = consts.indexOf(species) - first + 1;
    if (id < 1 || list == null) throw new Error(`${dir}/${file}: no species or tmhm list`);
    out[id] = list.split(',').map(m => m.trim()).filter(m => m && m !== 'UNUSED'); // Mew's list is padded with UNUSED
  }
  return out;
}

/** The moves of pokecrystal's three tutors (`add_mt`), as constants. */
export const crystalTutorMoves = () => [...read('pokecrystal/constants/item_constants.asm').matchAll(/^\s*add_mt\s+([A-Z0-9_]+)/gm)].map(([, m]) => m);

/** pokecrystal egg moves: national dex id → move ids. */
export function crystalEggMoves() {
  const lists = {};
  const blocks = read('pokecrystal/data/pokemon/egg_moves.asm').split(/^(\w+EggMoves):/m);
  for (let i = 1; i < blocks.length; i += 2) {
    lists[blocks[i]] = [...blocks[i + 1].split(/db\s+-1/)[0].matchAll(/^\s*db\s+([A-Z0-9_]+)/gm)].map(([, m]) => knownMove(m));
  }
  const out = {};
  [...read('pokecrystal/data/pokemon/egg_move_pointers.asm').matchAll(/^\s*dw\s+(\w+)/gm)].forEach(([, label], i) => {
    if (!lists[label]) throw new Error(`No egg moves ${label}`);
    if (lists[label].length) out[i + 1] = lists[label];
  });
  return out;
}

/** Move constants → ids, each once, for a table row. */
export const ids = list => [...new Set(list.map(knownMove))];

// ─── Gen 4 and 5: a data.json per species ────────────────────────────────────

const DS_GAMES = {
  4: { dir: 'pokeplatinum', species: 493, machines: () => [...Array(100).keys()].map((i) => {
    const item = i < 92 ? `tm${String(i + 1).padStart(2, '0')}` : `hm0${i - 91}`;
    return json(`pokeplatinum/res/items/data/${item}.json`).teachesMove;
  }) },
  5: { dir: 'pokebw2', species: 649, machines: () => moveArray('pokebw2/src/pml/pml_item.c', /TM_MOVE_LIST\[\]/) },
};

function dsGame(gen) {
  const { dir, species, machines } = DS_GAMES[gen];
  const names = read(`${dir}/generated/species.txt`).split('\n').map(l => l.trim()).filter(l => l.startsWith('SPECIES_'));
  // TM01–TM92 then HM01–HM08 in Platinum; Black 2 / White 2 add TM93–TM95 after the HMs.
  const order = machines();
  const machine = (name) => {
    const n = Number(name.slice(2));
    const at = name.startsWith('HM') ? 91 + n : n <= 92 ? n - 1 : gen === 5 ? 98 - 93 + n : -1;
    if (!order[at]) throw new Error(`${dir}: no move for ${name}`);
    return knownMove(order[at]);
  };
  const out = {};
  for (let id = 1; id <= species; id++) {
    const { learnset } = json(`${dir}/res/pokemon/${names[id].split(/\s/)[0].replace('SPECIES_', '').toLowerCase()}/data.json`);
    out[id] = {
      levelUp: learnset.by_level.map(([level, move]) => [level, knownMove(move)]),
      machines: learnset.by_tm.map(machine),
      tutors: learnset.by_tutor.map(knownMove),
      eggMoves: (learnset.egg_moves ?? []).map(knownMove),
    };
  }
  return out;
}

// ─── Gen 6–9: pokeemerald-expansion's lists ──────────────────────────────────

const LISTS = 'pokeemerald-expansion/tools/learnset_helpers/porymoves_files';
const LATER_GAMES = { 6: ['oras'], 7: ['usum', 'lgpe'], 8: ['swsh', 'bdsp'], 9: ['sv'] };
const LAST_SPECIES = { 6: 721, 7: 809, 8: 905, 9: 1025 };

function laterGame(gen) {
  const names = [...read('pokeemerald-expansion/include/constants/pokedex.h').matchAll(/^\s*NATIONAL_DEX_([A-Z0-9_]+),/gm)].map(([, n]) => n);
  // The lists give a whole family its egg moves; the expansion's egg_moves.h names the species an egg can be.
  const eggs = new Set([...read('pokeemerald-expansion/src/data/pokemon/egg_moves.h').matchAll(/\bs(\w+)EggMoveLearnset\[\]/g)].map(([, n]) => norm(n)));
  const unknown = new Set();
  const moveIds = list => [...new Set((list ?? []).map((m) => {
    const id = moveId(m);
    if (!id) unknown.add(m);
    return id;
  }).filter(Boolean))];

  const out = {};
  for (const game of LATER_GAMES[gen]) {
    const lists = json(`${LISTS}/${game}.json`);
    const keys = Object.keys(lists);
    for (let id = 1; id <= LAST_SPECIES[gen]; id++) {
      // A species with formes is listed as its first one (DEOXYS_NORMAL), before the others.
      const key = lists[names[id]] ? names[id] : keys.find(k => k.startsWith(`${names[id]}_`));
      const list = lists[key];
      if (out[id] || !list?.LevelMoves.length) continue;
      out[id] = {
        levelUp: list.LevelMoves.map(({ Level, Move }) => [Number(Level), moveIds([Move])[0]]).filter(([, move]) => move),
        machines: moveIds(list.TMMoves),
        tutors: moveIds(list.TutorMoves),
        eggMoves: eggs.has(norm(names[id])) || eggs.has(norm(key)) ? moveIds(list.EggMoves) : [],
      };
    }
  }
  if (unknown.size) console.log(`Gen ${gen}: ${unknown.size} moves the move table doesn't have, left out: ${[...unknown].sort().join(' ')}`);
  return out;
}

// ─── Tables ──────────────────────────────────────────────────────────────────

export const LATER_SOURCES = {
  4: 'pokeplatinum res/pokemon/<species>/data.json',
  5: 'pokebw2 res/pokemon/<species>/data.json',
  6: "pokeemerald-expansion's Omega Ruby / Alpha Sapphire lists (tools/learnset_helpers/porymoves_files/oras.json)",
  7: "pokeemerald-expansion's Ultra Sun / Ultra Moon lists (tools/learnset_helpers/porymoves_files/usum.json, lgpe.json for a species they lack)",
  8: "pokeemerald-expansion's Sword / Shield lists (tools/learnset_helpers/porymoves_files/swsh.json, bdsp.json for a species it lacks)",
  9: "pokeemerald-expansion's Scarlet / Violet lists (tools/learnset_helpers/porymoves_files/sv.json)",
};

/**
 * One kind of learnset of a Gen 4–9 game: national dex id → its list.
 * @param {number} gen
 * @param {'levelUp'|'machines'|'tutors'|'eggMoves'} kind
 * @param {{empty?: boolean}} [options] - `empty`: keep the species with an empty list
 */
export function laterTable(gen, kind, { empty = false } = {}) {
  const game = gen <= 5 ? dsGame(gen) : laterGame(gen);
  return Object.fromEntries(Object.entries(game).map(([id, lists]) => [id, lists[kind]]).filter(([, list]) => empty || list.length));
}

/** Write a table to src/learnsets/<dir>/gen<gen>.js. */
export function writeTable({ dir, gen, name, what, shape, source, script, table }) {
  const rows = Object.keys(table).map(Number).sort((a, b) => a - b);
  const to = path.join(DATA_ROOT, 'src/learnsets', dir);
  fs.mkdirSync(to, { recursive: true });
  fs.writeFileSync(path.join(to, `gen${gen}.js`), `/**
 * Gen ${gen} ${what}, generated from ${source}
 * by scripts/${script}. Do not edit by hand. ${shape}
 */
export const ${name} = {
${rows.map(id => `  ${id}: ${JSON.stringify(table[id])},`).join('\n')}
};
`);
  console.log(`${dir}/gen${gen}.js: ${rows.length} species`);
}
