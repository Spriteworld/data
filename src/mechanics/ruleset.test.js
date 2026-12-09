import { defaultRuleset, resolveRuleset, rulesetRefusal, ALL_FORMATS } from './ruleset.js';
import { GEN_3 } from '../pokedex/generations.js';

describe('defaultRuleset', () => {
  test('the formats each generation\'s games have', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9].map(g => defaultRuleset(g).formats)).toEqual([
      ['single'], ['single'], ['single', 'double'], ['single', 'double'], ['single', 'double', 'triple'],
      ['single', 'double', 'triple', 'horde'], ['single', 'double'], ['single', 'double'], ['single', 'double'],
    ]);
  });

  test('hordes and raids are wild only; every format has a type list', () => {
    const r = defaultRuleset(3);
    expect(Object.keys(r.formatTypes)).toEqual(ALL_FORMATS);
    expect(r.formatTypes.horde).toEqual(['wild']);
    expect(r.formatTypes.raid).toEqual(['wild']);
    expect(r.formatTypes.triple).toEqual(['wild', 'trainer']);
  });

  test('per-format defaults', () => {
    expect(defaultRuleset(GEN_3)).toMatchObject({ options: {}, horde: { catchWhenOneLeft: true }, boss: { actionsPerTurn: 1 } });
    expect(defaultRuleset(GEN_3).raid).toEqual({ canRun: false, turnLimit: null, faintLimit: null, reviveAfter: null, catchOnWin: true });
    expect(resolveRuleset(3, { raid: { turnLimit: 10, reviveAfter: 0, faintLimit: null } }).raid)
      .toEqual({ canRun: false, turnLimit: 10, faintLimit: null, reviveAfter: 0, catchOnWin: true });
  });
});

describe('resolveRuleset', () => {
  test('no overrides gives the generation\'s defaults, frozen', () => {
    const r = resolveRuleset(3);
    expect(r).toEqual(defaultRuleset(3));
    expect(Object.isFrozen(r) && Object.isFrozen(r.formats) && Object.isFrozen(r.formatTypes.single)).toBe(true);
    expect(resolveRuleset(3, null)).toEqual(defaultRuleset(3));
  });

  test('formats replaces the list; formatTypes replaces the named formats\' lists; blocks merge', () => {
    const r = resolveRuleset(1, {
      formats: ['single', 'horde', 'boss', 'boss'],
      formatTypes: { boss: ['wild'], horde: ['wild', 'trainer'] },
      boss: { actionsPerTurn: 2 },
      options: { maxTurns: 50, extras: { passives: true } },
    });
    expect(r.formats).toEqual(['single', 'horde', 'boss']);
    expect(r.formatTypes).toMatchObject({ boss: ['wild'], horde: ['wild', 'trainer'], raid: ['wild'] });
    expect(r.boss).toEqual({ actionsPerTurn: 2 });
    expect(r.horde).toEqual({ catchWhenOneLeft: true });
    expect(r.options).toEqual({ maxTurns: 50, extras: { passives: true } });
  });

  test.each([
    [{ format: ['single'] }, /Unknown battle ruleset key "format"/],
    [{ formats: [] }, /non-empty list/],
    [{ formats: ['rotation'] }, /unknown format "rotation"/],
    [{ formatTypes: { rotation: ['wild'] } }, /unknown format "rotation"/],
    [{ formatTypes: { horde: ['link'] } }, /formatTypes.horde must be a list of battle types/],
    [{ options: [] }, /options must be an object/],
    [{ options: { extras: true } }, /extras must be an object/],
    [{ horde: { catchWhenOneleft: false } }, /Unknown battle ruleset setting "horde.catchWhenOneleft"/],
    [{ horde: { catchWhenOneLeft: 'no' } }, /horde.catchWhenOneLeft must be true or false/],
    [{ boss: { actionsPerTurn: 0 } }, /boss.actionsPerTurn must be a whole number of 1 or more/],
    [{ raid: { turnLimit: 0 } }, /raid.turnLimit must be a whole number of 1 or more or null/],
    [{ raid: { reviveAfter: -1 } }, /raid.reviveAfter must be a whole number of 0 or more or null/],
    [{ raid: { canRun: 1 } }, /raid.canRun must be true or false/],
    [{ raid: { revive: 1 } }, /Unknown battle ruleset setting "raid.revive"/],
    ['triple', /must be an object/],
  ])('throws on %j', (overrides, message) => {
    expect(() => resolveRuleset(3, overrides)).toThrow(message);
  });
});

describe('rulesetRefusal', () => {
  test('a format the ruleset doesn\'t list, or a battle type it doesn\'t allow for the format', () => {
    const r = resolveRuleset(3, { formats: ['single', 'horde'] });
    expect(rulesetRefusal(r, 'single', 'trainer')).toBeNull();
    expect(rulesetRefusal(r, 'horde', 'wild')).toBeNull();
    expect(rulesetRefusal(r, 'double', 'wild')).toBe("The battle ruleset doesn't allow double battles (allowed: single, horde)");
    expect(rulesetRefusal(r, 'horde', 'trainer')).toBe("A horde battle can't be a trainer battle");
  });
});
