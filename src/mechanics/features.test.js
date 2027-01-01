import { BATTLE_FEATURES, defaultFeatures, resolveFeatures, withFeatures, feature, featureAccepts } from './features.js';
import { getMoveDef } from '../moves/moveDefs.js';
import { getBattleSpecies } from '../pokedex/battleSpecies.js';
import { getTypeEffectiveness } from './typeMultipliers.js';
import { getCritChance, critMultiplier } from './crit.js';
import { hasCriticalCapture } from './catch.js';
import { GEN_3 } from '../pokedex/generations.js';

describe('resolveFeatures', () => {
  test('defaults follow the generation', () => {
    expect(defaultFeatures(3)).toMatchObject({
      physicalSpecialSplit: false, useModernCritMultiplier: false, critStages: 'gen3', useModernSpreadMultiplier: false,
      typeChart: 'gen2', abilities: true, heldItems: true, retargetFaintedTargets: true,
      criticalCapture: false, catchExp: false, struggleNeverMisses: false, useModernScaledExp: false, useModernExpSplit: false, legendsStatus: false,
    });
    expect(defaultFeatures(7)).toMatchObject({
      physicalSpecialSplit: true, useModernCritMultiplier: true, critStages: 'gen7', useModernSpreadMultiplier: true,
      typeChart: 'modern', criticalCapture: true, catchExp: true, struggleNeverMisses: true, useModernScaledExp: true, useModernExpSplit: true, legendsStatus: false,
    });
    expect(defaultFeatures(1)).toMatchObject({ abilities: false, heldItems: false });
  });

  test('every feature has a default among its values', () => {
    for (const [key, f] of Object.entries(BATTLE_FEATURES)) {
      for (let gen = 1; gen <= 9; gen++) expect([key, featureAccepts(f, f.default(gen))]).toEqual([key, true]);
    }
  });

  test('overrides replace defaults; null and undefined are ignored', () => {
    const f = resolveFeatures(3, { useModernCritMultiplier: true, abilities: undefined, heldItems: null });
    expect(f).toMatchObject({ useModernCritMultiplier: true, abilities: true, heldItems: true });
    expect(Object.isFrozen(f)).toBe(true);
  });

  test('rejects unknown features and bad values', () => {
    expect(() => resolveFeatures(3, { fairy: true })).toThrow('Unknown battle feature "fairy"');
    expect(() => resolveFeatures(3, { useModernCritMultiplier: 1.5 })).toThrow("useModernCritMultiplier can't be 1.5");
    expect(() => resolveFeatures(3, [])).toThrow('must be an object');
  });

  test('a number feature takes a number in its range', () => {
    expect(resolveFeatures(3, { expMultiplier: 1.5 }).expMultiplier).toBe(1.5);
    expect(resolveFeatures(3, { expMultiplier: 0 }).expMultiplier).toBe(0);
    expect(defaultFeatures(3).expMultiplier).toBe(1);
    expect(() => resolveFeatures(3, { expMultiplier: -1 })).toThrow("expMultiplier can't be -1 (a number from 0 to 100)");
    expect(() => resolveFeatures(3, { expMultiplier: '2' })).toThrow("expMultiplier can't be \"2\"");
  });

  test('any value works in any generation', () => {
    expect(resolveFeatures(2, { abilities: true }).abilities).toBe(true);
    expect(resolveFeatures(1, { typeChart: 'modern', heldItems: true, critStages: 'gen7' })).toMatchObject({ typeChart: 'modern', heldItems: true, critStages: 'gen7' });
    expect(resolveFeatures(6, { typeChart: 'gen2' }).typeChart).toBe('gen2');
    expect(resolveFeatures(5, { critStages: 'gen1' }).critStages).toBe('gen1');
  });

  test('critStages defaults: gen1, gen2, then the stage tables', () => {
    expect([1, 2, 3, 5, 6, 7, 9].map(g => defaultFeatures(g).critStages)).toEqual(['gen1', 'gen2', 'gen3', 'gen3', 'gen6', 'gen7', 'gen7']);
  });

  test('abilityGen defaults to the generation, 3 at the least', () => {
    expect([1, 2, 3, 4, 5, 9].map(g => defaultFeatures(g).abilityGen)).toEqual([3, 3, 3, 4, 5, 9]);
  });

  test('abilityGen takes a generation from 3 to 9', () => {
    expect(resolveFeatures(5, { abilityGen: 3 }).abilityGen).toBe(3);
    expect(() => resolveFeatures(3, { abilityGen: 2 })).toThrow('a whole number from 3 to 9');
    expect(() => resolveFeatures(3, { abilityGen: true })).toThrow('abilityGen');
    expect(() => resolveFeatures(3, { abilityGen: 4.5 })).toThrow('a whole number');
  });
});

describe('feature', () => {
  test('reads a withFeatures object, else the generation default', () => {
    expect(feature(withFeatures(3, { useModernCritMultiplier: true }), 'useModernCritMultiplier')).toBe(true);
    expect(feature(3, 'useModernCritMultiplier')).toBe(false);
    expect(feature(GEN_3, 'physicalSpecialSplit')).toBe(false);
    expect(feature(6, 'useModernCritMultiplier')).toBe(true);
  });
});

