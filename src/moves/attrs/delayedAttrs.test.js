import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import { applyMoveAttrs, FutureAttackAttr, WishAttr } from './index.js';

function setup(generation = 3) {
  const ctx = new FakeBattleContext({ generation });
  return { ctx, user: ctx.addBattler({ index: 0 }), target: ctx.addBattler({ index: 1 }) };
}
const params = (s, name, extra = {}) => ({ ctx: s.ctx, user: s.user, target: s.target, move: getMoveDef(name, s.ctx.generation), ...extra });
const keys = ctx => ctx.messages.map(m => m.key);

describe('FutureAttackAttr', () => {
  test('Future Sight and Doom Desire map to it on the use trigger', () => {
    for (const name of ['Future Sight', 'Doom Desire']) {
      const attrs = getMoveDef(name, 3).attrs;
      expect(attrs.map(a => a.constructor.key)).toEqual(['FutureAttackAttr']);
      expect(attrs[0].runsOn('use')).toBe(true);
    }
  });

  test('stores the typeless damage on the target slot for 3 turns', () => {
    const s = setup();
    const p = params(s, 'Future Sight', { typelessDamage: () => 42 });
    applyMoveAttrs('use', p, [new FutureAttackAttr()]);
    expect(p.handled).toBe(true);
    expect(p.fail).toBeUndefined();
    expect(s.ctx.slotEffect(1, SIDE_CONDITION.FUTURE_SIGHT)).toEqual({ turns: 3, moveId: p.move.id, damage: 42, sourceIndex: 0 });
    expect(keys(s.ctx)).toEqual(['foresawAttack']);
  });

  test('Doom Desire: "chose DOOM DESIRE as its destiny"', () => {
    const s = setup();
    applyMoveAttrs('use', params(s, 'Doom Desire', { typelessDamage: () => 1 }), [new FutureAttackAttr()]);
    expect(keys(s.ctx)).toEqual(['choseDoomDesire']);
  });

  test('fails while one is pending on the slot', () => {
    const s = setup();
    applyMoveAttrs('use', params(s, 'Future Sight'), [new FutureAttackAttr()]);
    const p = params(s, 'Doom Desire');
    applyMoveAttrs('use', p, [new FutureAttackAttr()]);
    expect(p.handled).toBe(true);
    expect(p.fail).toBe(true);
    expect(keys(s.ctx)).toEqual(['foresawAttack']);
  });
});

describe('WishAttr', () => {
  test('Wish maps to it', () => {
    expect(getMoveDef('Wish', 3).attrs.map(a => a.constructor.key)).toEqual(['WishAttr']);
  });

  test("sets a 2-turn Wish on the user's slot, silently; fails while one is pending", () => {
    const s = setup();
    expect(applyMoveAttrs('hit', params(s, 'Wish'), [new WishAttr()])).toBe(true);
    expect(s.ctx.slotEffect(0, SIDE_CONDITION.WISH)).toEqual({ turns: 2, sourceIndex: 0 });
    expect(keys(s.ctx)).toEqual([]);
    expect(applyMoveAttrs('hit', params(s, 'Wish'), [new WishAttr()])).toBe(false);
  });
});
