import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import {
  applyMoveAttrs, targetAsleep, userAsleep, EndeavorAttr, SpitUpAttr, CrashOnMissAttr, PayDayAttr,
  RapidSpinAttr, SecretPowerAttr, SideConditionAttr, maxSpikesLayers, BellyDrumAttr, PainSplitAttr,
  MementoAttr, CurseAttr, HealBellAttr, RefreshAttr, PsychUpAttr, StockpileAttr, SwallowAttr,
  YawnAttr, NightmareAttr, AttractAttr, PerishSongAttr, LockOnAttr, ForesightAttr, RefreshTagAttr,
  HelpingHandAttr, CamouflageAttr, ConversionAttr, Conversion2Attr, getEffectAttrs, SubstituteAttr,
  DrainAttr, StatusEffectAttr,
} from './index.js';

function setup({ generation = 3, rng = [], terrain = null, user = {}, target = {} } = {}) {
  const ctx = new FakeBattleContext({ generation, rng, terrain });
  return { ctx, user: ctx.addBattler({ index: 0, ...user }), target: ctx.addBattler({ index: 1, ...target }) };
}
const params = (s, name, extra = {}) => {
  const move = getMoveDef(name, s.ctx.generation);
  return { ctx: s.ctx, user: s.user, target: s.target, move, power: move.power, ...extra };
};
const run = (trigger, p, attrs) => { p.applied = applyMoveAttrs(trigger, p, attrs); return p; };
const keys = ctx => ctx.messages.map(m => m.key);

// ─── moveRuleAttrs ──────────────────────────────────────────────────────────

describe('RequireAttr', () => {
  test('Dream Eater fails unless the target sleeps (Gen 3: and has no Substitute)', () => {
    expect(run('accuracy', params(setup(), 'Dream Eater'), [targetAsleep]).fail).toBe(true);
    expect(run('accuracy', params(setup({ target: { status: STATUS.SLEEP } }), 'Dream Eater'), [targetAsleep]).fail).toBeUndefined();
    const sub = { status: STATUS.SLEEP, tags: { [VOLATILE.SUBSTITUTE]: {} } };
    expect(run('accuracy', params(setup({ target: sub }), 'Dream Eater'), [targetAsleep]).fail).toBe(true);
    expect(run('accuracy', params(setup({ generation: 2, target: sub }), 'Dream Eater'), [targetAsleep]).fail).toBeUndefined();
  });

  test("Dream Eater's failure prints \"wasn't affected\"", () => {
    expect(run('accuracy', params(setup(), 'Dream Eater'), [targetAsleep]).failMessage).toBe('wasntAffected');
  });

  test('Snore needs a sleeping user', () => {
    expect(run('accuracy', params(setup(), 'Snore'), [userAsleep]).fail).toBe(true);
    expect(run('accuracy', params(setup({ user: { status: STATUS.SLEEP } }), 'Snore'), [userAsleep]).fail).toBeUndefined();
  });
});

describe('EndeavorAttr', () => {
  test('damage = target HP − user HP; fails when not positive', () => {
    const s = setup({ user: { hp: 20 }, target: { hp: 90 } });
    expect(run('accuracy', params(s, 'Endeavor'), [new EndeavorAttr()]).fail).toBeUndefined();
    expect(run('damage', params(s, 'Endeavor'), [new EndeavorAttr()]).fixedDamage).toBe(70);
    expect(run('accuracy', params(setup({ target: { hp: 50 }, user: { hp: 50 } }), 'Endeavor'), [new EndeavorAttr()]).fail).toBe(true);
  });
});

describe('SpitUpAttr', () => {
  test('fails at 0, multiplies by the count, then empties', () => {
    expect(run('accuracy', params(setup(), 'Spit Up'), [new SpitUpAttr()]).failMessage).toBe('stockpileEmpty');
    const s = setup({ user: { tags: { [VOLATILE.STOCKPILE]: { count: 3 } } } });
    const p = run('power', params(s, 'Spit Up'), [new SpitUpAttr()]);
    expect([p.dmgMultiplier, p.noRandom, p.noCrit]).toEqual([3, true, true]);
    run('afterMove', params(s, 'Spit Up'), [new SpitUpAttr()]);
    expect(s.user.hasTag(VOLATILE.STOCKPILE)).toBe(false);
    expect(keys(s.ctx)).toEqual(['stockpileWoreOff']);
  });
});

