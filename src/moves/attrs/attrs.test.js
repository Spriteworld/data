import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef, getAllMoveDefs } from '../moveDefs.js';
import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import {
  MoveAttr, applyMoveAttrs, StatusEffectAttr, StatStageChangeAttr, FlinchAttr, ConfuseAttr, RecoilAttr,
  DrainAttr, HealAttr, RestAttr, MultiHitAttr, ChargeAttr, RechargeAttr, FixedDamageAttr, OhkoAttr,
  ProtectAttr, PROTECT_STREAK, WeatherChangeAttr, HazeAttr, AddTagAttr, TrapAttr, RampageAttr, ExplodeAttr,
  FirstTurnOnlyAttr, MessageAttr, getEffectAttrs, canonicalEffect, PLAIN_EFFECTS,
} from './index.js';

/** ctx with a user (index 0) and a target (index 1). */
function setup({ generation = 3, rng = [], weather = null, user = {}, target = {} } = {}) {
  const ctx = new FakeBattleContext({ generation, rng, weather });
  return { ctx, user: ctx.addBattler({ index: 0, ...user }), target: ctx.addBattler({ index: 1, ...target }) };
}
const move = (name, gen = 3) => getMoveDef(name, gen);
const params = (s, m, extra = {}) => ({ ctx: s.ctx, user: s.user, target: s.target, move: m, ...extra });

describe('MoveAttr', () => {
  test('defaults: hit trigger, not self, not secondary, no-op', () => {
    const a = new MoveAttr();
    expect(a.runsOn('hit')).toBe(true);
    expect(a.selfTarget).toBe(false);
    expect(a.canApply({})).toBe(true);
    expect(a.apply({})).toBe(false);
  });

  test('accepts one or several triggers', () => {
    expect(new MoveAttr({ trigger: 'afterMove' }).runsOn('afterMove')).toBe(true);
    const a = new MoveAttr({ trigger: ['accuracy', 'damage'] });
    expect(a.runsOn('accuracy') && a.runsOn('damage') && !a.runsOn('hit')).toBe(true);
  });

  test('subject is the user for selfTarget attrs', () => {
    expect(new MoveAttr({ selfTarget: true }).subject({ user: 'u', target: 't' })).toBe('u');
    expect(new MoveAttr().subject({ user: 'u', target: 't' })).toBe('t');
  });
});

describe('applyMoveAttrs', () => {
  test('runs only attrs for the trigger and sets params.trigger', () => {
    const s = setup();
    const p = params(s, move('swords dance'));
    expect(applyMoveAttrs('afterMove', p)).toBe(false);
    expect(applyMoveAttrs('hit', p)).toBe(true);
    expect(p.trigger).toBe('hit');
    expect(s.user.stages.attack).toBe(2);
  });

  test('a failed secondary roll skips every secondary attr in that call', () => {
    const s = setup({ rng: [99] });
    expect(applyMoveAttrs('hit', params(s, move('thunderbolt')))).toBe(false);
    expect(s.target.status).toBeNull();
  });

  test('secondary roll succeeds below the chance (Gen 3: rand(100) < chance)', () => {
    const s = setup({ rng: [9] });
    expect(applyMoveAttrs('hit', params(s, move('thunderbolt')))).toBe(true);
    expect(s.target.status).toBe(STATUS.PARALYZE);
  });

  test('Gen 1 secondary chance is out of 256 with the +1 (30% → < 77)', () => {
    // Water target: Gen 1 Body Slam cannot paralyze Normal types (same type as the move).
    const water = { types: ['WATER'] };
    expect(applyMoveAttrs('hit', params(setup({ generation: 1, rng: [76], target: water }), move('body slam', 1)))).toBe(true);
    expect(applyMoveAttrs('hit', params(setup({ generation: 1, rng: [77], target: water }), move('body slam', 1)))).toBe(false);
    expect(applyMoveAttrs('hit', params(setup({ generation: 1, rng: [0] }), move('body slam', 1)))).toBe(false);
  });

  test('Gen 2 secondary chance is out of 256 without the +1 (30% → < 76)', () => {
    expect(applyMoveAttrs('hit', params(setup({ generation: 2, rng: [75], target: { types: ['WATER'] } }), move('body slam', 2)))).toBe(true);
    expect(applyMoveAttrs('hit', params(setup({ generation: 2, rng: [76] }), move('body slam', 2)))).toBe(false);
  });

  test('uses an explicit attr list and handles moves without attrs', () => {
    const s = setup();
    expect(applyMoveAttrs('hit', params(s, { attrs: null }))).toBe(false);
    expect(applyMoveAttrs('hit', params(s, {}), [new MessageAttr('splash')])).toBe(true);
  });
});

