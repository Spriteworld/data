/**
 * Gen 4 / 5 abilities in the accuracy, crit and turn-order formulas (accuracy.js, crit.js, turnOrder.js).
 */
import { getHitChance } from './accuracy.js';
import { getCritChance } from './crit.js';
import { getEffectiveSpeed, goesFirst, orderActions, abilityPriority } from './turnOrder.js';
import { withFeatures } from './features.js';

const hit = (p, gen = 3) => getHitChance({ accuracy: 100, moveType: 'NORMAL', ...p }, gen);

describe('getHitChance: abilities', () => {
  test('No Guard on either side never misses', () => {
    expect(hit({ attackerAbility: 'NO_GUARD', evaStage: 6 }).alwaysHit).toBe(true);
    expect(hit({ defenderAbility: 'NO_GUARD', accuracy: 30 }).alwaysHit).toBe(true);
  });

  test.each([
    ['Snow Cloak ×0.8 in hail', { defenderAbility: 'SNOW_CLOAK', weather: 'HAIL' }, 80],
    ['Snow Cloak outside hail', { defenderAbility: 'SNOW_CLOAK' }, 100],
    ['Tangled Feet ×0.5 while confused', { defenderAbility: 'TANGLED_FEET', defenderConfused: true }, 50],
    ['Tangled Feet when not confused', { defenderAbility: 'TANGLED_FEET' }, 100],
    ['Victory Star ×1.1', { attackerAbility: 'VICTORY_STAR' }, 110],
    ['an ally\'s Victory Star ×1.1', { attackerAllyAbilities: ['VICTORY_STAR'] }, 110],
    ['Wonder Skin: a status move is 50% accurate', { defenderAbility: 'WONDER_SKIN', moveCategory: 'STATUS' }, 50],
    ['Wonder Skin ignores damaging moves', { defenderAbility: 'WONDER_SKIN', moveCategory: 'PHYSICAL' }, 100],
    ['Mold Breaker ignores Wonder Skin', { attackerAbility: 'MOLD_BREAKER', defenderAbility: 'WONDER_SKIN', moveCategory: 'STATUS' }, 100],
    ['Mold Breaker ignores Sand Veil', { attackerAbility: 'MOLD_BREAKER', defenderAbility: 'SAND_VEIL', weather: 'SANDSTORM' }, 100],
    ['Unaware ignores the attacker\'s accuracy stage', { defenderAbility: 'UNAWARE', accStage: 2 }, 100],
    ['the attacker\'s Unaware ignores evasion', { attackerAbility: 'UNAWARE', evaStage: 3 }, 100],
  ])('%s', (_, p, threshold) => {
    expect(hit(p).threshold).toBe(threshold);
  });

  test('Simple doubles the stage read up to abilityGen 4', () => {
    const plus2 = hit({ accStage: 2 }).threshold;
    expect(hit({ attackerAbility: 'SIMPLE', accStage: 1 }).threshold).toBe(plus2);
    expect(hit({ attackerAbility: 'SIMPLE', accStage: 1 }, withFeatures(3, { abilityGen: 5 })).threshold)
      .toBe(hit({ accStage: 1 }).threshold);
  });
});

describe('getCritChance: abilities', () => {
  test('Super Luck adds a stage', () => {
    expect(getCritChance({ power: 80, attackerAbility: 'SUPER_LUCK' }, 3)).toMatchObject({ stage: 1, outOf: 8 });
    expect(getCritChance({ power: 80, highCrit: 1, attackerAbility: 'SUPER_LUCK' }, 4)).toMatchObject({ stage: 2, outOf: 4 });
  });

  test('Mold Breaker ignores Battle Armor and Shell Armor', () => {
    expect(getCritChance({ power: 80, defenderAbility: 'SHELL_ARMOR' }, 3).threshold).toBe(0);
    expect(getCritChance({ power: 80, attackerAbility: 'MOLD_BREAKER', defenderAbility: 'SHELL_ARMOR' }, 3).threshold).toBe(1);
  });
});

describe('getEffectiveSpeed: abilities', () => {
  const speed = (b, field = {}, gen = 3) => getEffectiveSpeed({ speed: 100, ...b }, gen, field);
  test.each([
    ['Sand Rush ×2 in sandstorm', { ability: 'SAND_RUSH' }, { weather: 'SANDSTORM' }, 200],
    ['Sand Rush outside sandstorm', { ability: 'SAND_RUSH' }, {}, 100],
    ['Unburden ×2 once the item is gone', { ability: 'UNBURDEN', unburden: true }, {}, 200],
    ['Unburden before', { ability: 'UNBURDEN' }, {}, 100],
    ['Quick Feet ×1.5 while statused, ignoring paralysis', { ability: 'QUICK_FEET', status: 'PARALYZED' }, {}, 150],
    ['paralysis without Quick Feet', { status: 'PARALYZED' }, {}, 25],
    ['Slow Start halves Speed while it runs', { ability: 'SLOW_START', slowStart: true }, {}, 50],
    ['Simple doubles the Speed stage (abilityGen 3)', { ability: 'SIMPLE', speedStage: 1 }, {}, 200],
  ])('%s', (_, b, field, expected) => {
    expect(speed(b, field)).toBe(expected);
  });

  test('Simple reads the stage as stored from abilityGen 5', () => {
    expect(speed({ ability: 'SIMPLE', speedStage: 1 }, {}, 5)).toBe(150);
  });
});

describe('turn order: Prankster and Stall', () => {
  const rng = { int: () => 0 };
  test('abilityPriority: Prankster +1 for status moves only', () => {
    expect(abilityPriority('PRANKSTER', { category: 'STATUS' })).toBe(1);
    expect(abilityPriority(['BLAZE', 'PRANKSTER'], { category: 'STATUS' })).toBe(1);
    expect(abilityPriority('PRANKSTER', { category: 'PHYSICAL' })).toBe(0);
    expect(abilityPriority('BLAZE', { category: 'STATUS' })).toBe(0);
  });

  test('a `last` action (Stall) goes after the rest of its bracket, Quick Claw too', () => {
    const stall = { id: 'stall', priority: 0, speed: 500, last: true };
    const slow = { id: 'slow', priority: 0, speed: 1 };
    const claw = { id: 'claw', priority: 0, speed: 1, quickClaw: true, last: true };
    expect(goesFirst(slow, stall, rng)).toBe(true);
    expect(orderActions([stall, slow], rng).map(a => a.id)).toEqual(['slow', 'stall']);
    expect(orderActions([claw, stall], rng).map(a => a.id)).toEqual(['claw', 'stall']);
    expect(goesFirst({ ...stall, priority: 1 }, slow, rng)).toBe(true);
  });
});