describe('CrashOnMissAttr', () => {
  test.each([[1, 1], [2, 12], [3, 50]])('Gen %p crash damage', (gen, dmg) => {
    const s = setup({ generation: gen });
    run('miss', params(s, 'High Jump Kick', { estimateDamage: () => 100 }), [new CrashOnMissAttr()]);
    expect(s.user.hp).toBe(100 - dmg);
    expect(keys(s.ctx)).toEqual(['crashed']);
  });
});

describe('PayDayAttr', () => {
  test('level × 5 in Gen 3, × 2 before', () => {
    const s3 = setup({ user: { level: 30 } });
    run('hit', params(s3, 'Pay Day'), [new PayDayAttr()]);
    expect(s3.ctx.coins).toBe(150);
    const s1 = setup({ generation: 1, user: { level: 30 } });
    run('hit', params(s1, 'Pay Day'), [new PayDayAttr()]);
    expect(s1.ctx.coins).toBe(60);
  });
});

describe('RapidSpinAttr', () => {
  test('frees Wrap and Leech Seed and blows away Spikes', () => {
    const s = setup({ user: { tags: { [VOLATILE.BOUND]: {}, [VOLATILE.SEEDED]: {} } } });
    s.ctx.sideConditions.player.SPIKES = { layers: 2 };
    expect(run('hit', params(s, 'Rapid Spin'), [new RapidSpinAttr()]).applied).toBe(true);
    expect(s.user.tags).toEqual({});
    expect(s.ctx.sideConditions.player).toEqual({});
    expect(keys(s.ctx)).toEqual(['spunFreeBind', 'spunFreeSeed', 'spunFreeSpikes']);
  });
});

describe('SecretPowerAttr', () => {
  test.each([
    ['GRASS', t => t.status === STATUS.SLEEP],
    ['BUILDING', t => t.status === STATUS.PARALYZE],
    ['SAND', t => t.stages.accuracy === -1],
    ['POND', t => t.stages.speed === -1],
    ['CAVE', t => t.hasTag(VOLATILE.FLINCHED)],
    ['MOUNTAIN', t => t.hasTag(VOLATILE.CONFUSED)],
  ])('%p', (terrain, check) => {
    const s = setup({ terrain, rng: [0, 0, 0] });
    run('hit', params(s, 'Secret Power'), [new SecretPowerAttr()]);
    expect(check(s.target)).toBe(true);
  });
});

// ─── fieldAttrs ─────────────────────────────────────────────────────────────

describe('SideConditionAttr', () => {
  test('screens go on the user side for 5 turns and fail when up', () => {
    const s = setup();
    const attr = new SideConditionAttr(SIDE_CONDITION.REFLECT);
    expect(run('hit', params(s, 'Reflect'), [attr]).applied).toBe(true);
    expect(s.ctx.sideConditions.player.REFLECT).toEqual({ turns: 5 });
    expect(run('hit', params(s, 'Reflect'), [attr]).applied).toBe(false);
  });

  test('Spikes stack to 3 on the foe side in Gen 3, 1 in Gen 2', () => {
    expect([maxSpikesLayers(2), maxSpikesLayers(3)]).toEqual([1, 3]);
    const s = setup();
    const attr = new SideConditionAttr(SIDE_CONDITION.SPIKES, { foeSide: true });
    const results = [1, 2, 3, 4].map(() => run('hit', params(s, 'Spikes'), [attr]).applied);
    expect(results).toEqual([true, true, true, false]);
    expect(s.ctx.sideConditions.enemy.SPIKES.layers).toBe(3);
    const s2 = setup({ generation: 2 });
    expect([1, 2].map(() => run('hit', params(s2, 'Spikes'), [attr]).applied)).toEqual([true, false]);
  });

  test('Gen 1 screens and Mist are user volatiles', () => {
    const attrs = getEffectAttrs(getMoveDef('Reflect', 1), 1);
    const s = setup({ generation: 1 });
    run('hit', params(s, 'Reflect'), [...attrs]);
    expect(s.user.hasTag(VOLATILE.REFLECT_GEN1)).toBe(true);
  });
});