describe('StatusEffectAttr', () => {
  test('primary status move sets the status and asks for a failure announcement', () => {
    const s = setup();
    const spy = jest.spyOn(s.ctx, 'trySetStatus');
    expect(new StatusEffectAttr(STATUS.PARALYZE).apply(params(s, move('thunder wave')))).toBe(true);
    expect(s.target.status).toBe(STATUS.PARALYZE);
    expect(spy.mock.calls[0][2]).toMatchObject({ announceFailure: true, fromSecondary: false, source: s.user });
  });

  test('a blocked primary status still counts as handled; a blocked secondary does not', () => {
    const s = setup({ target: { status: STATUS.BURN } });
    expect(new StatusEffectAttr(STATUS.PARALYZE).apply(params(s, move('thunder wave')))).toBe(true);
    expect(new StatusEffectAttr(STATUS.PARALYZE, { secondary: true }).apply(params(s, move('thunderbolt')))).toBe(false);
  });

  test('sleep rolls the generation duration (Gen 3: 2–5)', () => {
    const s = setup({ rng: [3] });
    new StatusEffectAttr(STATUS.SLEEP).apply(params(s, move('spore')));
    expect(s.target.statusTurns).toBe(5);
  });

  test('Tri Attack picks one of three statuses', () => {
    const s = setup({ rng: [1] });
    new StatusEffectAttr([STATUS.BURN, STATUS.FROZEN, STATUS.PARALYZE], { secondary: true }).apply(params(s, move('tri attack')));
    expect(s.target.status).toBe(STATUS.FROZEN);
  });

  test('skips fainted subjects', () => {
    const s = setup({ target: { hp: 0 } });
    expect(new StatusEffectAttr(STATUS.BURN).canApply(params(s, move('will-o-wisp')))).toBe(false);
  });
});

describe('StatStageChangeAttr', () => {
  test('raises the user and lowers the target', () => {
    const s = setup();
    new StatStageChangeAttr({ attack: 2 }, { selfTarget: true }).apply(params(s, move('swords dance')));
    new StatStageChangeAttr({ defense: -1 }).apply(params(s, move('leer')));
    expect(s.user.stages.attack).toBe(2);
    expect(s.target.stages.defense).toBe(-1);
  });

  test('primary move at the limit is still handled; secondary at the limit is not', () => {
    const s = setup({ target: { stages: { spDefense: -6 } } });
    expect(new StatStageChangeAttr({ spDefense: -1 }).apply(params(s, move('fake tears')))).toBe(true);
    expect(new StatStageChangeAttr({ spDefense: -1 }, { secondary: true }).apply(params(s, move('psychic')))).toBe(false);
  });

  test('skips a fainted subject', () => {
    const s = setup({ target: { hp: 0 } });
    expect(new StatStageChangeAttr({ attack: -1 }).canApply(params(s, move('growl')))).toBe(false);
  });
});

describe('FlinchAttr / ConfuseAttr', () => {
  test('flinch adds FLINCHED to the target only', () => {
    const s = setup();
    const a = new FlinchAttr();
    expect(a.apply(params(s, move('bite')))).toBe(true);
    expect(s.target.hasTag(VOLATILE.FLINCHED)).toBe(true);
    expect(a.canApply({ ...params(s, move('bite')), target: s.user })).toBe(false);
    expect(a.canApply(params(setup({ target: { hp: 0 } }), move('bite')))).toBe(false);
  });

  test('confusion rolls 2–5 turns', () => {
    const s = setup({ rng: [2] });
    expect(new ConfuseAttr().apply(params(s, move('confuse ray')))).toBe(true);
    expect(s.target.getTag(VOLATILE.CONFUSED)).toEqual({ turns: 4 });
  });

  test('already confused: primary handled (announced), secondary not', () => {
    const s = setup({ target: { tags: { [VOLATILE.CONFUSED]: { turns: 2 } } } });
    expect(new ConfuseAttr().apply(params(s, move('confuse ray')))).toBe(true);
    expect(new ConfuseAttr({ secondary: true }).apply(params(s, move('psybeam')))).toBe(false);
    expect(new ConfuseAttr().canApply(params(setup({ target: { hp: 0 } }), move('confuse ray')))).toBe(false);
  });
});

