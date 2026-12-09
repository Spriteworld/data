import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { applyMoveAttrs } from './index.js';
import { isMail, isUntakeableItem } from './itemMoveAttrs.js';

function setup({ generation = 3, user = {}, target = {}, userIndex = 0 } = {}) {
  const ctx = new FakeBattleContext({ generation });
  const u = ctx.addBattler({ index: userIndex, ...user });
  const t = ctx.addBattler({ index: userIndex === 0 ? 1 : 0, ...target });
  return { ctx, user: u, target: t };
}
/** Run `name`'s hit attrs; returns whether it worked. */
const use = (s, name, extra = {}) => {
  const move = getMoveDef(name, s.ctx.generation);
  const p = { ctx: s.ctx, user: s.user, target: s.target, move, state: {}, ...extra };
  const ok = applyMoveAttrs('hit', p, move.attrs);
  s.p = p;
  return ok;
};
const keys = s => s.ctx.messages.map(m => m.key);

describe('item move attrs: mapping', () => {
  test.each(['Thief', 'Covet', 'Knock Off', 'Trick', 'Recycle'])('%s has one hit attr', name => {
    const attrs = getMoveDef(name, 3).attrs;
    expect(attrs).toHaveLength(1);
    expect(attrs[0].runsOn('hit')).toBe(true);
  });

  test('Thief and Knock Off are stopped by a Substitute; Trick and Recycle are not', () => {
    expect(getMoveDef('Thief', 3).attrs[0].blockedBySubstitute).toBe(true);
    expect(getMoveDef('Knock Off', 3).attrs[0].blockedBySubstitute).toBe(true);
    expect(getMoveDef('Trick', 3).attrs[0].blockedBySubstitute).toBe(false);
    expect(getMoveDef('Recycle', 3).attrs[0].blockedBySubstitute).toBe(false);
  });

  test('isMail / isUntakeableItem', () => {
    expect(isMail('ORANGE_MAIL')).toBe(true);
    expect(isMail('leftovers')).toBe(false);
    expect(isUntakeableItem('enigma_berry')).toBe(true);
    expect(isUntakeableItem(null)).toBe(false);
  });
});

describe('StealItemAttr (Thief / Covet)', () => {
  test("an item-less user takes the target's item for good", () => {
    const s = setup({ target: { item: 'leftovers' } });
    expect(use(s, 'Thief')).toBe(true);
    expect(s.user.item).toBe('leftovers');
    expect(s.target.item).toBe(null);
    expect(s.ctx.log).toContainEqual(['setItem', 0, 'leftovers', 'permanent']);
    expect(s.ctx.messages).toEqual([{ key: 'stoleItem', params: { pokemon: s.user, target: s.target, item: 'leftovers' } }]);
  });

  test('works on a target the hit made faint', () => {
    const s = setup({ target: { item: 'leftovers', hp: 0 } });
    expect(s.target.fainted).toBe(true);
    expect(use(s, 'Thief')).toBe(true);
  });

  test.each([
    ['the user holds an item', { item: 'charcoal' }, { item: 'leftovers' }],
    ['the target has no item', {}, {}],
    ['the target holds Mail', {}, { item: 'ORANGE_MAIL' }],
    ['the target holds the Enigma Berry', {}, { item: 'ENIGMA_BERRY' }],
    ["the user's item was knocked off", { knockedOff: true }, { item: 'leftovers' }],
  ])('Gen 3: nothing when %s', (_, user, target) => {
    const s = setup({ user, target });
    expect(use(s, 'Thief')).toBe(false);
    expect(s.ctx.messages).toEqual([]);
  });

  test('Gen 3: the enemy side never steals', () => {
    const s = setup({ userIndex: 1, target: { item: 'leftovers' } });
    expect(use(s, 'Thief')).toBe(false);
  });

  test("Gen 3: Sticky Hold keeps the item, with its message", () => {
    const s = setup({ target: { item: 'leftovers', ability: 'STICKY_HOLD' } });
    expect(use(s, 'Thief')).toBe(false);
    expect(s.target.item).toBe('leftovers');
    expect(keys(s)).toEqual(['madeMoveIneffective']);
  });

  test('Gen 3: Sticky Hold says nothing when there is no item', () => {
    const s = setup({ target: { ability: 'STICKY_HOLD' } });
    use(s, 'Thief');
    expect(keys(s)).toEqual([]);
  });

  test('Gen 2: the enemy steals too; its own text', () => {
    const s = setup({ generation: 2, userIndex: 1, target: { item: 'leftovers' } });
    expect(use(s, 'Thief')).toBe(true);
    expect(s.ctx.messages).toEqual([{ key: 'stoleItemGen2', params: { pokemon: s.user, item: 'leftovers' } }]);
  });
});

