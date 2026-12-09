import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import { WEATHER } from '../../weather.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import {
  applyMoveAttrs, WeightPowerAttr, LowHpPowerAttr, HpRatioPowerAttr, FriendshipPowerAttr,
  MagnitudePowerAttr, PresentAttr, hiddenPower, HiddenPowerAttr, WeatherBallAttr, FacadeAttr,
  SmellingSaltAttr, RevengeAttr, FuryCutterAttr, RolloutAttr, TripleKickAttr, FalseSwipeAttr,
  BrickBreakAttr, terrainKey, useState,
} from './index.js';

function setup({ generation = 3, rng = [], weather = null, user = {}, target = {} } = {}) {
  const ctx = new FakeBattleContext({ generation, rng, weather });
  return { ctx, user: ctx.addBattler({ index: 0, ...user }), target: ctx.addBattler({ index: 1, ...target }) };
}
const params = (s, name, extra = {}) => {
  const move = getMoveDef(name, s.ctx.generation);
  return { ctx: s.ctx, user: s.user, target: s.target, move, power: move.power, moveType: move.type, ...extra };
};
const run = (trigger, p, attrs) => { applyMoveAttrs(trigger, p, attrs); return p; };

describe('useState', () => {
  test('creates the per-use scratch object once', () => {
    const p = {};
    useState(p).x = 1;
    expect(useState(p)).toEqual({ x: 1 });
  });
});

describe('WeightPowerAttr', () => {
  test.each([[5, 20], [10, 40], [30, 60], [99.9, 80], [150, 100], [200, 120], [460, 120]])('%p kg → %p', (w, power) => {
    const s = setup({ target: { weight: w } });
    expect(run('power', params(s, 'Low Kick'), [new WeightPowerAttr()]).power).toBe(power);
  });
});

describe('LowHpPowerAttr', () => {
  test.each([[1, 200], [2, 200], [5, 150], [15, 100], [30, 80], [60, 40], [100, 20]])('hp %p/100 → %p', (hp, power) => {
    const s = setup({ user: { hp } });
    expect(run('power', params(s, 'Flail'), [new LowHpPowerAttr()]).power).toBe(power);
  });

  test('scaled HP 0 but alive counts as 1', () => {
    const s = setup({ user: { hp: 1, maxHp: 500 } });
    expect(run('power', params(s, 'Reversal'), [new LowHpPowerAttr()]).power).toBe(200);
  });
});

describe('HpRatioPowerAttr', () => {
  test('power × hp / maxHp, minimum 1', () => {
    expect(run('power', params(setup({ user: { hp: 50 } }), 'Eruption'), [new HpRatioPowerAttr()]).power).toBe(75);
    expect(run('power', params(setup({ user: { hp: 1, maxHp: 400 } }), 'Water Spout'), [new HpRatioPowerAttr()]).power).toBe(1);
  });
});

describe('FriendshipPowerAttr', () => {
  test('Return and Frustration', () => {
    expect(run('power', params(setup({ user: { friendship: 255 } }), 'Return'), [new FriendshipPowerAttr()]).power).toBe(102);
    expect(run('power', params(setup({ user: { friendship: 0 } }), 'Frustration'), [new FriendshipPowerAttr(true)]).power).toBe(102);
    expect(run('power', params(setup({ user: { friendship: 255 } }), 'Frustration'), [new FriendshipPowerAttr(true)]).power).toBe(1);
  });
});

describe('MagnitudePowerAttr', () => {
  test('rolls once on charge, every target gets the same power', () => {
    const s = setup({ rng: [70] });
    const attrs = [new MagnitudePowerAttr()];
    const state = {};
    run('charge', { ...params(s, 'Magnitude'), state }, attrs);
    expect(s.ctx.messages).toEqual([{ key: 'magnitude', params: { magnitude: 8 } }]);
    expect(run('power', params(s, 'Magnitude', { state }), attrs).power).toBe(90);
    expect(run('power', params(s, 'Magnitude', { state }), attrs).power).toBe(90);
    expect(s.ctx.rng.calls).toHaveLength(1);
  });

  test.each([[0, 10], [4, 10], [5, 30], [34, 50], [64, 70], [94, 110], [99, 150]])('roll %p → %p', (r, power) => {
    const s = setup({ rng: [r] });
    expect(run('power', params(s, 'Magnitude'), [new MagnitudePowerAttr()]).power).toBe(power);
  });
});