describe('features in data lookups', () => {
  const rules = withFeatures(3, { physicalSpecialSplit: true, typeChart: 'modern' });

  test('physicalSpecialSplit gives a move its own category', () => {
    expect(getMoveDef('SHADOW_BALL', 3).category).toBe('PHYSICAL');
    expect(getMoveDef('SHADOW_BALL', rules).category).toBe('SPECIAL');
    expect(getMoveDef('CRUNCH', rules).category).toBe('PHYSICAL');
    expect(getMoveDef('FIRE_PUNCH', withFeatures(4, { physicalSpecialSplit: false })).category).toBe('SPECIAL');
    // The plain generation's defs are unchanged (separate cache).
    expect(getMoveDef('SHADOW_BALL', 3).category).toBe('PHYSICAL');
  });

  test('the Fairy chart retypes moves and species before Gen 6', () => {
    expect(getMoveDef('CHARM', 3).type).toBe('NORMAL');
    expect(getMoveDef('CHARM', rules).type).toBe('FAIRY');
    expect(getMoveDef('SURF', rules).type).toBe('WATER');
    expect(getBattleSpecies('CLEFAIRY', { generation: 3 }).types).toEqual(['NORMAL']);
    expect(getBattleSpecies('CLEFAIRY', { generation: rules }).types).toEqual(['FAIRY']);
    expect(getBattleSpecies('GARDEVOIR', { generation: rules }).types).toEqual(['PSYCHIC', 'FAIRY']);
    expect(getBattleSpecies('SWAMPERT', { generation: rules }).types).toEqual(['WATER', 'GROUND']);
  });

  test('the Fairy chart works in Gen 1 too', () => {
    const gen1 = withFeatures(1, { typeChart: 'modern' });
    expect(getBattleSpecies('CLEFAIRY', { generation: gen1 }).types).toEqual(['FAIRY']);
    expect(getMoveDef('SING', gen1).type).toBe('NORMAL');
    expect(getTypeEffectiveness('DRAGON', ['FAIRY'], gen1)).toBe(0);
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], 1)).toBe(0); // Gen 1's own chart
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], gen1)).toBe(0); // the Gen 1 bug is its own feature
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], withFeatures(1, { typeChart: 'modern', faithfulBugsGen1: false }))).toBe(2);
  });

  test('the Gen 1 chart in Gen 3 and the Gen 2 chart in Gen 1', () => {
    const gen1In3 = withFeatures(3, { typeChart: 'gen1' });
    expect(getTypeEffectiveness('BUG', ['POISON'], 3)).toBe(0.5);
    expect(getTypeEffectiveness('BUG', ['POISON'], gen1In3)).toBe(2);
    expect(getTypeEffectiveness('ICE', ['FIRE'], gen1In3)).toBe(1);
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], gen1In3)).toBe(2); // the bug is faithfulBugsGen1
    const gen2In1 = withFeatures(1, { typeChart: 'gen2' });
    expect(getTypeEffectiveness('BUG', ['POISON'], 1)).toBe(2);
    expect(getTypeEffectiveness('BUG', ['POISON'], gen2In1)).toBe(0.5);
    expect(getTypeEffectiveness('FIGHTING', ['STEEL'], gen2In1)).toBe(2);
  });

  test('the gen2 chart in Gen 6+: pre-Fairy typings and the Gen 2–5 chart', () => {
    const classic = withFeatures(7, { typeChart: 'gen2' });
    expect(getMoveDef('CHARM', classic).type).toBe('NORMAL');
    expect(getMoveDef('MOONBLAST', classic).type).toBe('NORMAL'); // new in Gen 6
    expect(getBattleSpecies('SYLVEON', { generation: withFeatures(6, { typeChart: 'gen2' }) }).types).toEqual(['NORMAL']);
    expect(getTypeEffectiveness('GHOST', ['STEEL'], classic)).toBe(0.5);
    expect(getTypeEffectiveness('GHOST', ['STEEL'], 7)).toBe(1);
  });

  test('the Fairy chart changes type effectiveness', () => {
    expect(getTypeEffectiveness('DRAGON', ['FAIRY'], rules)).toBe(0);
    expect(getTypeEffectiveness('GHOST', ['STEEL'], 3)).toBe(0.5);
    expect(getTypeEffectiveness('GHOST', ['STEEL'], rules)).toBe(1);
    expect(getTypeEffectiveness('WATER', ['FIRE'], rules)).toBe(2);
  });

  test('crit features', () => {
    const r = withFeatures(3, { useModernCritMultiplier: true, critStages: 'gen7' });
    expect(critMultiplier(r)).toBe(1.5);
    expect(critMultiplier(3)).toBe(2);
    expect(getCritChance({ power: 40 }, r).outOf).toBe(24);
    expect(getCritChance({ power: 40 }, 3).outOf).toBe(16);
  });

  test('crit features in Gen 1–2', () => {
    expect(critMultiplier(1)).toBe(2);
    expect(critMultiplier(withFeatures(2, { useModernCritMultiplier: true }))).toBe(1.5);
    expect(critMultiplier(withFeatures(7, { useModernCritMultiplier: false }))).toBe(2);
    // Gen 3 stage table in Gen 1, and Gen 1's speed-based chance in Gen 3.
    expect(getCritChance({ power: 40, baseSpeed: 100 }, withFeatures(1, { critStages: 'gen3' })).outOf).toBe(16);
    expect(getCritChance({ power: 40, baseSpeed: 100 }, withFeatures(3, { critStages: 'gen1' })))
      .toEqual(getCritChance({ power: 40, baseSpeed: 100 }, 1));
  });

  test('Battle Armor reads the ability, not the generation', () => {
    expect(getCritChance({ power: 40, defenderAbility: 'BATTLE_ARMOR' }, 2).threshold).toBe(0);
  });

  test('trapAndWonderGuard is on in every generation', () => {
    for (let gen = 1; gen <= 9; gen++) expect(defaultFeatures(gen).trapAndWonderGuard).toBe(true);
  });

  test('criticalCapture', () => {
    expect(hasCriticalCapture(withFeatures(3, { criticalCapture: true }))).toBe(true);
    expect(hasCriticalCapture(3)).toBe(false);
    expect(hasCriticalCapture(withFeatures(1, { criticalCapture: true }))).toBe(true);
  });
});
