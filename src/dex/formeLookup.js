/**
 * Reads the formes table (formes.js): which formes a species has in a generation, one by its name, and its pictures.
 * A Pokémon's `forme` (docs/StoredMon.md) is one of these names, in any case; unset or unknown is the plain one.
 */
import { STATS } from '../stats.js';
import { genNumber } from '../mechanics/util.js';
import { FORMES } from './formes.js';

/** [species data field, formes.js stat] */
const STAT_FIELDS = [
  ['hp', STATS.HP], ['attack', STATS.ATTACK], ['defense', STATS.DEFENSE],
  ['spAttack', STATS.SPECIAL_ATTACK], ['spDefense', STATS.SPECIAL_DEFENSE], ['speed', STATS.SPEED],
];

const sameName = (a, b) => String(a).trim().toUpperCase() === String(b).trim().toUpperCase();

/**
 * A species' formes in a generation, the plain one first; empty for a species with only one. `entry` has the
 * fields a forme has different from the species' dex entry (types, base_stats, abilities, height, weight).
 * @param {number|string} id - national dex id
 * @param {number|object} [generation]
 * @returns {{name: string, sprite: string, entry: object}[]}
 */
export function speciesFormes(id, generation = 3) {
  const gen = genNumber(generation);
  const known = FORMES[id];
  const formes = known ? known.formes.filter(f => f.from <= gen && gen <= (f.to ?? gen)) : [];
  if (!formes.length) return [];
  return [{ name: known.base, sprite: String(id), entry: {} }, ...formes.map(f => {
    const { name, sprite, from: _f, to: _t, before = {}, ...entry } = f;
    // From the latest change back, so the one nearest this generation is on top.
    const gens = Object.keys(before).map(Number).filter(g => g >= gen).sort((a, b) => b - a);
    return { name, sprite, entry: Object.assign({}, entry, ...gens.map(g => before[g])) };
  })];
}

/**
 * One of a species' formes by name, or null for the plain one, an unknown name, or one the generation doesn't have.
 * @param {number|string} id - national dex id
 * @param {string|null} [forme] - its name, in any case ('ATTACK', 'attack')
 * @param {number|object} [generation]
 * @returns {{name: string, sprite: string, entry: object}|null}
 */
export function findForme(id, forme, generation = 3) {
  if (!forme) return null;
  return speciesFormes(id, generation).slice(1).find(f => sameName(f.name, forme)) ?? null;
}

/**
 * Battle species data (getBattleSpecies) as one of its formes: the forme's types, base stats, abilities and weight,
 * and its name in `forme`. The same object for the plain one.
 * @template T
 * @param {T} species
 * @param {string|null} forme
 * @param {number|object} [generation]
 * @returns {T}
 */
export function withForme(species, forme, generation = 3) {
  const found = species && findForme(species.id, forme, generation);
  if (!found) return species;
  const { types, base_stats: stats, abilities, weight } = found.entry;
  return {
    ...species,
    forme: found.name,
    ...(types ? { types: [...types] } : {}),
    ...(stats ? { baseStats: { ...species.baseStats, ...Object.fromEntries(STAT_FIELDS.map(([field, key]) => [field, stats[key]])) } } : {}),
    ...(abilities ? { abilities: abilities.map(a => a.name) } : {}),
    ...(weight != null ? { weight } : {}),
  };
}

// ─── Pictures ───────────────────────────────────────────────────────────────

/** The regional formes' icons are named after the region. */
const ICON_WORDS = { alolan: 'alola', galarian: 'galar', hisuian: 'hisui' };
/** Icons not named after their forme; null has none (the plain icon stands in). */
const ICON_NAMES = {
  '800-dusk-mane': '800-dusk', '800-dawn-wings': '800-dawn', '898-ice': '898-ice-rider', '898-shadow': '898-shadow-rider',
  '128-paldean-combat': null, '128-paldean-blaze': null, '128-paldean-aqua': null, '194-paldean': null,
  '678-female': null, '902-female': null, '774-meteor': null, '892-rapid-strike': null,
};
const ICON_SIGNS = { '!': 'exclamation', '?': 'question' };

/**
 * The names of a forme's pictures, in any generation: `sprite` in `pokemon/front` and `pokemon/back`, `icon` in
 * `pokemon/icons`. Null for the plain one or an unknown name: the species' own pictures (its number).
 * @param {number|string} id - national dex id
 * @param {string|null} [forme]
 * @returns {{sprite: string, icon: string}|null}
 */
export function formeArt(id, forme) {
  const found = forme ? FORMES[id]?.formes.find(f => sameName(f.name, forme)) : null;
  if (!found) return null;
  const words = found.name.toLowerCase().replace(/['%]/g, '').split(/[ -]+/).map(w => ICON_WORDS[w] ?? ICON_SIGNS[w] ?? w);
  const icon = `${id}-${words.join('-')}`;
  return { sprite: found.sprite, icon: (icon in ICON_NAMES ? ICON_NAMES[icon] : icon) ?? String(id) };
}