describe('PresentAttr', () => {
  test.each([[0, 40], [101, 40], [102, 80], [177, 80], [178, 120], [203, 120]])('roll %p → %p', (r, power) => {
    const s = setup({ rng: [r] });
    expect(run('power', params(s, 'Present'), [new PresentAttr()]).power).toBe(power);
  });

  test('heal branch skips damage and heals 1/4', () => {
    const s = setup({ rng: [210], target: { hp: 10 } });
    const p = run('power', params(s, 'Present'), [new PresentAttr()]);
    expect(p.skipDamage).toBe(true);
    expect(s.target.hp).toBe(35);
  });

  test('heal branch at full HP: cannot receive the gift', () => {
    const s = setup({ rng: [250] });
    run('power', params(s, 'Present'), [new PresentAttr()]);
    expect(s.ctx.messages[0].key).toBe('cantReceiveGift');
  });
});

describe('hiddenPower', () => {
  test('Gen 3: all 31 IVs → Dark 70', () => {
    expect(hiddenPower({ hp: 31, attack: 31, defense: 31, speed: 31, spAttack: 31, spDefense: 31 }, 3)).toEqual({ type: 'DARK', power: 70 });
  });

  test('Gen 3: all 0 IVs → Fighting 30', () => {
    expect(hiddenPower({ hp: 0, attack: 0, defense: 0, speed: 0, spAttack: 0, spDefense: 0 }, 3)).toEqual({ type: 'FIGHTING', power: 30 });
  });

  test('Gen 3: 30/31 spread for Fire', () => {
    // Fire: typeBits with atk, spa, spe even (bits 1,3,4 = 0) → 0b100101 = 37 → 15·37/63 = 8 → FIRE
    expect(hiddenPower({ hp: 31, attack: 30, defense: 31, speed: 30, spAttack: 30, spDefense: 31 }, 3).type).toBe('FIRE');
  });

  test('Gen 2: max DVs → Dark 70', () => {
    expect(hiddenPower({ hp: 15, attack: 15, defense: 15, speed: 15, spAttack: 15, spDefense: 15 }, 2)).toEqual({ type: 'DARK', power: 70 });
  });

  test('Gen 2: zero DVs → Fighting 31', () => {
    expect(hiddenPower({ hp: 0, attack: 0, defense: 0, speed: 0, spAttack: 0, spDefense: 0 }, 2)).toEqual({ type: 'FIGHTING', power: 31 });
  });

  test('HiddenPowerAttr sets power and type from the user', () => {
    const s = setup({ user: { ivs: { hp: 0, attack: 0, defense: 0, speed: 0, spAttack: 0, spDefense: 0 } } });
    const p = run('power', params(s, 'Hidden Power'), [new HiddenPowerAttr()]);
    expect([p.power, p.moveType]).toEqual([30, 'FIGHTING']);
  });
});

describe('WeatherBallAttr', () => {
  test('no weather: unchanged', () => {
    const p = run('power', params(setup(), 'Weather Ball'), [new WeatherBallAttr()]);
    expect(p.dmgMultiplier).toBeUndefined();
    expect(p.moveType).toBe('NORMAL');
  });

  test.each([[WEATHER.RAIN, 'WATER'], [WEATHER.SUN, 'FIRE'], [WEATHER.SANDSTORM, 'ROCK'], [WEATHER.HAIL, 'ICE']])('%p → ×2 %p', (w, type) => {
    const p = run('power', params(setup({ weather: w }), 'Weather Ball'), [new WeatherBallAttr()]);
    expect([p.dmgMultiplier, p.moveType]).toEqual([2, type]);
  });
});

describe('FacadeAttr / RevengeAttr', () => {
  test('Facade doubles when burned, not when asleep', () => {
    expect(run('power', params(setup({ user: { status: STATUS.BURN } }), 'Facade'), [new FacadeAttr()]).dmgMultiplier).toBe(2);
    expect(run('power', params(setup({ user: { status: STATUS.SLEEP } }), 'Facade'), [new FacadeAttr()]).dmgMultiplier).toBeUndefined();
  });

  test('Revenge doubles after the target hit the user this turn', () => {
    expect(run('power', params(setup({ user: { hitThisTurnBy: [1] } }), 'Revenge'), [new RevengeAttr()]).dmgMultiplier).toBe(2);
    expect(run('power', params(setup({ user: { hitThisTurnBy: [3] } }), 'Revenge'), [new RevengeAttr()]).dmgMultiplier).toBeUndefined();
  });
});