describe('RecoilAttr', () => {
  test('quarter of total damage, minimum 1, after the move', () => {
    const s = setup();
    const a = new RecoilAttr(1 / 4);
    expect(a.runsOn('afterMove')).toBe(true);
    a.apply(params(s, move('take down'), { totalDamage: 41 }));
    expect(s.user.hp).toBe(90);
    a.apply(params(s, move('take down'), { totalDamage: 2 }));
    expect(s.user.hp).toBe(89);
  });

  test('no recoil without damage, for a fainted user, or with Rock Head (except Struggle)', () => {
    const a = new RecoilAttr();
    expect(a.canApply(params(setup(), move('take down'), { totalDamage: 0 }))).toBe(false);
    expect(a.canApply(params(setup({ user: { hp: 0 } }), move('take down'), { totalDamage: 10 }))).toBe(false);
    const rockHead = setup({ user: { ability: 'ROCK_HEAD' } });
    expect(a.canApply(params(rockHead, move('take down'), { totalDamage: 10 }))).toBe(false);
    expect(a.canApply(params(rockHead, move('struggle'), { totalDamage: 10 }))).toBe(true);
  });

  test('Struggle recoil is 1/2 in Gen 1 and 1/4 later; Double-Edge 1/3 in Gen 3', () => {
    expect(getEffectAttrs(move('struggle', 1), 1)[0].fraction).toBe(1 / 2);
    expect(getEffectAttrs(move('struggle', 2), 2)[0].fraction).toBe(1 / 4);
    expect(move('double-edge').attrs[0].fraction).toBe(1 / 3);
    expect(move('double-edge', 1).attrs[0].fraction).toBe(1 / 4);
  });
});

describe('DrainAttr / HealAttr / RestAttr', () => {
  test('drain heals half the damage dealt, minimum 1', () => {
    const s = setup({ user: { hp: 10 } });
    const a = new DrainAttr();
    a.apply(params(s, move('mega drain'), { damage: 9 }));
    expect(s.user.hp).toBe(14);
    a.apply(params(s, move('mega drain'), { damage: 1 }));
    expect(s.user.hp).toBe(15);
    expect(a.canApply(params(s, move('mega drain'), { damage: 0 }))).toBe(false);
  });

  test('heal half max HP; full HP shows hpFull', () => {
    const s = setup({ user: { hp: 10 } });
    new HealAttr(1 / 2).apply(params(s, move('recover')));
    expect(s.user.hp).toBe(60);
    const full = setup();
    expect(new HealAttr(1 / 2).apply(params(full, move('recover')))).toBe(true);
    expect(full.ctx.messages[0].key).toBe('hpFull');
  });

  test.each([
    [3, null, 50], [3, 'SUN', 66], [3, 'RAIN', 25], [3, 'SANDSTORM', 25],
    [2, null, 50], [2, 'SUN', 100], [2, 'RAIN', 25],
  ])('Gen %i weather heal in %p restores %i of 100', (generation, weather, gained) => {
    const s = setup({ generation, weather });
    expect(new HealAttr('weather').amount(s.ctx, 100)).toBe(gained);
  });

  test('Rest cures status, sleeps 2 turns (counter 3) and fully heals', () => {
    const s = setup({ user: { hp: 20, status: STATUS.BURN } });
    expect(new RestAttr().apply(params(s, move('rest')))).toBe(true);
    expect(s.user.status).toBe(STATUS.SLEEP);
    expect(s.user.statusTurns).toBe(3);
    expect(s.user.hp).toBe(100);
    expect(s.ctx.messages.at(-1).key).toBe('restHealthy');
  });

  test('Rest: Gen 1 counter 2, restSlept without a status, fails at full HP or with Insomnia', () => {
    const g1 = setup({ generation: 1, user: { hp: 5 } });
    new RestAttr().apply(params(g1, move('rest', 1)));
    expect(g1.user.statusTurns).toBe(2);
    expect(g1.ctx.messages.at(-1).key).toBe('restSlept');
    const full = setup();
    expect(new RestAttr().apply(params(full, move('rest')))).toBe(true);
    expect(full.ctx.messages[0].key).toBe('hpFull');
    expect(new RestAttr().apply(params(setup({ user: { hp: 5, ability: 'INSOMNIA' } }), move('rest')))).toBe(false);
  });
});

