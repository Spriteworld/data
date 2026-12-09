import { feature } from './features.js';

/**
 * Blackout (white-out) money: what losing a battle costs, charged by the game after the battle (the engine
 * pays no money for a loss). The `blackoutMoney` battle feature picks the rule.
 *
 * - half (pokered / pokecrystal HandleBlackOut, pokeemerald DoWhiteOut): half the player's money, rounded down.
 * - badges (pokefirered ComputeWhiteOutMoneyLoss, Gen 4+ the same table): the party's highest level × 4 ×
 *   the multiplier for the number of badges owned (2, 4, 6, 9, 12, 16, 20, 25, 30), never more than the
 *   player has.
 */

/** Badge count (0–8) → the multiplier in pokefirered sWhiteOutMoneyLossMultipliers. */
export const BLACKOUT_BADGE_MULTIPLIERS = Object.freeze([2, 4, 6, 9, 12, 16, 20, 25, 30]);

/**
 * The money a blackout takes.
 * @param {object} opts
 * @param {number} opts.money - The player's money
 * @param {number} [opts.badgeCount=0] - Badges owned (0–8)
 * @param {number} [opts.highestLevel=1] - The party's highest level
 * @param {number|object} generation
 * @returns {number} the amount lost (0 … money)
 */
export function blackoutMoneyLoss({ money, badgeCount = 0, highestLevel = 1 }, generation) {
  const held = Math.max(0, Math.floor(money ?? 0));
  if (feature(generation, 'blackoutMoney') === 'half') return Math.floor(held / 2);
  const badges = Math.min(8, Math.max(0, badgeCount));
  const loss = Math.max(1, highestLevel) * 4 * BLACKOUT_BADGE_MULTIPLIERS[badges];
  return Math.min(held, loss);
}
