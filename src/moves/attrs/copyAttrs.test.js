import FakeBattleContext from '../../mechanics/testing/FakeBattleContext.js';
import { getMoveDef } from '../moveDefs.js';
import { VOLATILE } from '../../volatile.js';
import { applyMoveAttrs } from './index.js';

const id = (name, gen = 3) => getMoveDef(name, gen).id;

function setup({ generation = 3, rng = [], user = {}, target = {} } = {}) {
  const ctx = new FakeBattleContext({ generation, rng });
  return { ctx, user: ctx.addBattler({ index: 0, ...user }), target: ctx.addBattler({ index: 1, ...target }) };
}
/** Run `name`'s hit attrs from move slot `moveIndex`; returns whether it worked. */
const use = (s, name, moveIndex = 0) => {
  const move = getMoveDef(name, s.ctx.generation);
  return applyMoveAttrs('hit', { ctx: s.ctx, user: s.user, target: s.target, move, moveIndex, state: {} }, move.attrs);
};
const keys = s => s.ctx.messages.map(m => m.key);

describe('copy attrs: mapping', () => {
  test.each(['Mimic', 'Sketch', 'Transform', 'Role Play', 'Skill Swap'])('%s runs on the hit trigger', name => {
    const attrs = getMoveDef(name, 3).attrs;
    expect(attrs).toHaveLength(1);
    expect(attrs[0].runsOn('hit')).toBe(true);
    expect(attrs[0].blockedBySubstitute).toBe(false);
  });
});

describe('MimicAttr', () => {
  test("Gen 3: copies the target's last move into Mimic's slot with min(PP, 5)", () => {
    const s = setup({ user: { moveIds: [id('Tackle'), id('Mimic')] }, target: { lastMoveId: id('Thunderbolt') } });
    expect(use(s, 'Mimic', 1)).toBe(true);
    expect(s.user.moveSlots[1]).toEqual(expect.objectContaining({ id: id('Thunderbolt'), pp: 5 }));
    expect(s.ctx.log).toContainEqual(['setMoveSlot', 0, 1, id('Thunderbolt'), 5, false]);
    expect(keys(s)).toEqual(['learnedMove']);
  });

  test('Gen 3: a 5-PP move gets 5 PP', () => {
    const s = setup({ user: { moveIds: [id('Mimic')] }, target: { lastMoveId: id('Hyper Beam') } });
    use(s, 'Mimic');
    expect(s.user.moveSlots[0].pp).toBe(5);
    const s2 = setup({ user: { moveIds: [id('Mimic')] }, target: { lastMoveId: id('Sky Attack') } });
    use(s2, 'Mimic');
    expect(s2.user.moveSlots[0].pp).toBe(5);
  });

  test.each([
    ['no last move', null],
    ['Struggle', 'Struggle'],
    ['Metronome', 'Metronome'],
    ['Sketch', 'Sketch'],
    ['Mimic', 'Mimic'],
  ])('Gen 3 fails on %s', (_, last) => {
    const s = setup({ user: { moveIds: [id('Mimic')] }, target: { lastMoveId: last ? id(last) : null } });
    expect(use(s, 'Mimic')).toBe(false);
  });

  test('fails when the user already knows the move', () => {
    const s = setup({ user: { moveIds: [id('Mimic'), id('Tackle')] }, target: { lastMoveId: id('Tackle') } });
    expect(use(s, 'Mimic')).toBe(false);
  });

  test('Gen 3 fails while the user is transformed', () => {
    const s = setup({ user: { moveIds: [id('Mimic')], tags: { [VOLATILE.TRANSFORMED]: {} } }, target: { lastMoveId: id('Tackle') } });
    expect(use(s, 'Mimic')).toBe(false);
  });

  test('Gen 2: 5 PP, and Metronome can be copied', () => {
    const s = setup({ generation: 2, user: { moveIds: [id('Mimic', 2)] }, target: { lastMoveId: id('Metronome', 2) } });
    expect(use(s, 'Mimic')).toBe(true);
    expect(s.user.moveSlots[0]).toEqual(expect.objectContaining({ id: id('Metronome', 2), pp: 5 }));
  });

  test("Gen 1: a random move from the target's moveset; the slot keeps Mimic's PP", () => {
    const s = setup({
      generation: 1, rng: [1],
      user: { moveSlots: [{ id: id('Mimic', 1), pp: 7 }] },
      target: { moveIds: [id('Tackle', 1), id('Thunderbolt', 1)] },
    });
    expect(use(s, 'Mimic')).toBe(true);
    expect(s.user.moveSlots[0]).toEqual(expect.objectContaining({ id: id('Thunderbolt', 1), pp: 7 }));
  });

  test('called by Sleep Talk: replaces the Mimic slot, not Sleep Talk', () => {
    const s = setup({ user: { moveIds: [id('Sleep Talk'), id('Mimic')] }, target: { lastMoveId: id('Tackle') } });
    use(s, 'Mimic', 0);
    expect(s.user.moveIds).toEqual([id('Sleep Talk'), id('Tackle')]);
  });
});

