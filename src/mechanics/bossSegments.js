/* eslint-disable no-unused-vars -- every mechanic takes a generation; boss segments are the same in all of them */
/**
 * Boss HP segments (a PokeRogue extra; no main-series game has them). A boss's HP bar is split
 * into `segments` equal parts; every part but the last is a shield.
 *
 * - The segment index counts the shields left: a fresh boss with 3 segments has index 2, and
 *   index 0 is the last segment (no shield). Its HP is above the boundary of its index:
 *   boundary(i) = round(maxHp·i / segments).
 * - A hit stops at the boundary of the current segment and breaks that shield. Damage past it
 *   is wasted unless the overflow is big: an overflow of 2 segments' HP breaks one more
 *   shield, 4 segments two more, 8 three more (⌊log2(overflow / segment HP)⌋). Only a hit
 *   whose overflow reaches past every shield can knock the boss out from a shielded segment.
 * - Damage that ignores segments (recoil, weather, Curse …) is not clamped; the shields it
 *   passes still break.
 * - Shields never come back: healing doesn't raise the index.
 * - Each broken shield of a wild boss gives +1 to one stat (Attack, Defense, Sp. Atk, Sp. Def,
 *   Speed: not ones at +6), picked with weights equal to the boss's stats. Breaking the last
 *   shield gives +2 with 3 or more segments; breaking the second-to-last gives +2 with 5 or more.
 *   A trainer's boss gets no boosts.
 *
 * The functions take a `generation` like every mechanic; the rules are the same in all of them.
 */

/**
 * The HP at the bottom of segment `index` (0 at the last segment).
 * @param {number} maxHp
 * @param {number} segments
 * @param {number} index
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function bossSegmentBoundary(maxHp, segments, index, generation = 3) {
  return Math.round((maxHp * index) / segments);
}

/**
 * The segment index HP is in: the number of boundaries strictly below it.
 * @param {number} hp
 * @param {number} maxHp
 * @param {number} segments
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function bossSegmentIndexAt(hp, maxHp, segments, generation = 3) {
  let index = 0;
  while (index < segments - 1 && bossSegmentBoundary(maxHp, segments, index + 1) < hp) index++;
  return index;
}

/**
 * Clamp a hit's damage at the boss's segment boundaries.
 * @param {object} p
 * @param {number} p.damage - The damage before the clamp
 * @param {number} p.hp
 * @param {number} p.maxHp
 * @param {number} p.segments
 * @param {number} p.segmentIndex - The current index (shields left)
 * @param {number|object} [generation=3]
 * @returns {{damage:number, segmentIndex:number}} the damage to deal and the index after it
 */
export function bossSegmentDamage({ damage, hp, maxHp, segments, segmentIndex }, generation = 3) {
  if (segmentIndex <= 0 || segments < 2) return { damage, segmentIndex };
  const segmentHp = maxHp / segments;
  const leftover = damage - (hp - bossSegmentBoundary(maxHp, segments, segmentIndex));
  if (leftover < 0) return { damage, segmentIndex };
  const bypassed = leftover === 0 ? 0
    : Math.min(Math.max(Math.floor(Math.log2(leftover / segmentHp)), 0), segmentIndex);
  const stopAt = segmentIndex - bypassed;
  return {
    damage: Math.max(1, hp - bossSegmentBoundary(maxHp, segments, stopAt)),
    segmentIndex: Math.max(0, stopAt - 1),
  };
}

/**
 * Stat stages a broken shield gives.
 * @param {number} segments
 * @param {number} segmentIndex - The index after the shield broke
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function bossSegmentBoostStages(segments, segmentIndex, generation = 3) {
  let stages = 1;
  if (segments >= 3 && segmentIndex === 0) stages++;
  if (segments >= 5 && segmentIndex === 1) stages++;
  return stages;
}

/**
 * Pick the stat a broken shield raises, weighted by the boss's stats.
 * @param {Array<{stat:string, weight:number}>} candidates - Stats below +6 with their values
 * @param {{int(n:number):number}} rng
 * @param {number|object} [generation=3]
 * @returns {string|undefined} undefined when every stat is at +6
 */
export function pickBossBoostStat(candidates, rng, generation = 3) {
  const total = candidates.reduce((sum, c) => sum + Math.max(1, c.weight), 0);
  if (!total) return undefined;
  let roll = rng.int(total);
  for (const c of candidates) {
    roll -= Math.max(1, c.weight);
    if (roll < 0) return c.stat;
  }
  return candidates[candidates.length - 1]?.stat;
}
