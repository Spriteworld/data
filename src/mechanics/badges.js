import { feature } from './features.js';
import { idiv } from './util.js';

/**
 * Badge stat boosts: the player's Pokémon get a stat boost for each gym badge the game says they own.
 * The `badgeBoosts` battle feature picks the table and formula ('none' turns them off). Only the
 * player's side is boosted, and the game passes no badges for battles that have none (link battles,
 * Battle Tower / Frontier, Secret Bases).
 *
 * - gen1 (pokered ApplyBadgeStatBoosts): Boulder (1) Attack, Thunder (3) Defense, Soul (5) Speed,
 *   Volcano (7) Special. Each boost is stat + stat/8, capped at 999, on the staged stat.
 * - gen2 (pokecrystal BadgeStatBoosts): Zephyr (1) Attack, Plain (3) Speed, Mineral (6) Defense,
 *   Glacier (7) Sp. Atk and Sp. Def. Same ×9/8 formula on the staged stat.
 * - gen3 (pokeemerald CalculateBaseDamage / GetWhoStrikesFirst, FRLG the same flags): badge 1 Attack,
 *   3 Speed, 5 Defense, 7 Sp. Atk and Sp. Def. ×110/100 on the raw stat (Speed: after the stage).
 *
 * Badges are numbers 1–8 in the order the region hands them out; the game maps its flags to them.
 * Boosts are counts per stat (`{ attack: 1, speed: 1 }`): one boost each, except under the Gen 1
 * stacking bug (see `restackBadgeBoosts`).
 */

/** Badge number → the stats it boosts, per table. */
export const BADGE_BOOST_TABLES = Object.freeze({
  gen1: Object.freeze({ 1: ['attack'], 3: ['defense'], 5: ['speed'], 7: ['spAttack', 'spDefense'] }),
  gen2: Object.freeze({ 1: ['attack'], 3: ['speed'], 6: ['defense'], 7: ['spAttack', 'spDefense'] }),
  gen3: Object.freeze({ 1: ['attack'], 3: ['speed'], 5: ['defense'], 7: ['spAttack', 'spDefense'] }),
});

/** The stats a badge table can boost. */
const MAX_STAT = 999;

/** The badgeBoosts table in use, or null when it's 'none'. */
export function badgeBoostTable(generation) {
  const key = feature(generation, 'badgeBoosts');
  return BADGE_BOOST_TABLES[key] ?? null;
}

/**
 * One boost on each stat the owned badges cover.
 * @param {Array<number>} [badges] - Badge numbers 1–8
 * @param {number|object} generation
 * @returns {Object.<string, number>|null} counts per stat, null with no boosts
 */
export function badgeBoostCounts(badges, generation) {
  const table = badgeBoostTable(generation);
  if (!table || !Array.isArray(badges) || !badges.length) return null;
  const out = {};
  for (const badge of badges) for (const stat of table[badge] ?? []) out[stat] = 1;
  return Object.keys(out).length ? out : null;
}

/**
 * Apply a stat's badge boosts.
 * gen1 / gen2 tables: each boost adds stat/8, capped at 999 (pokered / pokecrystal BoostStat).
 * gen3 table: ×110/100 once (pokeemerald).
 * @param {number} stat
 * @param {number} [count=0]
 * @param {number|object} generation
 */
export function applyBadgeBoost(stat, count, generation) {
  if (!count) return stat;
  const key = feature(generation, 'badgeBoosts');
  if (key === 'none') return stat;
  if (key === 'gen3') return idiv(stat * 110, 100);
  let s = stat;
  for (let i = 0; i < count; i++) s = Math.min(MAX_STAT, s + (s >> 3));
  return s;
}

/**
 * The Glacier Badge bug (pokecrystal BadgeStatBoosts, faithfulBugsGen2): the Sp. Def boost reads a
 * register that BoostStat has overwritten, so it happens only when the staged Sp. Atk (before its own
 * boost) is 206–432 or 661+.
 * @param {number} spAttack - The staged Sp. Atk before the badge boost
 * @returns {boolean} whether Sp. Def gets its boost
 */
export function glacierBadgeBoostsSpDefense(spAttack) {
  const boosted = spAttack + (spAttack >> 3);
  if (boosted >= MAX_STAT) return true; // capped: the register holds LOW(999), odd
  const high = ((boosted - MAX_STAT + 0x10000) >> 8) & 0xff;
  return (high & 1) === 1;
}

/**
 * The Sp. Def boost count under the gen2 table, with the Glacier Badge bug when faithfulBugsGen2 is on.
 * @param {Object.<string, number>|null|undefined} boost - Counts per stat
 * @param {number} stagedSpAttack
 * @param {number|object} generation
 */
export function spDefenseBadgeCount(boost, stagedSpAttack, generation) {
  const count = boost?.spDefense ?? 0;
  if (!count) return 0;
  if (feature(generation, 'badgeBoosts') === 'gen2' && feature(generation, 'faithfulBugsGen2')
    && !glacierBadgeBoostsSpDefense(stagedSpAttack)) return 0;
  return count;
}

/**
 * The Gen 1 stacking bug (pokered effects.asm, faithfulBugsGen1). When the player's Pokémon raises
 * one of its stats with its own move, or a foe's move lowers one, the game works the changed stat out
 * again from scratch and then boosts every badge stat once more: the changed stat is back to one
 * boost and every other badge stat gains another. Sending the Pokémon in or a level-up resets them to one.
 * Gen 1's Special is one stat, so Sp. Atk and Sp. Def move together.
 * @param {Object.<string, number>|null} counts - Current counts
 * @param {Object.<string, number>|null} base - One boost per owned badge stat (badgeBoostCounts)
 * @param {string} changed - The stat whose stage changed
 * @returns {Object.<string, number>|null}
 */
export function restackBadgeBoosts(counts, base, changed) {
  if (!base) return counts ?? null;
  const special = changed === 'spAttack' || changed === 'spDefense' || changed === 'special';
  const out = { ...(counts ?? base) };
  for (const stat of Object.keys(base)) {
    const isChanged = stat === changed || (special && (stat === 'spAttack' || stat === 'spDefense'));
    out[stat] = isChanged ? 1 : (out[stat] ?? 0) + 1;
  }
  return out;
}