// ─── statusMoveAttrs ────────────────────────────────────────────────────────

describe('BellyDrumAttr', () => {
  test('halves HP and maxes Attack', () => {
    const s = setup();
    expect(run('hit', params(s, 'Belly Drum'), [new BellyDrumAttr()]).applied).toBe(true);
    expect([s.user.hp, s.user.stages.attack]).toEqual([50, 6]);
  });

  test('fails at half HP or less, or at +6', () => {
    expect(run('hit', params(setup({ user: { hp: 50 } }), 'Belly Drum'), [new BellyDrumAttr()]).applied).toBe(false);
    expect(run('hit', params(setup({ user: { stages: { attack: 6 } } }), 'Belly Drum'), [new BellyDrumAttr()]).applied).toBe(false);
  });
});

describe('PainSplitAttr', () => {
  test('both HP become the average', () => {
    const s = setup({ user: { hp: 10 }, target: { hp: 91 } });
    run('hit', params(s, 'Pain Split'), [new PainSplitAttr()]);
    expect([s.user.hp, s.target.hp]).toEqual([50, 50]);
  });
});

describe('MementoAttr', () => {
  test('user faints, target −2 Atk / SpA', () => {
    const s = setup();
    run('hit', params(s, 'Memento'), [new MementoAttr()]);
    expect(s.user.fainted).toBe(true);
    expect([s.target.stages.attack, s.target.stages.spAttack]).toEqual([-2, -2]);
  });

  test('fails at −6 / −6 and the user survives', () => {
    const s = setup({ target: { stages: { attack: -6, spAttack: -6 } } });
    run('hit', params(s, 'Memento'), [new MementoAttr()]);
    expect(s.user.fainted).toBe(false);
  });

  test('behind a Substitute: the user faints, but it had no effect', () => {
    const s = setup({ target: { tags: { [VOLATILE.SUBSTITUTE]: { hp: 10 } } } });
    run('hit', params(s, 'Memento'), [new MementoAttr()]);
    expect(s.user.fainted).toBe(true);
    expect(s.target.stages.attack).toBe(0);
    expect(keys(s.ctx)).toContain('butNoEffect');
  });
});

describe('SubstituteAttr', () => {
  test('costs a quarter of max HP (at least 1)', () => {
    expect(SubstituteAttr.cost(100)).toBe(25);
    expect(SubstituteAttr.cost(3)).toBe(1);
  });

  test('makes a Substitute with the HP paid and frees the user from Wrap', () => {
    const s = setup({ user: { tags: { [VOLATILE.BOUND]: {} } } });
    const p = run('accuracy', params(s, 'Substitute'), [new SubstituteAttr()]);
    expect(p.fail).toBeUndefined();
    run('hit', p, [new SubstituteAttr()]);
    expect(s.user.hp).toBe(75);
    expect(s.user.getTag(VOLATILE.SUBSTITUTE)).toEqual(expect.objectContaining({ hp: 25 }));
    expect(s.user.hasTag(VOLATILE.BOUND)).toBe(false);
    expect(keys(s.ctx)).toContain('madeSubstitute');
  });

  test('fails at a quarter of max HP or less, or with a Substitute already up', () => {
    const weak = run('accuracy', params(setup({ user: { hp: 25 } }), 'Substitute'), [new SubstituteAttr()]);
    expect([weak.fail, weak.failMessage]).toEqual([true, 'tooWeakForSubstitute']);
    const up = setup({ user: { tags: { [VOLATILE.SUBSTITUTE]: { hp: 5 } } } });
    const has = run('accuracy', params(up, 'Substitute'), [new SubstituteAttr()]);
    expect([has.fail, has.failMessage]).toEqual([true, 'hasSubstitute']);
  });

  test('Gen 1: no minimum cost; at exactly a quarter it works and leaves the user on 0 HP', () => {
    expect(SubstituteAttr.cost(3, 1)).toBe(0);
    const s = setup({ generation: 1, user: { hp: 25 } });
    const p = run('accuracy', params(s, 'Substitute'), [new SubstituteAttr()]);
    expect(p.fail).toBeUndefined();
    run('hit', p, [new SubstituteAttr()]);
    expect(s.user.hp).toBe(0);
    const weak = run('accuracy', params(setup({ generation: 1, user: { hp: 24 } }), 'Substitute'), [new SubstituteAttr()]);
    expect(weak.failMessage).toBe('tooWeakForSubstitute');
  });
});

