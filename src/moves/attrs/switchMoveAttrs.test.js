import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { VOLATILE } from '../../volatile.js';
import { STATUS } from '../../status.js';
import { getMoveDef } from '../moveDefs.js';
import { applyMoveAttrs } from './index.js';
import { forceOutLevelCheck, escapeBlocker } from './switchMoveAttrs.js';

function setup({ generation = 3, user = {}, target = {}, battleType = 'wild', canFlee, rng, crit, damageRoll } = {}) {
  const ctx = new FakeBattleContext({ generation, battleType, canFlee, rng, crit, damageRoll });
  const u = ctx.addBattler({ index: 0, ...user });
  const t = ctx.addBattler({ index: 1, ...target });
  return { ctx, user: u, target: t };
}
/** Run `name`'s attrs for `trigger`; returns whether they worked. */
const run = (s, name, trigger = 'hit', extra = {}) => {
  const move = getMoveDef(name, s.ctx.generation);
  s.p ??= { ctx: s.ctx, user: s.user, target: s.target, move, state: {} };
  Object.assign(s.p, extra);
  return applyMoveAttrs(trigger, s.p, move.attrs);
};
const keys = s => s.ctx.messages.map(m => m.key);

// ─── Mapping ────────────────────────────────────────────────────────────────

describe('switch move attrs: mapping', () => {
  test.each([
    ['Roar', 1, 'ForceSwitchAttr'], ['Whirlwind', 2, 'ForceSwitchAttr'], ['Roar', 3, 'ForceSwitchAttr'],
    ['Teleport', 1, 'TeleportAttr'], ['Teleport', 3, 'TeleportAttr'],
    ['Baton Pass', 2, 'BatonPassAttr'], ['Pursuit', 2, 'PursuitAttr'], ['Beat Up', 3, 'BeatUpAttr'],
  ])('%s (Gen %i) maps to %s', (name, gen, key) => {
    expect(getMoveDef(name, gen).attrs.map(a => a.constructor.key)).toEqual([key]);
  });

  test('Roar goes through a Substitute', () => {
    expect(getMoveDef('Roar', 3).attrs[0].blockedBySubstitute).toBe(false);
  });
});

// ─── Level check ────────────────────────────────────────────────────────────

describe('forceOutLevelCheck', () => {
  test('a user of at least the target\'s level always succeeds, with no roll', () => {
    const s = setup({ rng: [0] });
    expect(forceOutLevelCheck(s.ctx, 40, 40, 3)).toBe(true);
    expect(s.ctx.rng.calls).toEqual([]);
  });

  test('Gen 1/2: a roll in [0, uL + tL] must reach tL / 4', () => {
    const s = setup({ rng: [9, 10] });
    expect(forceOutLevelCheck(s.ctx, 10, 40, 2)).toBe(false);
    expect(forceOutLevelCheck(s.ctx, 10, 40, 2)).toBe(true);
    expect(s.ctx.rng.calls[0]).toEqual(['int', 51, 9]);
  });

  test('Gen 3: ((r × (uL + tL)) >> 8) + 1 must exceed tL / 4', () => {
    const s = setup({ rng: [51, 52] });
    expect(forceOutLevelCheck(s.ctx, 10, 40, 3)).toBe(false);
    expect(forceOutLevelCheck(s.ctx, 10, 40, 3)).toBe(true);
  });
});

// ─── Roar / Whirlwind ───────────────────────────────────────────────────────

