#!/usr/bin/env node
/**
 * Writes the Gen 3 item catalogue: every item pokeemerald defines, with its name, price, pocket and
 * description, so a world can register the items that have no class of their own (TMs, berries, held items,
 * valuables) with `catalogItems()` (src/items/catalog/index.js; docs/items.md).
 *
 *   node scripts/gen-item-catalog.mjs [decompsDir]
 *
 * decompsDir defaults to decomps/ (git submodules).
 *
 * Output: src/items/catalog/gen_3.js, `id: { name, price, pocket, description, move? }`.
 *   - Ids are the decomp item constants in snake_case (ITEM_STAR_PIECE → 'star_piece'), the convention of
 *     data's ITEM_IDS and held-item tables; a TM or HM is its number and move ('tm01_focus_punch',
 *     'hm01_cut'), as data's HM classes are, and carries `move`.
 *   - A TM or HM is named for its move and number, as data's HM classes are ('Focus Punch (TM01)', the move's
 *     full name from pokeemerald-expansion).
 *   - Other names are in title case ('STAR PIECE' → 'Star Piece'); a name the 8-letter limit ran together is split
 *     where its constant is ('TINYMUSHROOM', ITEM_TINY_MUSHROOM → 'Tiny Mushroom').
 *   - `pocket` is the bag pocket: 'items', 'balls', 'tm_hm', 'berries' or 'key'.
 *   - The unused '????????' slots are left out.
 *
 * Sources: pokeemerald src/data/items.h and src/data/text/item_descriptions.h; pokeemerald-expansion
 * src/data/moves_info.h for TM and HM move names.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const decomps = path.resolve(process.argv[2] ?? path.join(root, 'decomps'));
const outFile = path.join(root, 'src', 'items', 'catalog', 'gen_3.js');
const read = p => fs.readFileSync(path.join(decomps, p), 'utf8');

const POCKETS = { ITEMS: 'items', POKE_BALLS: 'balls', TM_HM: 'tm_hm', BERRIES: 'berries', KEY_ITEMS: 'key' };

/** Description constants → their text, the lines joined, POKéMON / POKé as everywhere else in data. */
function descriptions() {
  const src = read('pokeemerald/src/data/text/item_descriptions.h');
  const out = {};
  for (const m of src.matchAll(/static const u8 (\w+)\[\]\s*=\s*_\(([\s\S]*?)\);/g)) {
    const text = [...m[2].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(s => s[1]).join('')
      .replace(/-\\n/g, '-').replace(/\\n/g, ' ').replace(/\\p/g, ' ').replace(/\s+/g, ' ').trim()
      .replace(/POKéMON/g, 'Pokémon').replace(/POKé/g, 'Poké');
    out[m[1]] = text;
  }
  return out;
}

const letters = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
const KEEP_UPPER = /^((TM|HM)\d*|HP|PP|TV|VS|[A-Z]|([A-Z]\.)+)$/; // TM01, HP Up, Teachy TV, X Attack, S.S. Ticket
const titleWord = w => (KEEP_UPPER.test(w) ? w
  : w.toLowerCase().replace(/(^|-)([a-zé])/g, (_, p, c) => p + c.toUpperCase()));

/** 'STAR PIECE' → 'Star Piece'; 'TINYMUSHROOM' (ITEM_TINY_MUSHROOM) → 'Tiny Mushroom'. */
function displayName(name, constant) {
  const words = constant.split('_');
  const spaces = (name.match(/ /g) ?? []).length;
  const runTogether = /^[A-Z0-9 ]+$/.test(name) && letters(name) === letters(constant) && words.length - 1 > spaces;
  const source = runTogether ? words : name.split(' ');
  return source.map(titleWord).join(' ');
}

/** MOVE_* → its full name, from pokeemerald-expansion ('Solar Beam', where pokeemerald has 'SOLARBEAM'). */
function moveNames() {
  const src = read('pokeemerald-expansion/src/data/moves_info.h');
  const out = {};
  for (const m of src.matchAll(/\[MOVE_(\w+)\]\s*=\s*\{\s*\.name\s*=\s*COMPOUND_STRING\("([^"]*)"\)/g)) out[m[1]] = m[2];
  return out;
}

function catalog() {
  const desc = descriptions();
  const moves = moveNames();
  const src = read('pokeemerald/src/data/items.h');
  const items = {};
  for (const m of src.matchAll(/\[ITEM_(\w+)\]\s*=\s*\{([\s\S]*?)\n\s*\},/g)) {
    const [, constant, body] = m;
    const raw = body.match(/\.name\s*=\s*_\("([^"]*)"\)/)?.[1]?.replace('{POKEBLOCK}', 'POKéBLOCK');
    if (!raw || raw.startsWith('????')) continue;
    const pocket = POCKETS[body.match(/\.pocket\s*=\s*POCKET_(\w+)/)?.[1]] ?? 'items';
    const price = Number(body.match(/\.price\s*=\s*(\d+)/)?.[1] ?? 0);
    const description = desc[body.match(/\.description\s*=\s*(\w+)/)?.[1]] ?? '';
    const machine = pocket === 'tm_hm' && constant.match(/^(TM|HM)_(\w+)$/);
    if (machine) {
      const move = machine[2].toLowerCase();
      const moveName = moves[machine[2]];
      if (!moveName) throw new Error(`no move name for ITEM_${constant}`);
      items[`${raw.toLowerCase()}_${move}`] = { name: `${moveName} (${raw})`, price, pocket, description, move };
    } else {
      items[constant.toLowerCase()] = { name: displayName(raw, constant), price, pocket, description };
    }
  }
  return items;
}

const items = catalog();
const value = v => (typeof v === 'string' ? `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'` : String(v));
const lines = Object.entries(items).map(([id, e]) =>
  `  ${id}: { ${Object.entries(e).map(([k, v]) => `${k}: ${value(v)}`).join(', ')} },`);
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `// Generated by scripts/gen-item-catalog.mjs from pokeemerald src/data/items.h. Do not edit by hand.
// id → { name, price, pocket, description, move? }; see items/catalog/index.js.

export const ITEM_CATALOG_GEN3 = Object.freeze({
${lines.join('\n')}
});
`);
console.log(`wrote ${Object.keys(items).length} items to ${path.relative(root, outFile)}`);
