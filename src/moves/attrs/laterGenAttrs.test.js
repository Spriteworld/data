import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { applyMoveAttrs, PROTECT_STREAK } from './index.js';
import { getMoveDef } from '../moveDefs.js';
import { passesSubstitute } from '../substitute.js';
import { abilityPowerMods } from '../../mechanics/abilityDamage.js';
import { VOLATILE } from '../../volatile.js';
import { SIDE_CONDITION } from '../../sideConditions.js';

/** Move rules that change in Gens 4–8 (pokeplatinum, pokebw2 and pokeemerald-expansion). Gens 1–3 have their own tests. */

/** A user (0) and target (1), both with Tackle as their last move. */
function setup(generation, { rng = [], weather = null, user = {}, target = {} } = {}) {
  const ctx = new FakeBattleContext({ generation, rng, weather });
  const last = { lastMoveId: 33, moveIds: [33], moveSlots: [{ id: 33, pp: 20, maxPp: 35 }] };
  return { ctx, user: ctx.addBattler({ index: 0, ...user }), target: ctx.addBattler({ index: 1, ...last, ...target }) };
}
/** Run a move's attrs for `trigger`; returns the params. */
function run(s, name, trigger = 'hit', extra = {}) {
  const p = { ctx: s.ctx, user: s.user, target: s.target, move: getMoveDef(name, s.ctx.generation), ...extra };
  applyMoveAttrs(trigger, p);
  return p;
}
/** The `turns` a move stores in its tag, for the lowest and highest roll. */
const turnsOf = (generation, name, tag, { who = 'target', queued = null, extra = {} } = {}) => [false, true].map(top => {
  const rng = { int: n => (top ? n - 1 : 0), chance: () => true };
  const s = setup(generation, { rng, target: { queued } });
  run(s, name, 'hit', extra);
  return s[who].getTag(tag)?.turns;
});
const lost = (s, b) => s.ctx.log.filter(([m, who]) => m === 'damage' && who === b.index).map(e => e[2]);

describe('turn counts', () => {
  test.each([
    ['disable', VOLATILE.DISABLED, 4, [3, 6], [3, 6]],
    ['disable', VOLATILE.DISABLED, 5, [4, 4], [5, 5]],
    ['encore', VOLATILE.ENCORE, 4, [3, 7], [3, 7]],
    ['encore', VOLATILE.ENCORE, 5, [3, 3], [4, 4]],
    ['taunt', VOLATILE.TAUNT, 4, [3, 5], [3, 5]],
    ['taunt', VOLATILE.TAUNT, 5, [3, 3], [4, 4]],
  ])('%s (%s) in Gen %i: %j before the target moves, %j after', (name, tag, gen, before, after) => {
    const waiting = getMoveDef('tackle', gen);
    expect(turnsOf(gen, name, tag, { queued: waiting })).toEqual(before);
    expect(turnsOf(gen, name, tag)).toEqual(after);
  });

  test('binding moves: 3–6 in Gen 4, 5–6 from Gen 5', () => {
    const o = { extra: { damage: 5 } };
    expect(turnsOf(4, 'wrap', VOLATILE.BOUND, o)).toEqual([3, 6]);
    expect(turnsOf(5, 'wrap', VOLATILE.BOUND, o)).toEqual([5, 6]);
  });

  test('Uproar: 3–6 in Gen 4, 3 from Gen 5', () => {
    const o = { who: 'user', extra: { damage: 5 } };
    expect(turnsOf(4, 'uproar', VOLATILE.UPROAR, o)).toEqual([3, 6]);
    expect(turnsOf(5, 'uproar', VOLATILE.UPROAR, o)).toEqual([3, 3]);
  });
});

describe('Protect in a row', () => {
  /** The odds asked for with `streak` uses behind it, or null when it fails without a roll. */
  const odds = (generation, streak) => {
    const asked = [];
    const rng = { int: n => { asked.push(n); return 0; }, chance: () => true };
    const s = setup(generation, { rng });
    s.user.tags[PROTECT_STREAK] = { count: streak };
    run(s, 'protect');
    return asked.find(n => n > 1) ?? null;
  };

  test('halves in Gen 5 and is a third from Gen 6', () => {
    expect([1, 2, 3].map(n => odds(5, n))).toEqual([2, 4, 8]);
    expect([1, 2, 3].map(n => odds(6, n))).toEqual([3, 9, 27]);
    expect(odds(6, 9)).toBe(729);
  });
});

describe('Spite', () => {
  test('always takes 4 PP from Gen 4, and can empty the move', () => {
    const s = setup(4, { rng: [0], target: { moveSlots: [{ id: 33, pp: 1, maxPp: 35 }] } });
    run(s, 'spite');
    expect(s.target.moveSlots[0].pp).toBe(0);
    const full = setup(4, { rng: [0] });
    run(full, 'spite');
    expect(full.target.moveSlots[0].pp).toBe(16);
  });
});