describe('blockedBySubstitute', () => {
  test('target-side hit attrs are skipped behind a Substitute; self and drain attrs are not', () => {
    expect(new StatusEffectAttr(STATUS.PARALYZE).blockedBySubstitute).toBe(true);
    expect(new SubstituteAttr().blockedBySubstitute).toBe(false);
    expect(new DrainAttr().blockedBySubstitute).toBe(false);
    expect(new RapidSpinAttr().blockedBySubstitute).toBe(false);
  });

  test('applyMoveAttrs skips blocked hit attrs when the hit struck a Substitute', () => {
    const s = setup({ rng: [0] });
    const p = params(s, 'Body Slam', { behindSubstitute: true, damage: 10 });
    run('hit', p, [new StatusEffectAttr(STATUS.PARALYZE)]);
    expect(s.target.status).toBeNull();
  });
});

describe('CurseAttr', () => {
  test('non-Ghost: Spe −1, Atk +1, Def +1', () => {
    const s = setup();
    run('hit', params(s, 'Curse'), [new CurseAttr()]);
    expect([s.user.stages.speed, s.user.stages.attack, s.user.stages.defense]).toEqual([-1, 1, 1]);
  });

  test('Ghost: half HP, curses the foe once', () => {
    const s = setup({ user: { types: ['GHOST'] } });
    const p = params(s, 'Curse', { target: s.user });
    expect(run('hit', p, [new CurseAttr()]).applied).toBe(true);
    expect(s.user.hp).toBe(50);
    expect(s.target.hasTag(VOLATILE.CURSED)).toBe(true);
    expect(run('hit', params(s, 'Curse'), [new CurseAttr()]).applied).toBe(false);
  });
});

describe('HealBellAttr / RefreshAttr', () => {
  test('Heal Bell cures the team', () => {
    const s = setup({ user: { status: STATUS.BURN } });
    s.ctx.addBattler({ index: 2, status: STATUS.SLEEP });
    run('hit', params(s, 'Heal Bell'), [new HealBellAttr()]);
    expect([s.user.status, s.ctx.battler(2).status]).toEqual([null, null]);
  });

  test('Refresh cures poison/burn/paralysis only', () => {
    const s = setup({ user: { status: STATUS.PARALYZE } });
    run('hit', params(s, 'Refresh'), [new RefreshAttr()]);
    expect(s.user.status).toBeNull();
    expect(run('hit', params(setup({ user: { status: STATUS.SLEEP } }), 'Refresh'), [new RefreshAttr()]).applied).toBe(false);
  });
});

describe('PsychUpAttr', () => {
  test('copies the stages', () => {
    const s = setup({ target: { stages: { attack: 2, evasion: -1 } } });
    run('hit', params(s, 'Psych Up'), [new PsychUpAttr()]);
    expect([s.user.stages.attack, s.user.stages.evasion]).toEqual([2, -1]);
  });
});

