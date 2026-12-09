import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { STATUS } from '../../status.js';
import { applyMoveAttrs, metronomeMoves, NATURE_POWER_MOVES } from './index.js';

const id = (name, gen = 3) => getMoveDef(name, gen).id;

function setup({ generation = 3, rng = [], terrain = null, user = {}, target = {} } = {}) {
  const ctx = new FakeBattleContext({ generation, rng, terrain });
  return { ctx, user: ctx.addBattler({ index: 0, ...user }), target: ctx.addBattler({ index: 1, ...target }) };
}
/** Run `name`'s call attrs; returns the param object (callMove / fail / failMessage). */
const call = (s, name) => {
  const move = getMoveDef(name, s.ctx.generation);
  const p = { ctx: s.ctx, user: s.user, target: s.user, move };
  applyMoveAttrs('call', p, move.attrs);
  return p;
};

describe('call attrs: mapping', () => {
  test.each(['Metronome', 'Mirror Move', 'Sleep Talk', 'Assist', 'Nature Power'])('%s runs on the call trigger', name => {
    const attrs = getMoveDef(name, 3).attrs;
    expect(attrs).toHaveLength(1);
    expect(attrs[0].runsOn('call')).toBe(true);
  });
});

describe('MetronomeAttr', () => {
  test('Gen 3: every move up to Psycho Boost except the forbidden list', () => {
    const ids = metronomeMoves(3);
    for (const name of ['Metronome', 'Struggle', 'Sketch', 'Mimic', 'Counter', 'Mirror Coat', 'Protect', 'Detect',
      'Endure', 'Destiny Bond', 'Sleep Talk', 'Thief', 'Follow Me', 'Snatch', 'Helping Hand', 'Covet', 'Trick', 'Focus Punch']) {
      expect(ids).not.toContain(id(name));
    }
    expect(ids).toContain(id('Assist'));
    expect(ids).toContain(id('Mirror Move'));
    expect(ids.at(-1)).toBe(id('Psycho Boost'));
    expect(ids).toHaveLength(354 - 18);
  });

  test('Gen 2 also skips the moves the user knows; Gen 1 skips only Metronome and Struggle', () => {
    const user = { moveIds: [id('Tackle', 2), id('Metronome', 2)] };
    const gen2 = metronomeMoves(2, user);
    expect(gen2).not.toContain(id('Tackle', 2));
    expect(gen2).not.toContain(id('Thief', 2));
    expect(gen2.at(-1)).toBe(251);
    const gen1 = metronomeMoves(1, user);
    expect(gen1).toHaveLength(165 - 2);
    expect(gen1).toContain(id('Tackle', 1));
  });

  test('picks with the metronome rng roll', () => {
    const s = setup({ rng: [5] });
    expect(call(s, 'Metronome').callMove).toBe(metronomeMoves(3)[5]);
  });
});

describe('MirrorMoveAttr', () => {
  test('Gen 3: the last move that affected the user', () => {
    const s = setup({ user: { lastTakenMoveId: id('Tackle') }, target: { lastMoveId: id('Growl') } });
    expect(call(s, 'Mirror Move').callMove).toBe(id('Tackle'));
  });

  test('Gen 3: fails with "The MIRROR MOVE failed!" when nothing affected it', () => {
    const p = call(setup({ target: { lastMoveId: id('Growl') } }), 'Mirror Move');
    expect(p.fail).toBe(true);
    expect(p.failMessage).toBe('mirrorMoveFailed');
  });

  test("Gen 1/2: the foe's last move; Gen 2 fails when the user knows it", () => {
    const tackle = id('Tackle', 1);
    expect(call(setup({ generation: 1, target: { lastMoveId: tackle } }), 'Mirror Move').callMove).toBe(tackle);
    expect(call(setup({ generation: 1, target: { lastMoveId: id('Mirror Move', 1) } }), 'Mirror Move').fail).toBe(true);
    expect(call(setup({ generation: 2, target: { lastMoveId: tackle } }), 'Mirror Move').callMove).toBe(tackle);
    expect(call(setup({ generation: 2, user: { moveIds: [tackle] }, target: { lastMoveId: tackle } }), 'Mirror Move').fail).toBe(true);
  });
});

describe('SleepTalkAttr', () => {
  const moves = names => names.map(n => id(n));

  test('fails when the user is awake', () => {
    expect(call(setup({ user: { moveIds: moves(['Sleep Talk', 'Tackle']) } }), 'Sleep Talk').fail).toBe(true);
  });

  test('Gen 3: skips callers, Focus Punch, Uproar, two-turn and restricted moves, but not 0 PP', () => {
    const s = setup({
      user: {
        status: STATUS.SLEEP,
        moveSlots: [
          { id: id('Sleep Talk'), pp: 5 }, { id: id('Solar Beam'), pp: 5 }, { id: id('Tackle'), pp: 0 }, { id: id('Growl'), pp: 5 },
        ],
        restrictions: { 3: 'disabled' },
      },
    });
    expect(call(s, 'Sleep Talk').callMove).toBe(id('Tackle'));
    const t = setup({ user: { status: STATUS.SLEEP, moveIds: moves(['Sleep Talk', 'Fly', 'Focus Punch', 'Uproar']) } });
    expect(call(t, 'Sleep Talk').fail).toBe(true);
  });

  test('picks with the sleepTalk rng roll', () => {
    const s = setup({ rng: [1], user: { status: STATUS.SLEEP, moveIds: moves(['Sleep Talk', 'Tackle', 'Growl']) } });
    expect(call(s, 'Sleep Talk').callMove).toBe(id('Growl'));
  });
});

describe('AssistAttr', () => {
  test("a random move of the other party members, skipping callers and the forbidden list", () => {
    const s = setup({ rng: [0], user: { partyMoves: [[id('Metronome'), id('Protect'), id('Surf')], [id('Sleep Talk')]] } });
    expect(call(s, 'Assist').callMove).toBe(id('Surf'));
  });

  test('fails with nothing to pick', () => {
    expect(call(setup({ user: { partyMoves: [[id('Protect')]] } }), 'Assist').fail).toBe(true);
  });
});

describe('NaturePowerAttr', () => {
  test('a move by terrain, Swift indoors', () => {
    const s = setup({ terrain: 'CAVE' });
    expect(call(s, 'Nature Power').callMove).toBe(id('Shadow Ball'));
    expect(s.ctx.messages).toEqual([{ key: 'naturePowerTurnedInto', params: { move: id('Shadow Ball') } }]);
    expect(call(setup(), 'Nature Power').callMove).toBe(id('Swift'));
    expect(NATURE_POWER_MOVES.GRASS).toBe(id('Stun Spore'));
  });
});