describe('stat changes', () => {
  test('Growth raises Attack too from Gen 5, by two in sun', () => {
    const stages = (gen, weather) => {
      const s = setup(gen, { weather });
      run(s, 'growth');
      return [s.user.stages.attack, s.user.stages.spAttack];
    };
    expect(stages(4)).toEqual([0, 1]);
    expect(stages(5)).toEqual([1, 1]);
    expect(stages(5, 'SUN')).toEqual([2, 2]);
  });

  test('Minimize raises evasion by two from Gen 5', () => {
    const evasion = gen => { const s = setup(gen); run(s, 'minimize'); return s.user.stages.evasion; };
    expect([4, 5].map(evasion)).toEqual([1, 2]);
  });

  test('Charge raises Sp. Def from Gen 4', () => {
    const spDef = gen => { const s = setup(gen); run(s, 'charge'); return s.user.stages.spDefense; };
    expect([3, 4].map(spDef)).toEqual([0, 1]);
  });

  test('Stockpile raises both defences, and Swallow takes them back', () => {
    const s = setup(4, { user: { hp: 10 } });
    run(s, 'stockpile');
    run(s, 'stockpile');
    expect([s.user.stages.defense, s.user.stages.spDefense]).toEqual([2, 2]);
    run(s, 'swallow');
    expect([s.user.stages.defense, s.user.stages.spDefense]).toEqual([0, 0]);
    expect(s.user.hasTag(VOLATILE.STOCKPILE)).toBe(false);
  });
});

describe('damage rules', () => {
  test('Spit Up: 100 power a level and crits allowed; the random factor only from Gen 5', () => {
    const power = gen => run(setup(gen, { user: { tags: { [VOLATILE.STOCKPILE]: { count: 2 } } } }), 'spit up', 'power');
    expect(power(4)).toMatchObject({ power: 200, noRandom: true });
    expect(power(5)).toMatchObject({ power: 200, noRandom: false });
    expect(power(4).noCrit).toBeUndefined();
    expect(power(3).noCrit).toBe(true);
  });

  test('Jump Kick: half the damage it would have done, up to half the target\'s HP (Gen 4); half the user\'s HP (Gen 5+)', () => {
    const crash = (gen, estimate) => {
      const s = setup(gen, { user: { hp: 200, maxHp: 200 } });
      run(s, 'jump kick', 'miss', { estimateDamage: () => estimate });
      return lost(s, s.user);
    };
    expect(crash(4, 60)).toEqual([30]);
    expect(crash(4, 500)).toEqual([50]);
    expect(crash(4, 0)).toEqual([50]);
    expect(crash(5, 60)).toEqual([100]);
  });

  test('Struggle costs a quarter of the user\'s max HP from Gen 4', () => {
    const recoil = gen => {
      const s = setup(gen, { user: { hp: 200, maxHp: 200 } });
      run(s, 'struggle', 'afterMove', { totalDamage: 40 });
      return lost(s, s.user);
    };
    expect(recoil(3)).toEqual([10]);
    expect(recoil(4)).toEqual([50]);
  });

  test('Sheer Cold from Gen 7: nothing on Ice types, 20% for users that aren\'t Ice', () => {
    const cold = (gen, user, target) => run(setup(gen, { user: { types: [user] }, target: { types: [target] } }), 'sheer cold', 'accuracy');
    expect(cold(6, 'WATER', 'ICE').accuracy).toBe(30);
    expect(cold(7, 'WATER', 'ICE')).toMatchObject({ fail: true, failMessage: 'doesntAffect' });
    expect(cold(7, 'WATER', 'NORMAL').accuracy).toBe(20);
    expect(cold(7, 'ICE', 'NORMAL').accuracy).toBe(30);
  });
});

describe('Rapid Spin', () => {
  const spin = gen => {
    const s = setup(gen);
    for (const h of ['TOXIC_SPIKES', 'STEALTH_ROCK', 'STICKY_WEB']) s.ctx.sideConditions.player[SIDE_CONDITION[h]] = { layers: 1 };
    run(s, 'rapid spin', 'hit', { damage: 5 });
    return { left: Object.keys(s.ctx.sideConditions.player), speed: s.user.stages.speed };
  };

  test('clears the newer hazards, and raises Speed from Gen 8', () => {
    expect(spin(4)).toEqual({ left: [SIDE_CONDITION.STICKY_WEB], speed: 0 });
    expect(spin(6)).toEqual({ left: [], speed: 0 });
    expect(spin(8)).toEqual({ left: [], speed: 1 });
  });
});

describe('passesSubstitute', () => {
  test('sound moves get through from Gen 6', () => {
    expect([5, 6].map(gen => passesSubstitute(getMoveDef('hyper voice', gen), gen))).toEqual([false, true]);
    expect(passesSubstitute(getMoveDef('tackle', 6), 6)).toBe(false);
  });
});

test('Reckless boosts every recoil move, and the crash moves', () => {
  const boosted = name => abilityPowerMods({
    a: new Set(['RECKLESS']), d: new Set(), type: 'NORMAL', physical: true,
    input: { attacker: {}, defender: {}, power: 100, moveEffect: getMoveDef(name, 5).effect },
  }).length > 0;
  const moves = ['take down', 'double-edge', 'brave bird', 'volt tackle', 'flare blitz', 'head smash', 'jump kick'];
  expect(moves.filter(name => !boosted(name))).toEqual([]);
  expect(boosted('tackle')).toBe(false);
});