describe('StockpileAttr / SwallowAttr', () => {
  test('stockpiles up to 3', () => {
    const s = setup();
    for (let i = 0; i < 4; i++) run('hit', params(s, 'Stockpile'), [new StockpileAttr()]);
    expect(s.user.getTag(VOLATILE.STOCKPILE).count).toBe(3);
    expect(keys(s.ctx)).toEqual(['stockpiled', 'stockpiled', 'stockpiled', 'cantStockpile']);
  });

  test.each([[1, 25], [2, 50], [3, 99]])('Swallow %p → heals %p', (count, healed) => {
    const s = setup({ user: { hp: 1, tags: { [VOLATILE.STOCKPILE]: { count } } } });
    run('hit', params(s, 'Swallow'), [new SwallowAttr()]);
    expect(s.user.hp).toBe(1 + healed);
    expect(s.user.hasTag(VOLATILE.STOCKPILE)).toBe(false);
  });

  test('Swallow fails with nothing stockpiled', () => {
    expect(run('hit', params(setup(), 'Swallow'), [new SwallowAttr()]).applied).toBe(false);
  });
});

describe('YawnAttr / NightmareAttr / AttractAttr', () => {
  test('Yawn: drowsy for 2, fails if statused or drowsy', () => {
    const s = setup();
    run('hit', params(s, 'Yawn'), [new YawnAttr()]);
    expect(s.target.getTag(VOLATILE.YAWN)).toEqual({ turns: 2 });
    expect(run('hit', params(s, 'Yawn'), [new YawnAttr()]).applied).toBe(false);
    expect(run('hit', params(setup({ target: { status: STATUS.BURN } }), 'Yawn'), [new YawnAttr()]).applied).toBe(false);
  });

  test('Yawn is blocked by Safeguard', () => {
    const s = setup();
    s.ctx.sideConditions.enemy.SAFEGUARD = { turns: 5 };
    expect(run('hit', params(s, 'Yawn'), [new YawnAttr()]).applied).toBe(false);
  });

  test('Nightmare needs a sleeping target', () => {
    expect(run('hit', params(setup(), 'Nightmare'), [new NightmareAttr()]).applied).toBe(false);
    expect(run('hit', params(setup({ target: { status: STATUS.SLEEP } }), 'Nightmare'), [new NightmareAttr()]).applied).toBe(true);
  });

  test('Attract needs opposite genders', () => {
    expect(run('hit', params(setup({ target: { gender: 'FEMALE' } }), 'Attract'), [new AttractAttr()]).applied).toBe(true);
    expect(run('hit', params(setup({ target: { gender: 'MALE' } }), 'Attract'), [new AttractAttr()]).applied).toBe(false);
    expect(run('hit', params(setup({ target: { gender: 'GENDERLESS' } }), 'Attract'), [new AttractAttr()]).applied).toBe(false);
  });
});

describe('PerishSongAttr', () => {
  test('counts on everyone without one; fails if none', () => {
    const s = setup({ target: { tags: { [VOLATILE.PERISH_SONG]: { count: 1 } } } });
    run('hit', params(s, 'Perish Song'), [new PerishSongAttr()]);
    expect(s.user.getTag(VOLATILE.PERISH_SONG)).toEqual({ count: 3 });
    expect(s.target.getTag(VOLATILE.PERISH_SONG)).toEqual({ count: 1 });
    expect(run('hit', params(s, 'Perish Song'), [new PerishSongAttr()]).applied).toBe(false);
  });
});