describe('MultiHitAttr', () => {
  test.each([[[0], 2], [[1], 3], [[2, 2], 4], [[3, 3], 5], [[2, 0], 2]])('Gen 3 rolls %p → %i hits', (rng, hits) => {
    const s = setup({ rng });
    const p = params(s, move('fury attack'));
    new MultiHitAttr('2-5').apply(p);
    expect(p.hitCount).toBe(hits);
  });

  test.each([[0, 2], [7, 3], [14, 4], [17, 5]])('Gen 5+ roll %i → %i hits', (roll, hits) => {
    const s = setup({ generation: 5, rng: [roll] });
    const p = params(s, move('fury attack'));
    new MultiHitAttr('2-5').apply(p);
    expect(p.hitCount).toBe(hits);
  });

  test('Skill Link: a 2–5 hit move always hits 5 times, with no roll', () => {
    const s = setup({ rng: [0, 0], user: { ability: 'SKILL_LINK' } });
    const p = params(s, move('fury attack'));
    new MultiHitAttr('2-5').apply(p);
    expect(p.hitCount).toBe(5);
    expect(s.ctx.rng.calls).toHaveLength(0);
  });

  test('fixed count', () => {
    const p = params(setup(), move('double kick'));
    new MultiHitAttr(2).apply(p);
    expect(p.hitCount).toBe(2);
  });
});

describe('ChargeAttr', () => {
  test('turn 1 charges (with semi-invulnerability for Fly); turn 2 clears and attacks', () => {
    const s = setup();
    const fly = move('fly');
    const p = params(s, fly);
    expect(applyMoveAttrs('charge', p)).toBe(true);
    expect(p.charging).toBe(true);
    expect(s.user.getTag(VOLATILE.CHARGING)).toEqual({ moveId: fly.id });
    expect(s.user.getTag(VOLATILE.SEMI_INVULNERABLE)).toEqual({ kind: 'AIR', moveId: fly.id });
    expect(s.ctx.messages[0]).toMatchObject({ key: 'custom', params: { text: '{pokemon} flew up high!' } });
    const p2 = params(s, fly);
    expect(applyMoveAttrs('charge', p2)).toBe(false);
    expect(p2.charging).toBeUndefined();
    expect(s.user.hasTag(VOLATILE.CHARGING) || s.user.hasTag(VOLATILE.SEMI_INVULNERABLE)).toBe(false);
  });

  test('Solar Beam skips the charge turn in sun from Gen 2', () => {
    const s = setup({ weather: 'SUN' });
    const p = params(s, move('solar beam'));
    expect(applyMoveAttrs('charge', p)).toBe(false);
    expect(p.charging).toBeUndefined();
    const g1 = setup({ generation: 1, weather: 'SUN' });
    const p1 = params(g1, move('solar beam', 1));
    applyMoveAttrs('charge', p1);
    expect(p1.charging).toBe(true);
  });

  test('Skull Bash raises Defense on the charge turn from Gen 2', () => {
    const s = setup();
    applyMoveAttrs('charge', params(s, move('skull bash')));
    expect(s.user.stages.defense).toBe(1);
    const g1 = setup({ generation: 1 });
    applyMoveAttrs('charge', params(g1, move('skull bash', 1)));
    expect(g1.user.stages.defense).toBe(0);
  });

  test('falls back to a generic charge text', () => {
    const s = setup();
    new ChargeAttr().apply(params(s, { id: 1, multiTurn: null }));
    expect(s.ctx.messages[0].params.text).toBe('{pokemon} is charging up!');
  });
});

