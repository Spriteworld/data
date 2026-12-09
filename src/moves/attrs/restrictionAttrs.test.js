import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { VOLATILE } from '../../volatile.js';
import {
  applyMoveAttrs, DisableAttr, EncoreAttr, TauntAttr, TormentAttr, ImprisonAttr, SpiteAttr, GrudgeAttr,
  getEffectAttrs,
} from './index.js';

const TACKLE = 33;
const GROWL = 45;
const EMBER = 52;

function setup({ generation = 3, rng = [], user = {}, target = {}, extra = [] } = {}) {
  const ctx = new FakeBattleContext({ generation, rng });
  const out = {
    ctx,
    user: ctx.addBattler({ index: 0, moveIds: [TACKLE], ...user }),
    target: ctx.addBattler({ index: 1, moveIds: [TACKLE, GROWL, EMBER], ...target }),
  };
  for (const spec of extra) ctx.addBattler(spec);
  return out;
}
const params = (s, name) => ({ ctx: s.ctx, user: s.user, target: s.target, move: getMoveDef(name, s.ctx.generation) });
const run = (s, name, attr) => applyMoveAttrs('hit', params(s, name), [attr]);
const keys = ctx => ctx.messages.map(m => m.key);

describe('DisableAttr', () => {
  test('Gen 3: disables the last move for 2–5 turns', () => {
    const s = setup({ rng: [3], target: { lastMoveId: GROWL } });
    expect(run(s, 'Disable', new DisableAttr())).toBe(true);
    expect(s.target.getTag(VOLATILE.DISABLED)).toEqual({ moveId: GROWL, turns: 5 });
    expect(s.ctx.messages[0]).toEqual({ key: 'moveDisabled', params: { pokemon: s.target, move: GROWL } });
  });

  test('fails without a last move, when it is out of PP, or when a move is already disabled', () => {
    expect(run(setup(), 'Disable', new DisableAttr())).toBe(false);
    const noPp = setup({ target: { lastMoveId: GROWL, moveSlots: [{ id: TACKLE, pp: 5 }, { id: GROWL, pp: 0 }] } });
    expect(run(noPp, 'Disable', new DisableAttr())).toBe(false);
    const already = setup({ target: { lastMoveId: GROWL, tags: { [VOLATILE.DISABLED]: { moveId: TACKLE, turns: 2 } } } });
    expect(run(already, 'Disable', new DisableAttr())).toBe(false);
  });

  test('fails when the last move is no longer known', () => {
    expect(run(setup({ target: { lastMoveId: 999 } }), 'Disable', new DisableAttr())).toBe(false);
  });

  test('Gen 2: 2–8 turns', () => {
    const s = setup({ generation: 2, rng: [6], target: { lastMoveId: TACKLE } });
    run(s, 'Disable', new DisableAttr());
    expect(s.target.getTag(VOLATILE.DISABLED).turns).toBe(8);
  });

  test('Gen 1: a random move with PP for 1–8 turns, even without a last move', () => {
    const s = setup({ generation: 1, rng: [1, 0], target: { moveSlots: [{ id: TACKLE, pp: 0 }, { id: GROWL, pp: 5 }, { id: EMBER, pp: 5 }] } });
    expect(run(s, 'Disable', new DisableAttr())).toBe(true);
    expect(s.target.getTag(VOLATILE.DISABLED)).toEqual({ moveId: EMBER, turns: 1 });
  });
});

describe('EncoreAttr', () => {
  test('locks the target into its last move for 3–6 turns', () => {
    const s = setup({ rng: [2], target: { lastMoveId: EMBER } });
    expect(run(s, 'Encore', new EncoreAttr())).toBe(true);
    expect(s.target.getTag(VOLATILE.ENCORE)).toEqual({ moveId: EMBER, moveIndex: 2, turns: 5 });
    expect(keys(s.ctx)).toEqual(['gotEncore']);
  });

  test.each([[165], [227], [119]])('fails after move %p (Struggle, Encore, Mirror Move)', id => {
    const s = setup({ target: { lastMoveId: id, moveIds: [id, TACKLE] } });
    expect(run(s, 'Encore', new EncoreAttr())).toBe(false);
  });

  test('fails when already encored, without a last move, or with no PP left', () => {
    expect(run(setup(), 'Encore', new EncoreAttr())).toBe(false);
    const enc = setup({ target: { lastMoveId: TACKLE, tags: { [VOLATILE.ENCORE]: { moveId: TACKLE } } } });
    expect(run(enc, 'Encore', new EncoreAttr())).toBe(false);
    const noPp = setup({ target: { lastMoveId: TACKLE, moveSlots: [{ id: TACKLE, pp: 0 }] } });
    expect(run(noPp, 'Encore', new EncoreAttr())).toBe(false);
  });
});