describe('LockOnAttr / ForesightAttr / RefreshTagAttr / HelpingHandAttr', () => {
  test('Lock-On tags the user with the target', () => {
    const s = setup();
    run('hit', params(s, 'Lock-On'), [new LockOnAttr()]);
    expect(s.user.getTag(VOLATILE.LOCK_ON)).toEqual({ targetIndex: 1, turns: 2 });
  });

  test('Foresight identifies', () => {
    const s = setup();
    run('hit', params(s, 'Foresight'), [new ForesightAttr()]);
    expect(s.target.hasTag(VOLATILE.FORESIGHT)).toBe(true);
    expect(keys(s.ctx)).toEqual(['identified']);
  });

  test('Charge refreshes with a countdown', () => {
    const s = setup({ user: { tags: { [VOLATILE.CHARGED]: { turns: 1 } } } });
    run('hit', params(s, 'Charge'), [new RefreshTagAttr(VOLATILE.CHARGED, 'charging', { turns: 2 })]);
    expect(s.user.getTag(VOLATILE.CHARGED)).toEqual({ turns: 2 });
  });

  test('Helping Hand: targets the user in Gen 3 and finds the partner', () => {
    const s = setup();
    const ally = s.ctx.addBattler({ index: 2 });
    expect(getMoveDef('Helping Hand', 3).target).toBe('USER');
    expect(run('hit', params(s, 'Helping Hand', { target: s.user }), [new HelpingHandAttr()]).applied).toBe(true);
    expect(ally.hasTag(VOLATILE.HELPING_HAND)).toBe(true);
    // Already helped: fails.
    expect(run('hit', params(s, 'Helping Hand', { target: s.user }), [new HelpingHandAttr()]).applied).toBe(false);
  });

  test('Helping Hand fails with no partner', () => {
    const s = setup();
    expect(run('hit', params(s, 'Helping Hand', { target: s.user }), [new HelpingHandAttr()]).applied).toBe(false);
  });

  test('Helping Hand: Gen 3 ignores whether the ally moved; later gens fail', () => {
    for (const [generation, applied] of [[3, true], [4, false]]) {
      const s = setup({ generation });
      const ally = s.ctx.addBattler({ index: 2 });
      ally.actedThisTurn = true;
      expect(run('hit', params(s, 'Helping Hand', { target: ally }), [new HelpingHandAttr()]).applied).toBe(applied);
    }
  });
});

describe('CamouflageAttr / ConversionAttr / Conversion2Attr', () => {
  test('Camouflage: terrain type, fails if already that type', () => {
    const s = setup({ terrain: 'CAVE' });
    run('hit', params(s, 'Camouflage'), [new CamouflageAttr()]);
    expect(s.user.types).toEqual(['ROCK']);
    expect(run('hit', params(setup(), 'Camouflage'), [new CamouflageAttr()]).applied).toBe(false);
  });

  test('Gen 1 Conversion copies the target types', () => {
    const s = setup({ generation: 1, target: { types: ['WATER', 'ICE'] } });
    run('hit', params(s, 'Conversion'), [new ConversionAttr()]);
    expect(s.user.types).toEqual(['WATER', 'ICE']);
  });

  test('Gen 3 Conversion picks a move type the user lacks', () => {
    // Tackle (Normal, excluded), Ember (Fire), Water Gun (Water), Conversion (Normal)
    const s = setup({ rng: [1], user: { moveIds: [33, 52, 55, 160] } });
    run('hit', params(s, 'Conversion'), [new ConversionAttr()]);
    expect(s.user.types).toEqual(['WATER']);
    expect(run('hit', params(setup({ user: { moveIds: [33] } }), 'Conversion'), [new ConversionAttr()]).applied).toBe(false);
  });

  test('Conversion 2 picks a type that resists the last hit', () => {
    const s = setup({ rng: [0], user: { lastHitMoveType: 'FIRE' } });
    run('hit', params(s, 'Conversion 2'), [new Conversion2Attr()]);
    // first resisting type in order: ROCK
    expect(s.user.types).toEqual(['ROCK']);
    expect(run('hit', params(setup(), 'Conversion 2'), [new Conversion2Attr()]).applied).toBe(false);
  });

  test('a Terastallized user keeps its type: all three fail', () => {
    const tera = { teraType: 'FIRE', types: ['FIRE'], moveIds: [33, 52, 55, 160], lastHitMoveType: 'FIRE' };
    for (const [name, Attr, opts] of [
      ['Camouflage', CamouflageAttr, { terrain: 'CAVE' }], ['Conversion', ConversionAttr, { rng: [1] }],
      ['Conversion 2', Conversion2Attr, { rng: [0] }],
    ]) {
      const s = setup({ ...opts, user: tera });
      expect(run('hit', params(s, name), [new Attr()]).applied).toBe(false);
      expect(s.user.types).toEqual(['FIRE']);
    }
  });
});