describe('RechargeAttr', () => {
  test('recharges after a hit', () => {
    const s = setup();
    const p = params(s, move('hyper beam'), { anyHit: true });
    expect(applyMoveAttrs('afterMove', p)).toBe(true);
    expect(s.user.hasTag(VOLATILE.RECHARGING)).toBe(true);
  });

  test('no recharge after a miss; Gen 1 none after a KO', () => {
    const a = new RechargeAttr();
    expect(a.canApply(params(setup(), move('hyper beam'), { anyHit: false }))).toBe(false);
    expect(a.canApply(params(setup({ generation: 1 }), move('hyper beam', 1), { anyHit: true, targetFainted: true }))).toBe(false);
    expect(a.canApply(params(setup(), move('hyper beam'), { anyHit: true, targetFainted: true }))).toBe(true);
    expect(a.canApply(params(setup({ user: { hp: 0 } }), move('hyper beam'), { anyHit: true }))).toBe(false);
  });
});

describe('FixedDamageAttr', () => {
  const dmg = (attr, s, m) => { const p = params(s, m); attr.apply(p); return p.fixedDamage; };

  test('amount, level, half HP', () => {
    expect(dmg(new FixedDamageAttr(20), setup(), move('sonic boom'))).toBe(20);
    expect(dmg(new FixedDamageAttr('level'), setup({ user: { level: 37 } }), move('seismic toss'))).toBe(37);
    expect(dmg(new FixedDamageAttr('halfHp'), setup({ target: { hp: 51 } }), move('super fang'))).toBe(25);
    expect(dmg(new FixedDamageAttr('halfHp'), setup({ target: { hp: 1 } }), move('super fang'))).toBe(1);
  });

  test('Psywave Gen 3: level × (10r + 50) / 100', () => {
    expect(dmg(new FixedDamageAttr('psywave'), setup({ rng: [10], user: { level: 50 } }), move('psywave'))).toBe(75);
    expect(dmg(new FixedDamageAttr('psywave'), setup({ rng: [0], user: { level: 50 } }), move('psywave'))).toBe(25);
  });

  test('Psywave Gen 1/2: 1 … 1.5 × level − 1, re-rolling 0', () => {
    expect(dmg(new FixedDamageAttr('psywave'), setup({ generation: 1, rng: [0, 0, 30], user: { level: 50 } }), move('psywave', 1))).toBe(30);
  });

  test('Gen 1/2 effect ids map to the right amounts', () => {
    expect(getEffectAttrs(move('sonic boom', 1), 1)[0].mode).toBe(20);
    expect(getEffectAttrs(move('dragon rage', 1), 1)[0].mode).toBe(40);
    expect(getEffectAttrs(move('psywave', 1), 1)[0].mode).toBe('psywave');
    expect(getEffectAttrs(move('sonic boom', 2), 2)[0].mode).toBe(20);
  });
});

describe('OhkoAttr', () => {
  const acc = (s) => { const p = params(s, move('guillotine'), { trigger: 'accuracy', accuracy: 30 }); new OhkoAttr().apply(p); return p; };

  test('Gen 3 accuracy is 30 + level difference and ignores stages', () => {
    const p = acc(setup({ user: { level: 60 }, target: { level: 50 } }));
    expect(p.accuracy).toBe(40);
    expect(p.ignoreAccuracyStages).toBe(true);
    expect(p.fail).toBeUndefined();
  });

  test('fails against a higher level, Sturdy (Gen 3), or a faster target in Gen 1', () => {
    expect(acc(setup({ user: { level: 40 }, target: { level: 50 } })).fail).toBe(true);
    const sturdy = acc(setup({ target: { ability: 'STURDY' } }));
    expect(sturdy.fail).toBe(true);
    expect(sturdy.failMessage).toBe('sturdy');
    expect(acc(setup({ generation: 1, user: { stats: { speed: 50 } }, target: { stats: { speed: 60 } } })).fail).toBe(true);
    expect(acc(setup({ generation: 1, user: { stats: { speed: 70 } }, target: { stats: { speed: 60 } } })).fail).toBeUndefined();
  });

  test('damage is the target\'s current HP', () => {
    const s = setup({ target: { hp: 77 } });
    const p = params(s, move('guillotine'), { trigger: 'damage' });
    new OhkoAttr().apply(p);
    expect(p.fixedDamage).toBe(77);
    expect(p.ohko).toBe(true);
  });
});