describe('ForceSwitchAttr', () => {
  test('Gen 1: never misses', () => {
    const s = setup({ generation: 1 });
    run(s, 'Whirlwind', 'accuracy', { accuracy: 85 });
    expect(s.p.accuracy).toBe(null);
  });

  test('Gen 1 wild: the foe runs away scared and the battle ends', () => {
    const s = setup({ generation: 1 });
    expect(run(s, 'Roar')).toBe(true);
    expect(keys(s)).toEqual(['ranAwayScared']);
    expect(s.ctx.endedBy).toBe('enemy');
  });

  test('a wild battle that can\'t be fled (ctx.canFlee false) takes the trainer path', () => {
    const g1 = setup({ generation: 1, canFlee: false });
    expect(run(g1, 'Roar')).toBe(false);
    expect(keys(g1)).toEqual(['isUnaffected']);
    const g3 = setup({ canFlee: false });
    expect(run(g3, 'Roar')).toBe(false); // no benched Pokémon to drag out
    expect(g3.ctx.endedBy).toBeNull();
  });

  test('Gen 1 wild: a failed level check "didn\'t affect" the foe', () => {
    const s = setup({ generation: 1, user: { level: 10 }, target: { level: 40 }, rng: [0] });
    expect(run(s, 'Whirlwind')).toBe(false);
    expect(keys(s)).toEqual(['didntAffect']);
    expect(s.p.silentFail).toBe(true);
    expect(s.ctx.endedBy).toBe(null);
  });

  test('Gen 1 trainer: the foe is unaffected', () => {
    const s = setup({ generation: 1, battleType: 'trainer', target: { replacements: 2 } });
    expect(run(s, 'Roar')).toBe(false);
    expect(keys(s)).toEqual(['isUnaffected']);
  });

  test('Gen 2 wild: "fled in fear" / "was blown away"', () => {
    const roar = setup({ generation: 2 });
    run(roar, 'Roar');
    const wind = setup({ generation: 2 });
    run(wind, 'Whirlwind');
    expect(keys(roar)).toEqual(['fledInFear']);
    expect(keys(wind)).toEqual(['blownAway']);
  });

  test('Gen 2 trainer: drags out a replacement only when the user moves last', () => {
    const s = setup({ generation: 2, battleType: 'trainer', target: { replacements: 1 } });
    expect(run(s, 'Roar', 'hit', { lastToMove: false })).toBe(false);
    expect(run(s, 'Roar', 'hit', { lastToMove: true })).toBe(true);
    expect(keys(s)).toEqual(['draggedOut']);
    expect(s.ctx.log).toContainEqual(['forceSwitch', 1]);
  });

  test('Gen 3 trainer: fails without a replacement', () => {
    const s = setup({ battleType: 'trainer' });
    expect(run(s, 'Roar')).toBe(false);
    expect(keys(s)).toEqual([]);
  });

  test('Gen 3 trainer: the level check applies', () => {
    const s = setup({ battleType: 'trainer', user: { level: 10 }, target: { level: 40, replacements: 1 }, rng: [0] });
    expect(run(s, 'Roar')).toBe(false);
  });

  test('Gen 3 wild: the battle ends with no message', () => {
    const s = setup();
    expect(run(s, 'Roar')).toBe(true);
    expect(keys(s)).toEqual([]);
    expect(s.ctx.endedBy).toBe('enemy');
  });

  test('Gen 3: Suction Cups and Ingrain anchor the target', () => {
    const cups = setup({ target: { ability: 'SUCTION_CUPS' } });
    expect(run(cups, 'Roar', 'accuracy')).toBe(false);
    expect(cups.p).toEqual(expect.objectContaining({ fail: true, silentFail: true }));
    expect(keys(cups)).toEqual(['anchorsWithAbility']);
    const root = setup({ target: { tags: { [VOLATILE.INGRAIN]: {} } } });
    run(root, 'Whirlwind', 'accuracy');
    expect(keys(root)).toEqual(['anchoredItself']);
  });
});

// ─── Teleport ───────────────────────────────────────────────────────────────

