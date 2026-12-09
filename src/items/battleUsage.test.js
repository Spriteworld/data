import Items from './index.js';
import BallItem from './BallItem.js';
import { getBattleItemEffect } from './battle/battleEffects.js';

// battleUsage is the flag that lets an item be picked from the battle bag (pokeemerald's
// gItems[].battleUsage). What it does comes from the effect table, so the two must agree.
const items = Object.values(Items).map(C => new C());
const hasEffect = item => [1, 2, 3].some(gen => getBattleItemEffect(item.getId(), gen));

describe('battleUsage', () => {
  test('is false, "medicine" or "other"', () => {
    for (const item of items) expect([false, 'medicine', 'other']).toContain(item.getBattleUsage());
  });

  test('balls are "other" (thrown, no party menu)', () => {
    for (const item of items.filter(i => i instanceof BallItem)) expect(item.getBattleUsage()).toBe('other');
  });

  test('every item with a battle effect is flagged, and every flagged non-ball has one', () => {
    for (const item of items) {
      if (item instanceof BallItem) continue;
      expect([item.getId(), item.isBattleUsable()]).toEqual([item.getId(), hasEffect(item)]);
    }
  });

  test('"medicine" picks a party member, "other" acts on the active battler or the battle', () => {
    for (const item of items) {
      if (item instanceof BallItem || !item.isBattleUsable()) continue;
      const uses = [1, 2, 3].map(g => getBattleItemEffect(item.getId(), g)?.use).filter(Boolean);
      const expected = item.getBattleUsage() === 'medicine' ? ['medicine', 'pp'] : ['stat', 'escape'];
      for (const use of uses) expect([item.getId(), expected.includes(use)]).toEqual([item.getId(), true]);
    }
  });
});
