import { blackoutMoneyLoss, BLACKOUT_BADGE_MULTIPLIERS } from './blackout.js';
import { withFeatures } from './features.js';
import { GEN_1, GEN_3, GEN_4 } from '../pokedex/generations.js';

describe('blackoutMoneyLoss', () => {
  test('Gen 1–3 halve the money, rounded down', () => {
    expect(blackoutMoneyLoss({ money: 3001, badgeCount: 8, highestLevel: 50 }, GEN_1)).toBe(1500);
    expect(blackoutMoneyLoss({ money: 3001 }, GEN_3)).toBe(1500);
    expect(blackoutMoneyLoss({ money: 0 }, GEN_3)).toBe(0);
  });

  test('badges: highest level × 4 × the badge multiplier (pokefirered)', () => {
    expect(BLACKOUT_BADGE_MULTIPLIERS.map(m => m * 4)).toEqual([8, 16, 24, 36, 48, 64, 80, 100, 120]);
    expect(blackoutMoneyLoss({ money: 100000, badgeCount: 0, highestLevel: 5 }, GEN_4)).toBe(40);
    expect(blackoutMoneyLoss({ money: 100000, badgeCount: 3, highestLevel: 30 }, GEN_4)).toBe(30 * 36);
    expect(blackoutMoneyLoss({ money: 100000, badgeCount: 8, highestLevel: 100 }, withFeatures(GEN_3, { blackoutMoney: 'badges' }))).toBe(12000);
  });

  test('badges: never more than the player has; out-of-range counts clamp', () => {
    expect(blackoutMoneyLoss({ money: 100, badgeCount: 8, highestLevel: 100 }, GEN_4)).toBe(100);
    expect(blackoutMoneyLoss({ money: 100000, badgeCount: 12, highestLevel: 10 }, GEN_4)).toBe(1200);
    expect(blackoutMoneyLoss({ money: -5 }, GEN_4)).toBe(0);
  });
});