describe('TeleportAttr', () => {
  test('fails in a trainer battle', () => {
    for (const generation of [1, 2, 3]) {
      const s = setup({ generation, battleType: 'trainer' });
      expect(run(s, 'Teleport')).toBe(false);
    }
  });

  test('fails in a wild battle that can\'t be fled (a boss battle: ctx.canFlee false)', () => {
    for (const generation of [1, 2, 3]) {
      const s = setup({ generation, canFlee: false });
      expect(run(s, 'Teleport')).toBe(false);
      expect(s.ctx.endedBy).toBeNull();
    }
  });

  test('Gen 1: the level check, then "ran from battle"', () => {
    const fail = setup({ generation: 1, user: { level: 10 }, target: { level: 40 }, rng: [0] });
    expect(run(fail, 'Teleport')).toBe(false);
    const ok = setup({ generation: 1 });
    expect(run(ok, 'Teleport')).toBe(true);
    expect(keys(ok)).toEqual(['ranFromBattle']);
    expect(ok.ctx.endedBy).toBe('player');
  });

  test('Gen 2: Mean Look stops it; a wild Pokémon skips the level check', () => {
    const trapped = setup({ generation: 2, user: { tags: { [VOLATILE.TRAPPED]: {} } } });
    expect(run(trapped, 'Teleport')).toBe(false);
    const s = setup({ generation: 2, rng: [0] });
    s.user.side = 'enemy';
    s.user.level = 5;
    s.target.side = 'player';
    s.target.level = 90;
    expect(run(s, 'Teleport')).toBe(true);
    expect(keys(s)).toEqual(['fledFromBattle']);
    expect(s.ctx.rng.calls).toEqual([]);
  });

  test('Gen 3: no level check; trapped, bound or rooted fails', () => {
    const s = setup({ user: { level: 5 }, target: { level: 90 } });
    expect(run(s, 'Teleport')).toBe(true);
    const bound = setup({ user: { tags: { [VOLATILE.BOUND]: {} } } });
    expect(run(bound, 'Teleport')).toBe(false);
  });

  test('Gen 3: a foe\'s Shadow Tag made it ineffective; Smoke Ball still flees', () => {
    const s = setup({ target: { ability: 'SHADOW_TAG' } });
    expect(run(s, 'Teleport')).toBe(false);
    expect(keys(s)).toEqual(['abilityMadeItIneffective']);
    const smoke = setup({ user: { holdEffect: 'SMOKE_BALL' }, target: { ability: 'SHADOW_TAG' } });
    expect(run(smoke, 'Teleport')).toBe(true);
  });

  test('Gen 8: the player\'s Pokémon switches out, even held, and fails with no one to send in', () => {
    const s = setup({ generation: 8, user: { tags: { [VOLATILE.TRAPPED]: {} } } });
    s.ctx.hasReplacement = () => true;
    expect(run(s, 'Teleport')).toBe(true);
    expect(s.ctx.log).toContainEqual(['pivot', 0]);
    expect(s.ctx.endedBy).toBeFalsy();
    const alone = setup({ generation: 8 });
    alone.ctx.hasReplacement = () => false;
    expect(run(alone, 'Teleport')).toBe(false);
    expect(run(setup({ generation: 7 }), 'Teleport')).toBe(true);
  });

  test('Gen 8: a wild Pokémon still flees; a trainer\'s switches', () => {
    const s = setup({ generation: 8 });
    s.user.side = 'enemy';
    expect(run(s, 'Teleport')).toBe(true);
    expect(keys(s)).toEqual(['fledFromBattle']);
    const t = setup({ generation: 8, battleType: 'trainer' });
    t.user.side = 'enemy';
    t.ctx.hasReplacement = () => true;
    expect(run(t, 'Teleport')).toBe(true);
    expect(t.ctx.log).toContainEqual(['pivot', 0]);
  });

  test('escapeBlocker: Arena Trap misses flyers; Magnet Pull holds Steel types', () => {
    const fly = setup({ user: { types: ['FLYING'] }, target: { ability: 'ARENA_TRAP' } });
    expect(escapeBlocker(fly.ctx, fly.user)).toBe(null);
    const steel = setup({ user: { types: ['STEEL'] }, target: { ability: 'MAGNET_PULL' } });
    expect(escapeBlocker(steel.ctx, steel.user)).toBe(steel.target);
  });

  test('escapeBlocker: No Retreat, Octolock and Sky Drop hold a battler; Ghost types slip away from Gen 6', () => {
    for (const tag of ['NO_RETREAT', 'OCTOLOCK', 'SKY_DROPPED', 'TRAPPED']) {
      const s = setup({ generation: 5, user: { types: ['GHOST'], tags: { [tag]: {} } } });
      expect(escapeBlocker(s.ctx, s.user)).toBe('fail');
      const later = setup({ generation: 6, user: { types: ['GHOST'], tags: { [tag]: {} } } });
      expect(escapeBlocker(later.ctx, later.user)).toBe(tag === 'SKY_DROPPED' ? 'fail' : null);
    }
  });

  test('escapeBlocker in a triple: only an adjacent trapper holds it', () => {
    const ctx = new FakeBattleContext({ generation: 3, adjacency: 'line' });
    const user = ctx.addBattler({ index: 0 });
    ctx.addBattler({ index: 1, ability: 'SHADOW_TAG' });
    expect(escapeBlocker(ctx, user)).toBe(null);
    const facing = ctx.addBattler({ index: 5, ability: 'SHADOW_TAG' });
    expect(escapeBlocker(ctx, user)).toBe(facing);
  });

  test('escapeBlocker: Smoke Ball / Run Away run (Gen 3+) but never switch', () => {
    const smoke = setup({ user: { holdEffect: 'SMOKE_BALL' }, target: { ability: 'SHADOW_TAG' } });
    expect(escapeBlocker(smoke.ctx, smoke.user)).toBe(null);
    expect(escapeBlocker(smoke.ctx, smoke.user, { switching: true })).toBe(smoke.target);
    const runAway = setup({ user: { ability: 'RUN_AWAY' }, target: { ability: 'ARENA_TRAP' } });
    expect(escapeBlocker(runAway.ctx, runAway.user)).toBe(null);
    const gen2 = setup({ generation: 2, user: { holdEffect: 'SMOKE_BALL' } });
    gen2.ctx.addTag(gen2.user, VOLATILE.TRAPPED);
    expect(escapeBlocker(gen2.ctx, gen2.user)).toBe('fail');
  });

  test('escapeBlocker: Gen 3 ally Magnet Pull; Gen 4+ Shadow Tag spares Shadow Tag', () => {
    const ctx = new FakeBattleContext({ generation: 3 });
    const user = ctx.addBattler({ index: 0, types: ['STEEL'] });
    const ally = ctx.addBattler({ index: 2, ability: 'MAGNET_PULL' });
    ctx.addBattler({ index: 1 });
    expect(escapeBlocker(ctx, user)).toBe(ally);
    const gen4 = setup({ generation: 4, user: { ability: 'SHADOW_TAG' }, target: { ability: 'SHADOW_TAG' } });
    expect(escapeBlocker(gen4.ctx, gen4.user)).toBe(null);
    const gen3 = setup({ user: { ability: 'SHADOW_TAG' }, target: { ability: 'SHADOW_TAG' } });
    expect(escapeBlocker(gen3.ctx, gen3.user)).toBe(gen3.target);
  });
});

