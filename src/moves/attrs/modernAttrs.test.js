import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import applyMoveAttrs from './applyMoveAttrs.js';

/** A user and a foe (and an ally), with the attrs of move `id` run through one trigger at a time. */
function setUp(id, { gen = 8, user = {}, target = {}, ally, ctx: opts } = {}) {
  const ctx = new FakeBattleContext({ generation: gen, ...opts });
  const u = ctx.addBattler({ side: 0, moveIds: [id], ...user });
  const t = ctx.addBattler({ side: 1, ...target });
  const a = ally ? ctx.addBattler({ side: 0, slot: 1, ...ally }) : null;
  const move = getMoveDef(id, gen);
  const p = { ctx, user: u, target: t, move, state: {}, power: move.power, moveType: move.type, anyHit: true, targetCount: 1 };
  const run = (trigger, extra) => {
    Object.assign(p, extra);
    applyMoveAttrs(trigger, p, move.attrs);
    return p;
  };
  return { ctx, user: u, target: t, ally: a, move, p, run };
}
const keys = ctx => ctx.messages.map(m => m.key);

describe('Gen 4+ power effects', () => {
  test.each([
    ['Hex on a statused target', 506, { target: { status: 'BURN' } }, 130],
    ['Hex otherwise', 506, {}, 65],
    ['Venoshock on a poisoned target', 474, { target: { status: 'POISON' } }, 130],
    ['Acrobatics with no item', 512, {}, 110],
    ['Stored Power with +3', 500, { user: { stages: { attack: 2, speed: 1 } } }, 80],
    ['Payback after the target moved', 371, { target: { actedThisTurn: true } }, 100],
    ['Assurance on a hurt target', 372, { target: { damagedThisTurn: true } }, 120],
    ['Brine at half HP', 362, { target: { hp: 50 } }, 130],
    ['Electro Ball at 4× speed', 486, { user: { stats: { speed: 400 } } }, 150],
    ['Gyro Ball from a slow user', 360, { user: { stats: { speed: 10 } }, target: { stats: { speed: 60 } } }, 150],
  ])('%s', (_, id, opts, power) => {
    expect(setUp(id, opts).run('power').power).toBe(power);
  });

  test('Fling throws the item with its own power, and fails with none', () => {
    const { run, user } = setUp(374, { user: { item: 'iron_ball' } });
    expect(run('power').power).toBe(130);
    run('hit');
    expect(user.item).toBeNull();
    expect(setUp(374).run('accuracy').fail).toBe(true);
  });
});