describe('ProtectAttr', () => {
  test('first use succeeds and starts a streak', () => {
    const s = setup();
    expect(new ProtectAttr().apply(params(s, move('protect')))).toBe(true);
    expect(s.user.hasTag(VOLATILE.PROTECTED)).toBe(true);
    expect(s.user.getTag(PROTECT_STREAK)).toEqual({ count: 1 });
  });

  test('fails when moving last and resets the streak', () => {
    const s = setup({ user: { tags: { [PROTECT_STREAK]: { count: 1 } } } });
    expect(new ProtectAttr().apply(params(s, move('protect'), { lastToMove: true }))).toBe(false);
    expect(s.user.hasTag(PROTECT_STREAK)).toBe(false);
  });

  test('fails without a roll when the user is already protected this turn (a multi-action boss)', () => {
    const s = setup({ user: { tags: { [VOLATILE.PROTECTED]: {}, [PROTECT_STREAK]: { count: 1 } } } });
    expect(new ProtectAttr().apply(params(s, move('protect')))).toBe(false);
    expect(s.user.hasTag(PROTECT_STREAK)).toBe(false);
  });

  test('Gen 3 consecutive use: success when roll <= 65535 / 2^n', () => {
    const ok = setup({ rng: [32767], user: { tags: { [PROTECT_STREAK]: { count: 1 } } } });
    expect(new ProtectAttr().apply(params(ok, move('protect')))).toBe(true);
    expect(ok.user.getTag(PROTECT_STREAK)).toEqual({ count: 2 });
    const bad = setup({ rng: [32768], user: { tags: { [PROTECT_STREAK]: { count: 1 } } } });
    expect(new ProtectAttr().apply(params(bad, move('protect')))).toBe(false);
  });

  test('Gen 2 consecutive use is out of 255; Endure uses ENDURING', () => {
    const s = setup({ generation: 2, rng: [126], user: { tags: { [PROTECT_STREAK]: { count: 1 } } } });
    expect(new ProtectAttr().apply(params(s, move('protect', 2)))).toBe(true);
    const e = setup();
    new ProtectAttr(VOLATILE.ENDURING).apply(params(e, move('endure')));
    expect(e.user.hasTag(VOLATILE.ENDURING)).toBe(true);
  });
});

describe('WeatherChangeAttr / HazeAttr / MessageAttr', () => {
  test('sets 5 turns of weather and fails if it is already up', () => {
    const s = setup();
    expect(new WeatherChangeAttr('RAIN').apply(params(s, move('rain dance')))).toBe(true);
    expect(s.ctx.weather).toBe('RAIN');
    expect(s.ctx.weatherTurns).toBe(5);
    expect(new WeatherChangeAttr('RAIN').apply(params(s, move('rain dance')))).toBe(false);
  });

  test('Haze resets every active battler', () => {
    const s = setup({ user: { stages: { attack: 2 } }, target: { stages: { evasion: -3 } } });
    expect(new HazeAttr().apply(params(s, move('haze')))).toBe(true);
    expect(s.user.stages.attack).toBe(0);
    expect(s.target.stages.evasion).toBe(0);
    expect(s.ctx.messages.at(-1).key).toBe('haze');
  });

  test('MessageAttr emits its key', () => {
    const s = setup();
    new MessageAttr('splash').apply(params(s, move('splash')));
    expect(s.ctx.messages[0]).toEqual({ key: 'splash', params: { pokemon: s.user } });
  });
});

describe('AddTagAttr', () => {
  test('Leech Seed records the source and fails on Grass types or when already seeded', () => {
    const [seed] = move('leech seed').attrs;
    const s = setup();
    expect(seed.apply(params(s, move('leech seed')))).toBe(true);
    expect(s.target.getTag(VOLATILE.SEEDED)).toEqual({ sourceIndex: 0 });
    expect(seed.apply(params(s, move('leech seed')))).toBe(false);
    expect(seed.apply(params(setup({ target: { types: ['GRASS', 'POISON'] } }), move('leech seed')))).toBe(false);
  });

  test('quiet tags never fail', () => {
    const a = new AddTagAttr(VOLATILE.MINIMIZED, { selfTarget: true, quiet: true });
    const s = setup();
    expect(a.apply(params(s, move('minimize')))).toBe(true);
    expect(a.apply(params(s, move('minimize')))).toBe(true);
    expect(s.user.hasTag(VOLATILE.MINIMIZED)).toBe(true);
  });

  test('object state is copied; fainted subjects are skipped', () => {
    const a = new AddTagAttr(VOLATILE.FOCUS_ENERGY, { selfTarget: true, state: { n: 1 } });
    const s = setup();
    a.apply(params(s, move('focus energy')));
    expect(s.user.getTag(VOLATILE.FOCUS_ENERGY)).toEqual({ n: 1 });
    expect(a.canApply(params(setup({ user: { hp: 0 } }), move('focus energy')))).toBe(false);
  });
});

