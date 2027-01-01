#!/usr/bin/env node
/**
 * Writes the items wild Pokémon hold, a table per game group:
 *
 *   src/items/wild/gen2.js      ← pokecrystal  data/pokemon/base_stats/*.asm (`items`)
 *   src/items/wild/gen3.js      ← pokeemerald  src/data/pokemon/species_info.h (.itemCommon, .itemRare)
 *   src/items/wild/fireRed.js   ← pokefirered  the same
 *   src/items/wild/later.js     ← pokeemerald-expansion  the same (its base formes)
 *
 *   node scripts/gen-wild-held-items.mjs [decompsDir]
 *
 * Each exports `WILD_ITEMS`: national dex id → [common, rare], item ids or null. Species with neither are left out.
 */
import fs from 'node:fs';
import path from 'node:path';
import { readDecomp as read, DATA_ROOT, DECOMPS } from './lib/dexFile.mjs';

/** Crystal constants a later game renamed, as in gen-held-items.mjs. */
const RENAMED = {
  BRIGHTPOWDER: 'BRIGHT_POWDER', SILVERPOWDER: 'SILVER_POWDER', TWISTEDSPOON: 'TWISTED_SPOON',
  NEVERMELTICE: 'NEVER_MELT_ICE', BLACKGLASSES: 'BLACK_GLASSES', BLACKBELT_I: 'BLACK_BELT',
};
const itemId = constant => (constant === 'NONE' ? null : (RENAMED[constant] ?? constant).toLowerCase());

function dexNumbers(repo, prefixed) {
  const names = [...read(`${repo}/include/constants/pokedex.h`).matchAll(/^\s*NATIONAL_DEX_(\w+),/gm)].map(m => m[1]);
  return new Map(names.map((n, i) => [prefixed ? `NATIONAL_DEX_${n}` : n, i]));
}

function crystal() {
  const dir = path.join(DECOMPS, 'pokecrystal/data/pokemon/base_stats');
  return fs.readdirSync(dir).filter(f => f.endsWith('.asm')).map((f) => {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const id = Number(src.match(/^\s*db \w+ ; (\d+)/m)?.[1]);
    const items = src.match(/^\s*db (\w+), (\w+) ; items/m);
    if (!id || !items) throw new Error(`${f}: no number or items`);
    return [id, items.slice(1).map(i => itemId(i.replace(/^NO_ITEM$/, 'NONE')))];
  });
}

function gen3(repo) {
  const national = dexNumbers(repo);
  const src = read(`${repo}/src/data/pokemon/species_info.h`);
  const rows = [];
  for (const [, species, body] of src.matchAll(/\[SPECIES_(\w+)\]\s*=\s*\{([\s\S]*?)\n\s*\},?/g)) {
    const common = body.match(/\.itemCommon\s*=\s*ITEM_(\w+)/)?.[1];
    const rare = body.match(/\.itemRare\s*=\s*ITEM_(\w+)/)?.[1];
    if (!common && !rare) continue;
    if (/^(NONE|OLD_UNOWN_\w)$/.test(species)) continue;
    const id = national.get(species);
    if (!id) throw new Error(`${repo}: no national number for SPECIES_${species}`);
    rows.push([id, [itemId(common ?? 'NONE'), itemId(rare ?? 'NONE')]]);
  }
  return rows;
}

function expansion() {
  const national = dexNumbers('pokeemerald-expansion', true);
  const dir = path.join(DECOMPS, 'pokeemerald-expansion/src/data/pokemon/species_info');
  const seen = new Map();
  for (const f of fs.readdirSync(dir).filter(n => /^gen_\d_families\.h$/.test(n)).sort()) {
    // An entry, or a macro several formes share: everything up to the next one.
    const src = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\\\n/g, '\n');
    for (const body of src.split(/^(?=\s*\[SPECIES_\w+\]\s*=|#define )/m)) {
      const id = national.get(body.match(/\.natDexNum\s*=\s*(\w+)/)?.[1]);
      if (!id || seen.has(id)) continue;
      seen.set(id, ['Common', 'Rare'].map(k => itemId(body.match(new RegExp(`\\.item${k}\\s*=\\s*ITEM_(\\w+)`))?.[1] ?? 'NONE')));
    }
  }
  return [...seen];
}

function write(file, source, rows) {
  const lines = rows.filter(([, items]) => items.some(Boolean)).sort((a, b) => a[0] - b[0])
    .map(([id, items]) => `  ${id}: [${items.map(i => (i ? `'${i}'` : 'null')).join(', ')}],`);
  fs.writeFileSync(path.join(DATA_ROOT, 'src/items/wild', file), `/**
 * What wild Pokémon hold, generated from ${source} by scripts/gen-wild-held-items.mjs. Do not edit by hand.
 * National dex id → [common, rare] item ids.
 */
export const WILD_ITEMS = {
${lines.join('\n')}
};
`);
  console.log(file, lines.length, 'species');
}

write('gen2.js', 'pokecrystal', crystal());
write('gen3.js', 'pokeemerald', gen3('pokeemerald'));
write('fireRed.js', 'pokefirered', gen3('pokefirered'));
write('later.js', 'pokeemerald-expansion', expansion());