describe('Gen 4+ effects', () => {
  test('Roost heals half and drops the Flying type until the turn ends', () => {
    const { run, user } = setUp(355, { user: { hp: 10, types: ['NORMAL', 'FLYING'] } });
    run('hit');
    expect(user.hp).toBe(60);
    expect(user.types).toEqual(['NORMAL']);
    expect(user.tags.ROOSTING.types).toEqual(['NORMAL', 'FLYING']);
  });

  test('Trick Room goes up, and comes down when used again', () => {
    const { run, ctx } = setUp(433);
    run('hit');
    expect(ctx.fieldCondition('TRICK_ROOM')).toEqual({ turns: 5 });
    run('hit');
    expect(ctx.fieldCondition('TRICK_ROOM')).toBeNull();
  });

  test('one terrain replaces another', () => {
    const { run, ctx } = setUp(580);
    ctx.addFieldCondition('ELECTRIC_TERRAIN', { turns: 5 });
    run('hit');
    expect(ctx.fieldTerrain).toBe('GRASSY_TERRAIN');
  });

  test('hazards land on the foe\'s side; Toxic Spikes has two layers', () => {
    const rock = setUp(446);
    rock.run('hit');
    expect(rock.ctx.sideCondition('enemy', 'STEALTH_ROCK')).toBeTruthy();
    const spikes = setUp(390);
    spikes.run('hit');
    spikes.run('hit');
    expect(spikes.ctx.sideCondition('enemy', 'TOXIC_SPIKES').layers).toBe(2);
  });

  test('Defog clears the target\'s screens and hazards, and from Gen 6 the user\'s hazards', () => {
    for (const [gen, left] of [[5, true], [6, false]]) {
      const { run, ctx } = setUp(432, { gen });
      ctx.addSideCondition('enemy', 'REFLECT', { turns: 5 });
      ctx.addSideCondition('player', 'STEALTH_ROCK', {});
      run('hit');
      expect(ctx.sideCondition('enemy', 'REFLECT')).toBeNull();
      expect(!!ctx.sideCondition('player', 'STEALTH_ROCK')).toBe(left);
    }
  });

  test('Soak makes a pure Water type; Trick-or-Treat adds Ghost', () => {
    const soak = setUp(487, { target: { types: ['FIRE', 'ROCK'] } });
    soak.run('hit');
    expect(soak.target.types).toEqual(['WATER']);
    const ghost = setUp(567);
    ghost.run('hit');
    expect(ghost.target.types).toEqual(['NORMAL', 'GHOST']);
  });

  test('Sucker Punch fails unless the target is about to attack', () => {
    expect(setUp(389).run('accuracy').fail).toBe(true);
    expect(setUp(389, { target: { queued: getMoveDef(45, 8) } }).run('accuracy').fail).toBe(true);
    expect(setUp(389, { target: { queued: getMoveDef(33, 8) } }).run('accuracy').fail).toBeFalsy();
  });

  test('U-turn switches out after a hit, not after a miss', () => {
    const hit = setUp(369, { user: { replacements: 1 } });
    hit.run('afterMove');
    expect(hit.ctx.log).toContainEqual(['pivot', hit.user.index]);
    const miss = setUp(369, { user: { replacements: 1 } });
    miss.run('afterMove', { anyHit: false });
    expect(miss.ctx.log).not.toContainEqual(['pivot', miss.user.index]);
  });

  test('Metal Burst returns 1.5× the last hit, and fails without one', () => {
    const { run } = setUp(368, { user: { turnDamage: { last: 40, lastBy: 1 } } });
    run('accuracy');
    expect(run('damage').fixedDamage).toBe(60);
    expect(setUp(368).run('accuracy').fail).toBe(true);
  });

  test('Healing Wish needs someone to take the user\'s place', () => {
    const { run, user, ctx } = setUp(361, { user: { replacements: 1 } });
    run('hit');
    expect(user.fainted).toBe(true);
    expect(ctx.slotEffect(user.index, 'HEALING_WISH')).toBeTruthy();
    const alone = setUp(361);
    alone.run('hit');
    expect(alone.user.fainted).toBe(false);
  });

  test('Bug Bite eats the target\'s berry', () => {
    const { run, user, target } = setUp(450, { target: { item: 'oran_berry' } });
    run('hit');
    expect(target.item).toBeNull();
    expect(user.ateBerry).toBe(true);
  });

  test('Heart Swap trades every stat change', () => {
    const { run, user, target } = setUp(391, { gen: 7, user: { stages: { attack: -2 } }, target: { stages: { speed: 3 } } });
    run('hit');
    expect([user.stages.speed, user.stages.attack, target.stages.attack]).toEqual([3, 0, -2]);
  });

  test('the Pledges: the first waits for its partner, the second hits with 150 power', () => {
    const { run, ctx, user, ally, p } = setUp(518, { ally: { queued: getMoveDef(519, 8) } });
    expect(run('use').handled).toBe(true);
    expect(ctx.log).toContainEqual(['moveNext', ally.index]);
    const second = { ...p, user: ally, target: p.target, move: getMoveDef(519, 8), state: {}, handled: false };
    applyMoveAttrs('use', second, second.move.attrs);
    applyMoveAttrs('power', second, second.move.attrs);
    applyMoveAttrs('afterMove', second, second.move.attrs);
    expect([second.power, second.moveType]).toEqual([150, 'WATER']);
    expect(ctx.sideCondition(user.side, 'RAINBOW')).toEqual({ turns: 4 });
    expect(keys(ctx)).toEqual(['waitingForMove', 'movesCombined']);
  });
});