// ─── Baton Pass / Pursuit ───────────────────────────────────────────────────

describe('BatonPassAttr', () => {
  test('fails without a replacement', () => {
    const s = setup({ generation: 2 });
    expect(run(s, 'Baton Pass')).toBe(false);
  });

  test('asks the engine to pass', () => {
    const s = setup({ user: { replacements: 1 } });
    expect(run(s, 'Baton Pass')).toBe(true);
    expect(s.ctx.log).toEqual([['batonPass', 0]]);
  });
});

describe('PursuitAttr', () => {
  test('doubles the damage against a switching target only', () => {
    const s = setup();
    run(s, 'Pursuit', 'power', { dmgMultiplier: 1 });
    expect(s.p.dmgMultiplier).toBe(1);
    s.p.state.pursuitSwitch = true;
    run(s, 'Pursuit', 'power');
    expect(s.p.dmgMultiplier).toBe(2);
  });
});

// ─── Beat Up ────────────────────────────────────────────────────────────────

describe('BeatUpAttr', () => {
  const member = (name, extra = {}) => ({ name, species: name, level: 50, hp: 100, status: null, baseStats: { attack: 100 }, ...extra });

  test('one strike per healthy party member, no hit-count text', () => {
    const party = [member('A'), member('B', { status: STATUS.POISON }), member('C', { hp: 0 }), member('D')];
    const s = setup({ user: { party } });
    expect(run(s, 'Beat Up', 'hits')).toBe(true);
    expect(s.p.hitCount).toBe(2);
    expect(s.p.noHitCountText).toBe(true);
    expect(s.p.state.beatUp.map(m => m.name)).toEqual(['A', 'D']);
  });

  test('fails when nobody can strike', () => {
    const s = setup({ user: { party: [member('A', { status: STATUS.SLEEP })] } });
    expect(run(s, 'Beat Up', 'hits')).toBe(false);
    expect(s.p.fail).toBe(true);
  });

  test('Gen 3 damage: base stats, no random factor; a crit doubles it', () => {
    const s = setup({ user: { party: [member('A')] }, crit: true });
    run(s, 'Beat Up', 'hits');
    run(s, 'Beat Up', 'damage', { hitIndex: 0 });
    expect(keys(s)).toEqual(['beatUpAttack']);
    expect(s.p.fixedDamage).toBe(12);
    expect(s.p.fixedCrit).toBe(true);
  });

  test('Gen 2: accuracy is rolled for every strike and a miss continues', () => {
    const s = setup({ generation: 2, user: { party: [member('A'), member('B')] }, damageRoll: 217 });
    run(s, 'Beat Up', 'accuracy');
    run(s, 'Beat Up', 'hits');
    expect(s.p).toEqual(expect.objectContaining({ deferAccuracy: true, accuracyEachHit: true, missContinues: true }));
    run(s, 'Beat Up', 'damage', { hitIndex: 1 });
    expect(s.p.fixedDamage).toBe(5);
  });

  test('Gen 2: a wild Pokémon strikes once with its own stats', () => {
    const s = setup({ generation: 2, user: { party: [member('A'), member('B')] } });
    s.user.side = 'enemy';
    s.target.side = 'player';
    run(s, 'Beat Up', 'hits');
    expect(s.p.hitCount).toBe(1);
    expect(s.p.state.beatUp).toEqual([s.user]);
  });
});