describe('KnockOffAttr', () => {
  test('the target loses its item for the battle', () => {
    const s = setup({ target: { item: 'leftovers' } });
    expect(use(s, 'Knock Off')).toBe(true);
    expect(s.target.item).toBe(null);
    expect(s.target.knockedOff).toBe(true);
    expect(s.ctx.log).toContainEqual(['setItem', 1, null, 'knockOff']);
    expect(keys(s)).toEqual(['knockedOffItem']);
  });

  test('the enemy can knock off items too', () => {
    const s = setup({ userIndex: 1, target: { item: 'leftovers' } });
    expect(use(s, 'Knock Off')).toBe(true);
  });

  test('nothing on a fainted target or one with no item', () => {
    const fainted = setup({ target: { item: 'leftovers', hp: 0 } });
    expect(use(fainted, 'Knock Off')).toBe(false);
    expect(use(setup(), 'Knock Off')).toBe(false);
  });

  test('Sticky Hold keeps the item', () => {
    const s = setup({ target: { item: 'leftovers', ability: 'STICKY_HOLD' } });
    expect(use(s, 'Knock Off')).toBe(false);
    expect(s.target.item).toBe('leftovers');
    expect(keys(s)).toEqual(['madeMoveIneffective']);
  });
});

describe('TrickAttr', () => {
  test('swaps the items for good', () => {
    const s = setup({ user: { item: 'charcoal' }, target: { item: 'leftovers' } });
    expect(use(s, 'Trick')).toBe(true);
    expect(s.user.item).toBe('leftovers');
    expect(s.target.item).toBe('charcoal');
    expect(s.ctx.messages.map(m => [m.key, m.params.item])).toEqual([
      ['switchedItems', undefined], ['obtainedItem', 'leftovers'], ['obtainedItem', 'charcoal'],
    ]);
  });

  test('works with one item: only who got it is told', () => {
    const s = setup({ target: { item: 'leftovers' } });
    expect(use(s, 'Trick')).toBe(true);
    expect(s.ctx.messages.map(m => [m.key, m.params.pokemon])).toEqual([['switchedItems', s.user], ['obtainedItem', s.user]]);
  });

  test.each([
    ['neither holds an item', {}, {}],
    ['the user holds Mail', { item: 'ORANGE_MAIL' }, {}],
    ['the target holds the Enigma Berry', { item: 'charcoal' }, { item: 'ENIGMA_BERRY' }],
    ["the target's item was knocked off", { item: 'charcoal' }, { knockedOff: true }],
  ])('fails when %s', (_, user, target) => {
    expect(use(setup({ user, target }), 'Trick')).toBe(false);
  });

  test('fails for the enemy side', () => {
    expect(use(setup({ userIndex: 1, user: { item: 'charcoal' } }), 'Trick')).toBe(false);
  });

  test('Sticky Hold: its message instead of "But it failed!"', () => {
    const s = setup({ user: { item: 'charcoal' }, target: { item: 'leftovers', ability: 'STICKY_HOLD' } });
    expect(use(s, 'Trick')).toBe(false);
    expect(s.p.silentFail).toBe(true);
    expect(keys(s)).toEqual(['madeMoveIneffective']);
  });
});

describe('RecycleAttr', () => {
  test('gives back the used item', () => {
    const s = setup({ user: { usedItem: 'sitrus_berry' } });
    expect(use(s, 'Recycle')).toBe(true);
    expect(s.user.item).toBe('sitrus_berry');
    expect(s.user.usedItem).toBe(null);
    expect(s.ctx.messages).toEqual([{ key: 'foundOneItem', params: { pokemon: s.user, item: 'sitrus_berry' } }]);
  });

  test('fails with no used item, or while holding one', () => {
    expect(use(setup(), 'Recycle')).toBe(false);
    expect(use(setup({ user: { usedItem: 'sitrus_berry', item: 'leftovers' } }), 'Recycle')).toBe(false);
  });
});
