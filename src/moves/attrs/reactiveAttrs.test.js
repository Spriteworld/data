import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { VOLATILE } from '../../volatile.js';
import {
  applyMoveAttrs, CounterAttr, BideAttr, RageAttr, UproarAttr, RestAttr, getEffectAttrs,
} from './index.js';

const TACKLE = 33;
const EMBER = 52;
const GROWL = 45;
const KARATE_CHOP = 2;
const COUNTER = 68;

function setup({ generation = 3, rng = [], user = {}, target = {}, ctx = {} } = {}) {
  const c = new FakeBattleContext({ generation, rng, ...ctx });
  return {
    ctx: c,
    user: c.addBattler({ index: 0, moveIds: [COUNTER], ...user }),
    target: c.addBattler({ index: 1, moveIds: [TACKLE, EMBER], ...target }),
  };
}
const params = (s, name) => ({ ctx: s.ctx, user: s.user, target: s.target, move: getMoveDef(name, s.ctx.generation), state: {} });
const counter = (s, name = 'Counter', kind = 'physical') => {
  const p = params(s, name);
  const attr = new CounterAttr(kind);
  applyMoveAttrs('accuracy', p, [attr]);
  if (!p.fail) applyMoveAttrs('damage', p, [attr]);
  return p;
};
const took = (kind, amount, by = 1) => ({ turnDamage: { physical: 0, physicalBy: null, special: 0, specialBy: null, [kind]: amount, [`${kind}By`]: by } });

// ─── Counter / Mirror Coat ──────────────────────────────────────────────────

describe('CounterAttr', () => {
  test('Gen 3: twice the physical damage taken this turn', () => {
    const p = counter(setup({ user: took('physical', 30) }));
    expect(p.fail).toBeUndefined();
    expect(p.fixedDamage).toBe(60);
  });

  test('Gen 3: fails without physical damage, or when it came from an ally', () => {
    expect(counter(setup()).fail).toBe(true);
    expect(counter(setup({ user: took('special', 30) })).fail).toBe(true);
    const s = setup({ user: took('physical', 30, 2) });
    s.ctx.addBattler({ index: 2 });
    expect(counter(s).fail).toBe(true);
  });

  test('Gen 3: fails when the foe that hit it has fainted', () => {
    expect(counter(setup({ user: took('physical', 30), target: { hp: 0 } })).fail).toBe(true);
  });

  test('Mirror Coat reflects special damage only', () => {
    expect(counter(setup({ user: took('special', 25) }), 'Mirror Coat', 'special').fixedDamage).toBe(50);
    expect(counter(setup({ user: took('physical', 25) }), 'Mirror Coat', 'special').fail).toBe(true);
  });

  test("Gen 2: the foe's last move must be a damaging move of that kind", () => {
    const ok = setup({ generation: 2, user: took('physical', 20), target: { lastMoveId: TACKLE } });
    expect(counter(ok).fixedDamage).toBe(40);
    const special = setup({ generation: 2, user: took('physical', 20), target: { lastMoveId: EMBER } });
    expect(counter(special).fail).toBe(true);
    const status = setup({ generation: 2, user: took('physical', 20), target: { lastMoveId: GROWL } });
    expect(counter(status).fail).toBe(true);
  });

  test('Gen 1: last battle damage when the foe last used a Normal/Fighting attack; ignores immunity', () => {
    const p = counter(setup({ generation: 1, ctx: { lastMoveDamage: 45 }, target: { lastMoveId: KARATE_CHOP } }));
    expect(p.fixedDamage).toBe(90);
    expect(p.ignoreImmunity).toBe(true);
    expect(counter(setup({ generation: 1, ctx: { lastMoveDamage: 45 }, target: { lastMoveId: EMBER } })).fail).toBe(true);
    expect(counter(setup({ generation: 1, ctx: { lastMoveDamage: 45 }, target: { lastMoveId: COUNTER } })).fail).toBe(true);
    expect(counter(setup({ generation: 1, target: { lastMoveId: TACKLE } })).fail).toBe(true);
  });
});

// ─── Bide / Rage / Uproar ───────────────────────────────────────────────────

describe('BideAttr', () => {
  test('Gen 3: starts storing for two more turns and stops the move', () => {
    const s = setup();
    const p = params(s, 'Bide');
    expect(applyMoveAttrs('charge', p, [new BideAttr()])).toBe(true);
    expect(p.charging).toBe(true);
    expect(s.user.getTag(VOLATILE.BIDE)).toEqual({ turns: 2, damage: 0, targetIndex: null });
  });

  test('Gen 1/2: 2–3 turns', () => {
    const s = setup({ generation: 1, rng: [1] });
    applyMoveAttrs('charge', params(s, 'Bide'), [new BideAttr()]);
    expect(s.user.getTag(VOLATILE.BIDE).turns).toBe(3);
  });
});

describe('RageAttr', () => {
  test('sets RAGE on the user silently', () => {
    const s = setup();
    expect(applyMoveAttrs('hit', params(s, 'Rage'), [new RageAttr()])).toBe(true);
    expect(s.user.hasTag(VOLATILE.RAGE)).toBe(true);
    expect(s.ctx.messages).toEqual([]);
  });

  test('Gen 2: power is ×(rage counter + 1); other gens leave it alone', () => {
    const s = setup({ generation: 2, user: { tags: { [VOLATILE.RAGE]: { counter: 2 } } } });
    const p = params(s, 'Rage');
    applyMoveAttrs('power', p, [new RageAttr()]);
    expect(p.rageMultiplier).toBe(3);
    const g3 = params(setup({ user: { tags: { [VOLATILE.RAGE]: { counter: 2 } } } }), 'Rage');
    applyMoveAttrs('power', g3, [new RageAttr()]);
    expect(g3.rageMultiplier).toBeUndefined();
  });
});

describe('UproarAttr', () => {
  test('starts a 2–5 turn uproar once', () => {
    const s = setup({ rng: [3] });
    expect(applyMoveAttrs('hit', params(s, 'Uproar'), [new UproarAttr()])).toBe(true);
    expect(s.user.getTag(VOLATILE.UPROAR)).toEqual({ turns: 5 });
    expect(s.ctx.messages.map(m => m.key)).toEqual(['causedUproar']);
    expect(applyMoveAttrs('hit', params(s, 'Uproar'), [new UproarAttr()])).toBe(false);
  });

  test('Rest fails during an uproar', () => {
    const s = setup({ ctx: { uproar: true }, user: { hp: 10 } });
    expect(applyMoveAttrs('hit', params(s, 'Rest'), [new RestAttr()])).toBe(true);
    expect(s.user.status).toBeNull();
    expect(s.ctx.messages.map(m => m.key)).toEqual(['cantSleepUproar']);
  });
});

describe('getEffectAttrs (reactive)', () => {
  test.each([
    ['Counter', 1, CounterAttr], ['Counter', 3, CounterAttr], ['Mirror Coat', 2, CounterAttr],
    ['Bide', 1, BideAttr], ['Rage', 3, RageAttr], ['Uproar', 3, UproarAttr],
  ])('%s (Gen %p) maps to its attr', (name, gen, Attr) => {
    expect(getEffectAttrs(getMoveDef(name, gen), gen).some(a => a instanceof Attr)).toBe(true);
  });

  test('Focus Punch is mapped (the engine handles it)', () => {
    expect(getMoveDef('Focus Punch', 3).attrs).toEqual([]);
  });
});