describe('TrapAttr', () => {
  test('stores 3–6 turns after a damaging hit (2–5 ticks)', () => {
    const s = setup({ rng: [3] });
    const wrap = move('wrap');
    const a = new TrapAttr();
    expect(a.canApply(params(s, wrap, { damage: 5 }))).toBe(true);
    a.apply(params(s, wrap, { damage: 5 }));
    expect(s.target.getTag(VOLATILE.BOUND)).toEqual({ turns: 6, moveId: wrap.id, sourceIndex: 0 });
    expect(a.canApply(params(s, wrap, { damage: 5 }))).toBe(false);
    expect(a.canApply(params(setup(), wrap, { damage: 0 }))).toBe(false);
  });

  test('a hit into a Substitute doesn\'t bind', () => {
    expect(new TrapAttr().canApply(params(setup(), move('wrap'), { damage: 5, behindSubstitute: true }))).toBe(false);
  });
});

describe('TrapAttr (Gen 1)', () => {
  test('locks the user in for 1–4 repeats of the first hit\'s damage', () => {
    const s = setup({ generation: 1, rng: [3, 2] });
    const wrap = move('wrap', 1);
    new TrapAttr().apply(params(s, wrap, { trigger: 'hit', damage: 7 }));
    expect(s.user.getTag(VOLATILE.BINDING)).toEqual({ left: 3, damage: 7, moveId: wrap.id, targetIndex: 1 });
    expect(s.target.hasTag(VOLATILE.BOUND)).toBe(false);
  });

  test('a hit into a Substitute still locks, keeping the full damage (pokered AttackSubstitute)', () => {
    const s = setup({ generation: 1, rng: [0] });
    const a = new TrapAttr();
    expect(a.blockedBySubstitute).toBe(false);
    a.apply(params(s, move('wrap', 1), { trigger: 'hit', damage: 3, substituteDamage: 20, behindSubstitute: true }));
    expect(s.user.getTag(VOLATILE.BINDING).damage).toBe(20);
  });

  test('clears the target\'s recharge even on a miss, without locking', () => {
    const s = setup({ generation: 1, target: { tags: { [VOLATILE.RECHARGING]: {} } } });
    const a = new TrapAttr();
    const p = params(s, move('wrap', 1), { trigger: 'miss' });
    expect(a.canApply(p)).toBe(true);
    expect(a.apply(p)).toBe(false);
    expect(s.target.hasTag(VOLATILE.RECHARGING)).toBe(false);
    expect(s.user.hasTag(VOLATILE.BINDING)).toBe(false);
  });
});

describe('RampageAttr', () => {
  test('locks for 2–3 turns, then confuses from fatigue', () => {
    const s = setup({ rng: [1, 0] });
    const thrash = move('thrash');
    const a = new RampageAttr();
    a.apply(params(s, thrash));
    expect(s.user.getTag(VOLATILE.RAMPAGE)).toEqual({ turns: 2, moveId: thrash.id });
    a.apply(params(s, thrash));
    expect(s.user.getTag(VOLATILE.RAMPAGE).turns).toBe(1);
    a.apply(params(s, thrash));
    expect(s.user.hasTag(VOLATILE.RAMPAGE)).toBe(false);
    expect(s.user.getTag(VOLATILE.CONFUSED)).toEqual({ turns: 2 });
    expect(s.ctx.messages.at(-1).key).toBe('fatigueConfusion');
  });

  test('Gen 1 lasts 3–4 turns; skipped for a fainted user; no message if already confused', () => {
    const g1 = setup({ generation: 1, rng: [0] });
    new RampageAttr().apply(params(g1, move('thrash', 1)));
    expect(g1.user.getTag(VOLATILE.RAMPAGE).turns).toBe(2);
    expect(new RampageAttr().canApply(params(setup({ user: { hp: 0 } }), move('thrash')))).toBe(false);
    const c = setup({ user: { tags: { [VOLATILE.RAMPAGE]: { turns: 1 }, [VOLATILE.CONFUSED]: { turns: 2 } } } });
    new RampageAttr().apply(params(c, move('thrash')));
    expect(c.ctx.messages).toEqual([]);
  });
});