describe('SketchAttr', () => {
  test("copies the target's last move for good, with full PP", () => {
    const s = setup({ user: { moveIds: [id('Sketch')] }, target: { lastMoveId: id('Spore') } });
    expect(use(s, 'Sketch')).toBe(true);
    expect(s.ctx.log).toContainEqual(['setMoveSlot', 0, 0, id('Spore'), 15, true]);
    expect(keys(s)).toEqual(['sketchedMove']);
  });

  test.each([['no last move', null], ['Struggle', 'Struggle'], ['Sketch', 'Sketch']])('fails on %s', (_, last) => {
    const s = setup({ user: { moveIds: [id('Sketch')] }, target: { lastMoveId: last ? id(last) : null } });
    expect(use(s, 'Sketch')).toBe(false);
  });

  test('fails when the user knows the move; other Sketch slots do not count', () => {
    const known = setup({ user: { moveIds: [id('Sketch'), id('Spore')] }, target: { lastMoveId: id('Spore') } });
    expect(use(known, 'Sketch')).toBe(false);
  });

  test('Gen 3 fails when the user is transformed; Gen 2 when the target is', () => {
    const tf = { tags: { [VOLATILE.TRANSFORMED]: {} } };
    expect(use(setup({ user: { moveIds: [id('Sketch')], ...tf }, target: { lastMoveId: id('Spore') } }), 'Sketch')).toBe(false);
    expect(use(setup({ user: { moveIds: [id('Sketch')] }, target: { lastMoveId: id('Spore'), ...tf } }), 'Sketch')).toBe(true);
    expect(use(setup({ generation: 2, user: { moveIds: [id('Sketch', 2)] }, target: { lastMoveId: id('Spore', 2), ...tf } }), 'Sketch')).toBe(false);
  });
});

describe('TransformAttr', () => {
  test('copies the target with min(PP, 5) moves (Gen 3)', () => {
    const s = setup({
      user: { species: 'DITTO', moveIds: [id('Transform')], ability: 'LIMBER' },
      target: { species: 'MEW', types: ['PSYCHIC'], ability: 'SYNCHRONIZE', moveIds: [id('Psychic'), id('Sky Attack')], stats: { attack: 200 }, stages: { attack: 2 } },
    });
    expect(use(s, 'Transform')).toBe(true);
    expect(s.user.species).toBe('MEW');
    expect(s.user.types).toEqual(['PSYCHIC']);
    expect(s.user.ability).toBe('SYNCHRONIZE');
    expect(s.user.stats.attack).toBe(200);
    expect(s.user.stages.attack).toBe(2);
    expect(s.user.moveSlots.map(m => [m.id, m.pp])).toEqual([[id('Psychic'), 5], [id('Sky Attack'), 5]]);
    expect(s.user.hasTag(VOLATILE.TRANSFORMED)).toBe(true);
    expect(s.ctx.messages).toEqual([{ key: 'transformedInto', params: { pokemon: s.user, species: 'MEW' } }]);
  });

  test('fails on an already transformed target (Gen 2+), not in Gen 1', () => {
    const tf = { tags: { [VOLATILE.TRANSFORMED]: {} }, moveIds: [1] };
    expect(use(setup({ target: tf }), 'Transform')).toBe(false);
    expect(use(setup({ generation: 2, target: tf }), 'Transform')).toBe(false);
    expect(use(setup({ generation: 1, target: tf }), 'Transform')).toBe(true);
  });

  test('Gen 1/2 copied moves have 5 PP', () => {
    const s = setup({ generation: 1, target: { moveIds: [id('Hyper Beam', 1)] } });
    use(s, 'Transform');
    expect(s.user.moveSlots[0].pp).toBe(5);
  });
});

describe('RolePlayAttr / SkillSwapAttr', () => {
  test("Role Play copies the target's ability", () => {
    const s = setup({ user: { ability: 'SYNCHRONIZE' }, target: { ability: 'INTIMIDATE' } });
    expect(use(s, 'Role Play')).toBe(true);
    expect(s.user.ability).toBe('INTIMIDATE');
    expect(s.target.ability).toBe('INTIMIDATE');
    expect(keys(s)).toEqual(['copiedAbility']);
  });

  test.each([[null], ['WONDER_GUARD']])('Role Play fails on a target ability of %s', ability => {
    expect(use(setup({ target: { ability } }), 'Role Play')).toBe(false);
  });

  test('Skill Swap swaps the abilities', () => {
    const s = setup({ user: { ability: 'SYNCHRONIZE' }, target: { ability: 'INTIMIDATE' } });
    expect(use(s, 'Skill Swap')).toBe(true);
    expect(s.user.ability).toBe('INTIMIDATE');
    expect(s.target.ability).toBe('SYNCHRONIZE');
    expect(keys(s)).toEqual(['swappedAbilities']);
  });

  test('Skill Swap fails with Wonder Guard on either side or no abilities at all', () => {
    expect(use(setup({ user: { ability: 'WONDER_GUARD' }, target: { ability: 'INTIMIDATE' } }), 'Skill Swap')).toBe(false);
    expect(use(setup({ user: { ability: 'LIMBER' }, target: { ability: 'WONDER_GUARD' } }), 'Skill Swap')).toBe(false);
    expect(use(setup({ user: { ability: null }, target: { ability: null } }), 'Skill Swap')).toBe(false);
    expect(use(setup({ user: { ability: null }, target: { ability: 'INTIMIDATE' } }), 'Skill Swap')).toBe(true);
  });
});