describe('SmellingSaltAttr', () => {
  test('doubles vs paralysis and cures it on hit', () => {
    const s = setup({ target: { status: STATUS.PARALYZE } });
    const attrs = [new SmellingSaltAttr()];
    expect(run('power', params(s, 'Smelling Salts'), attrs).dmgMultiplier).toBe(2);
    run('hit', params(s, 'Smelling Salts'), attrs);
    expect(s.target.status).toBeNull();
    expect(s.ctx.messages[0].key).toBe('curedParalysis');
  });

  test('no boost behind a Substitute', () => {
    const s = setup({ target: { status: STATUS.PARALYZE, tags: { [VOLATILE.SUBSTITUTE]: {} } } });
    expect(run('power', params(s, 'Smelling Salts'), [new SmellingSaltAttr()]).dmgMultiplier).toBeUndefined();
  });
});

describe('FuryCutterAttr', () => {
  test('doubles per consecutive hit up to ×16 and resets on a miss', () => {
    const s = setup();
    const attrs = [new FuryCutterAttr()];
    const powers = [];
    for (let i = 0; i < 6; i++) {
      const state = {};
      powers.push(run('power', params(s, 'Fury Cutter', { state }), attrs).power);
      run('afterMove', params(s, 'Fury Cutter', { state, anyHit: true }), attrs);
    }
    expect(powers).toEqual([10, 20, 40, 80, 160, 160]);
    run('afterMove', params(s, 'Fury Cutter', { state: {}, anyHit: false }), attrs);
    expect(s.user.hasTag(VOLATILE.FURY_CUTTER)).toBe(false);
  });
});

describe('RolloutAttr', () => {
  test('5 turns of doubling, then the lock ends', () => {
    const s = setup();
    const attrs = [new RolloutAttr()];
    const powers = [];
    for (let i = 0; i < 5; i++) {
      powers.push(run('power', params(s, 'Rollout'), attrs).power);
      run('afterMove', params(s, 'Rollout', { anyHit: true }), attrs);
    }
    expect(powers).toEqual([30, 60, 120, 240, 480]);
    expect(s.user.hasTag(VOLATILE.ROLLOUT)).toBe(false);
  });

  test('Defense Curl doubles; a miss ends it', () => {
    const s = setup({ user: { tags: { [VOLATILE.DEFENSE_CURL]: {}, [VOLATILE.ROLLOUT]: { count: 2 } } } });
    const attrs = [new RolloutAttr()];
    expect(run('power', params(s, 'Ice Ball'), attrs).power).toBe(240);
    run('afterMove', params(s, 'Ice Ball', { anyHit: false }), attrs);
    expect(s.user.hasTag(VOLATILE.ROLLOUT)).toBe(false);
  });
});

describe('TripleKickAttr / FalseSwipeAttr', () => {
  test('3 hits with accuracy each, power 10/20/30', () => {
    const s = setup();
    const attrs = [new TripleKickAttr()];
    const h = run('hits', params(s, 'Triple Kick'), attrs);
    expect([h.hitCount, h.accuracyEachHit]).toEqual([3, true]);
    expect([0, 1, 2].map(i => run('power', params(s, 'Triple Kick', { hitIndex: i }), attrs).power)).toEqual([10, 20, 30]);
  });

  test('False Swipe sets leaveOneHp', () => {
    expect(run('power', params(setup(), 'False Swipe'), [new FalseSwipeAttr()]).leaveOneHp).toBe(true);
  });
});

describe('BrickBreakAttr', () => {
  test('shatters the foe side screens on the first hit only', () => {
    const s = setup();
    s.ctx.sideConditions.enemy = { REFLECT: { turns: 3 }, LIGHT_SCREEN: { turns: 2 } };
    const attrs = [new BrickBreakAttr()];
    run('power', params(s, 'Brick Break', { hitIndex: 1 }), attrs);
    expect(Object.keys(s.ctx.sideConditions.enemy)).toHaveLength(2);
    run('power', params(s, 'Brick Break', { hitIndex: 0 }), attrs);
    expect(s.ctx.sideConditions.enemy).toEqual({});
    expect(s.ctx.messages[0].key).toBe('wallShattered');
  });

  test('nothing to break: no message', () => {
    const s = setup();
    s.ctx.sideConditions.player[SIDE_CONDITION.REFLECT] = {};
    run('power', params(s, 'Brick Break'), [new BrickBreakAttr()]);
    expect(s.ctx.messages).toEqual([]);
  });
});

describe('terrainKey', () => {
  test('defaults to BUILDING', () => {
    expect(terrainKey(null)).toBe('BUILDING');
    expect(terrainKey('lava')).toBe('BUILDING');
    expect(terrainKey('long grass')).toBe('LONG_GRASS');
  });
});