describe('TauntAttr / TormentAttr', () => {
  test('Taunt lasts 2 turns and fails on a taunted target', () => {
    const s = setup();
    expect(run(s, 'Taunt', new TauntAttr())).toBe(true);
    expect(s.target.getTag(VOLATILE.TAUNT)).toEqual({ turns: 2 });
    expect(run(s, 'Taunt', new TauntAttr())).toBe(false);
    expect(keys(s.ctx)).toEqual(['fellForTaunt']);
  });

  test('Torment fails on a tormented target', () => {
    const s = setup();
    expect(run(s, 'Torment', new TormentAttr())).toBe(true);
    expect(run(s, 'Torment', new TormentAttr())).toBe(false);
    expect(keys(s.ctx)).toEqual(['subjectedToTorment']);
  });
});

describe('ImprisonAttr', () => {
  test('seals the user\'s moves when a foe shares one', () => {
    const s = setup();
    expect(run(s, 'Imprison', new ImprisonAttr())).toBe(true);
    expect(s.user.hasTag(VOLATILE.IMPRISON)).toBe(true);
    expect(keys(s.ctx)).toEqual(['sealedMoves']);
    expect(run(s, 'Imprison', new ImprisonAttr())).toBe(false);
  });

  test('fails when no foe shares a move', () => {
    const s = setup({ user: { moveIds: [999] } });
    expect(run(s, 'Imprison', new ImprisonAttr())).toBe(false);
  });

  test('checks every foe in doubles', () => {
    const s = setup({ user: { moveIds: [999] }, extra: [{ index: 3, moveIds: [999] }] });
    expect(run(s, 'Imprison', new ImprisonAttr())).toBe(true);
  });
});

describe('SpiteAttr', () => {
  test('takes 2–5 PP from the last move', () => {
    const s = setup({ rng: [1], target: { lastMoveId: GROWL } });
    expect(run(s, 'Spite', new SpiteAttr())).toBe(true);
    expect(s.target.moveSlots[1].pp).toBe(7);
    expect(s.ctx.messages[0]).toEqual({ key: 'spite', params: { pokemon: s.target, move: GROWL, count: 3 } });
  });

  test('takes no more PP than the move has', () => {
    const s = setup({ rng: [3], target: { lastMoveId: TACKLE, moveSlots: [{ id: TACKLE, pp: 2 }] } });
    run(s, 'Spite', new SpiteAttr());
    expect(s.target.moveSlots[0].pp).toBe(0);
    expect(s.ctx.messages[0].params.count).toBe(2);
  });

  test('Gen 3 fails at 1 PP; Gen 2 does not', () => {
    const one = { lastMoveId: TACKLE, moveSlots: [{ id: TACKLE, pp: 1 }] };
    expect(run(setup({ target: one }), 'Spite', new SpiteAttr())).toBe(false);
    expect(run(setup({ generation: 2, rng: [0], target: { ...one, moveSlots: [{ id: TACKLE, pp: 1 }] } }), 'Spite', new SpiteAttr())).toBe(true);
  });

  test('fails without a last move', () => {
    expect(run(setup(), 'Spite', new SpiteAttr())).toBe(false);
  });
});

describe('GrudgeAttr', () => {
  test('sets GRUDGE on the user once', () => {
    const s = setup();
    expect(run(s, 'Grudge', new GrudgeAttr())).toBe(true);
    expect(s.user.hasTag(VOLATILE.GRUDGE)).toBe(true);
    expect(run(s, 'Grudge', new GrudgeAttr())).toBe(false);
    expect(keys(s.ctx)).toEqual(['wantsGrudge']);
  });
});

describe('getEffectAttrs (restrictions)', () => {
  test.each([
    ['Disable', 1, DisableAttr], ['Disable', 3, DisableAttr], ['Encore', 2, EncoreAttr],
    ['Taunt', 3, TauntAttr], ['Torment', 3, TormentAttr], ['Imprison', 3, ImprisonAttr],
    ['Spite', 2, SpiteAttr], ['Grudge', 3, GrudgeAttr],
  ])('%s (Gen %p) maps to its attr', (name, gen, Attr) => {
    const attrs = getEffectAttrs(getMoveDef(name, gen), gen);
    expect(attrs.some(a => a instanceof Attr)).toBe(true);
  });
});