describe('ExplodeAttr / FirstTurnOnlyAttr', () => {
  test('the user faints', () => {
    const s = setup();
    const a = new ExplodeAttr();
    a.apply(params(s, move('explosion')));
    expect(s.user.fainted).toBe(true);
    expect(s.ctx.log).toContainEqual(['damage', 0, 100, 'explosion']);
    expect(a.canApply(params(s, move('explosion')))).toBe(false);
  });

  test('Fake Out fails after the first turn it can be chosen on', () => {
    const a = new FirstTurnOnlyAttr();
    const first = params(setup({ user: { turnsOnField: 1, firstTurnOut: true } }), move('fake out'));
    a.apply(first);
    expect(first.fail).toBeUndefined();
    const later = params(setup({ user: { turnsOnField: 1, firstTurnOut: false } }), move('fake out'));
    a.apply(later);
    expect(later.fail).toBe(true);
  });
});

describe('getEffectAttrs', () => {
  test('canonicalEffect fixes Gen 1/2 effect names by move id', () => {
    expect(canonicalEffect(move('rest', 2))).toBe('REST');
    expect(canonicalEffect(move('dig', 1))).toBe('SEMI_INVULNERABLE');
    expect(canonicalEffect({ id: 1, effect: null })).toBeNull();
  });

  test('stat effects come from the effect name', () => {
    const [growl] = move('growl').attrs;
    expect(growl.changes).toEqual({ attack: -1 });
    expect(growl.selfTarget).toBe(false);
    const [mc] = move('metal claw').attrs;
    expect(mc).toMatchObject({ changes: { attack: 1 }, selfTarget: true, secondary: true });
    expect(move('amnesia').attrs[0].changes).toEqual({ spDefense: 2 });
  });

  test('plain effects have an empty list; unknown effects null; results are cached and frozen', () => {
    expect(move('tackle').attrs).toEqual([]);
    expect(getEffectAttrs({ id: 9999, effect: 'NOT_A_THING' })).toBeNull();
    const a = getEffectAttrs(move('thunderbolt'));
    expect(getEffectAttrs(move('thunderbolt'))).toBe(a);
    expect(Object.isFrozen(a)).toBe(true);
  });

  test('Sky Attack flinches only from Gen 3', () => {
    expect(move('sky attack').attrs.map(a => a.constructor.key)).toEqual(['ChargeAttr', 'FlinchAttr']);
    expect(move('sky attack', 2).attrs.map(a => a.constructor.key)).toEqual(['ChargeAttr']);
  });

  test.each([4, 5, 6, 7, 8, 9])('Gen %i: every move but the Z-Moves and Max Moves has attrs', (gen) => {
    const signature = id => (id >= 622 && id <= 658) || (id >= 695 && id <= 703) || id === 719 || (id >= 723 && id <= 728)
      || id === 743 || (id >= 757 && id <= 774) || id === 1000;
    expect(getAllMoveDefs(gen).filter(def => !signature(def.id) && !Array.isArray(def.attrs)).map(def => `${def.id}:${def.name}`)).toEqual([]);
  });

  test.each([1, 2, 3])('Gen %i: every move has attrs (plain damage = an empty list)', (gen) => {
    const unmapped = getAllMoveDefs(gen).filter(def => !Array.isArray(def.attrs)).map(def => `${def.name}:${canonicalEffect(def)}`);
    expect(unmapped).toEqual([]);
    for (const def of getAllMoveDefs(gen)) {
      if (PLAIN_EFFECTS.has(canonicalEffect(def))) expect([def.name, def.attrs.length]).toEqual([def.name, 0]);
    }
  });
});
