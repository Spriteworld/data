import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { VOLATILE } from '../../volatile.js';
import { applyMoveAttrs } from './index.js';

function setup() {
  const ctx = new FakeBattleContext({ generation: 3 });
  return { ctx, user: ctx.addBattler({ index: 0 }), target: ctx.addBattler({ index: 1 }) };
}
const run = (s, name, extra = {}) => {
  const move = getMoveDef(name, 3);
  const p = { ctx: s.ctx, user: s.user, target: s.user, move, ...extra };
  return { p, result: applyMoveAttrs('hit', p, move.attrs) };
};
const keys = ctx => ctx.messages.map(m => m.key);

describe('InterceptAttr', () => {
  test.each([['Magic Coat', VOLATILE.MAGIC_COAT, 'shroudedItself'], ['Snatch', VOLATILE.SNATCH, 'waitsForTarget']])(
    '%s sets its tag with a message',
    (name, tag, key) => {
      const s = setup();
      run(s, name, { lastToMove: false });
      expect(s.user.hasTag(tag)).toBe(true);
      expect(keys(s.ctx)).toEqual([key]);
    },
  );

  test.each([['Magic Coat', VOLATILE.MAGIC_COAT], ['Snatch', VOLATILE.SNATCH]])(
    '%s fails when the user is last to move',
    (name, tag) => {
      const s = setup();
      run(s, name, { lastToMove: true });
      expect(s.user.hasTag(tag)).toBe(false);
      expect(keys(s.ctx)).toEqual([]);
    },
  );
});

describe('Follow Me', () => {
  test('sets CENTER_OF_ATTENTION: "became the center of attention"', () => {
    const s = setup();
    run(s, 'Follow Me');
    expect(s.user.hasTag(VOLATILE.FOLLOW_ME)).toBe(true);
    expect(keys(s.ctx)).toEqual(['centerOfAttention']);
  });
});
