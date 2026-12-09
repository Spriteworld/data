import fs from 'fs';
import path from 'path';

/**
 * The Gen 3 ability list from pokeemerald, for checking ours against it. Node only (reads files):
 * used by decompAbilities.test.js and battle-pr's per-generation ability docs
 * (battle-pr src/engine/testing/genDocs).
 *
 *   include/constants/abilities.h   ABILITY_X ids
 *   src/data/text/abilities.h       gAbilityNames, the s…Description strings and gAbilityDescriptionPointers
 */

const FILES = {
  constants: 'pokeemerald/include/constants/abilities.h',
  text: 'pokeemerald/src/data/text/abilities.h',
};

/** pokeemerald abilities we leave out, with why: Cacophony is defined but no Pokémon has it (Gen 3 or later). */
export const UNUSED_DECOMP_ABILITIES = new Set(['CACOPHONY']);

/**
 * @typedef {object} DecompAbility
 * @property {number} id
 * @property {string} key         - 'WONDER_GUARD' (our ability key)
 * @property {string} name        - in-game name ('WONDER GUARD')
 * @property {string} description - in-game summary text
 */

/**
 * Read pokeemerald's abilities (ABILITY_NONE left out), in id order.
 * @param {string} decompsDir - the folder holding pokeemerald/
 * @returns {DecompAbility[]|null} null when a decomp file is missing
 */
export function loadDecompAbilities(decompsDir) {
  if (!Object.values(FILES).every(f => fs.existsSync(path.join(decompsDir, f)))) return null;
  const read = key => fs.readFileSync(path.join(decompsDir, FILES[key]), 'utf8');
  const text = read('text');
  const strings = Object.fromEntries([...text.matchAll(/static const u8 (s\w+)\[\] = _\("([^"]*)"\);/g)].map(m => [m[1], m[2]]));
  const names = Object.fromEntries([...text.matchAll(/\[ABILITY_(\w+)\] = _\("([^"]*)"\)/g)].map(m => [m[1], m[2]]));
  const descriptions = Object.fromEntries([...text.matchAll(/\[ABILITY_(\w+)\] = (s\w+Description)/g)].map(m => [m[1], strings[m[2]]]));
  return [...read('constants').matchAll(/^#define ABILITY_(\w+) (\d+)$/gm)]
    .filter(([, key]) => key !== 'NONE')
    .map(([, key, id]) => ({ id: Number(id), key, name: names[key], description: descriptions[key] }))
    .filter(a => a.name != null);
}

// ─── Gen 4 / Gen 5 lists ────────────────────────────────────────────────────

/** generated/abilities.txt (one ABILITY_X per line, in id order) per later decomp. */
const LIST_FILES = {
  4: 'pokeplatinum/generated/abilities.txt',
  5: 'pokebw2/generated/abilities.txt',
};

/**
 * The ability keys a generation added, from pokeplatinum (Gen 4) or pokebw2 (Gen 5): the decomp's list
 * minus the previous generation's (Gen 3: Air Lock is the last; Gen 4: Bad Dreams).
 * @param {string} decompsDir
 * @param {4|5} gen
 * @returns {string[]|null} keys in id order; null when the decomp file is missing
 */
export function loadDecompAbilityKeys(decompsDir, gen) {
  const file = path.join(decompsDir, LIST_FILES[gen]);
  if (!fs.existsSync(file)) return null;
  const keys = fs.readFileSync(file, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(l => l.startsWith('ABILITY_'))
    .map(l => l.slice('ABILITY_'.length)).filter(k => k !== 'NONE');
  const after = gen === 4 ? 'AIR_LOCK' : 'BAD_DREAMS';
  const i = keys.indexOf(after);
  return i < 0 ? null : keys.slice(i + 1);
}
