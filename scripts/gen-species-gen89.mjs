#!/usr/bin/env node
/**
 * Writes the Gen 8 and Gen 9 abilities from pokeemerald-expansion into the national dex files:
 *
 *   src/pokedex/gen_8.js, gen_9.js   `abilities` of every species (the default form's)
 *
 *   node scripts/gen-species-gen89.mjs [decompsDir]
 *
 * The expansion is preprocessed for each generation (scripts/lib/expansion.mjs), so a species whose
 * abilities changed has each generation's own: Piplup's hidden ability is Defiant in Gen 8 and
 * Competitive in Gen 9. The two regular slots are `{ hidden: false }`, the hidden one `{ hidden: true }`.
 * Kleavor, Basculegion, Sneasler and Enamorus have their Gen 9 abilities in both: Legends: Arceus, the
 * one Gen 8 game they are in, has no abilities.
 *
 * Other fields are kept: types and base_stats are gen-species-national.mjs's. Run gen-species-champions.mjs
 * afterwards: champions.js stores only what differs from gen_9.js.
 */
import { loadDex, writeDex, abilitiesField } from './lib/dexFile.mjs';
import { expansionSpecies } from './lib/expansion.mjs';

for (const gen of [8, 9]) {
  const file = `gen_${gen}.js`;
  const base = new Map([...expansionSpecies(gen).values()].filter(r => r.base).map(r => [r.natDex, r]));
  const dex = loadDex(file);
  for (const [key, entry] of Object.entries(dex)) {
    const r = base.get(entry.nat_dex_id);
    if (!r) throw new Error(`${file} ${key}: no species #${entry.nat_dex_id}`);
    const abilities = abilitiesField(r.abilities.slice(0, 2), r.abilities[2]);
    if (!abilities.length) throw new Error(`${file} ${key}: no abilities`);
    // After base_stats, where gen_3 … gen_7 have them.
    const { nat_dex_id, species, types, base_stats, abilities: _, ...rest } = entry;
    dex[key] = { nat_dex_id, species, types, base_stats, abilities, ...rest };
  }
  writeDex(file, dex);
  console.log(`${file}: ${Object.keys(dex).length} species`);
}
