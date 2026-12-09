import { withFeatures } from './features.js';
import { residualDamage, rollSleepTurns, rollConfusionSelfHit, isStatusImmuneByType } from './status.js';
import { getEffectiveSpeed } from './turnOrder.js';
import { getCritChance } from './crit.js';
import { getHitChance } from './accuracy.js';
import { getTypeEffectiveness } from './typeMultipliers.js';
import { rollEscape } from './escape.js';
import { gen2BallRate, gen2FinalCatchRate } from './catch.js';
import FakeRng from './testing/FakeRng.js';
import { WeatherOnSwitchInAbAttr } from '../abilities/attrs/switchInAttrs.js';
import MultiHitAttr from '../moves/attrs/MultiHitAttr.js';
import { maxSpikesLayers } from '../moves/attrs/fieldAttrs.js';
import { calcMoveDamage } from '../pokemon/utilities/calcDamage';

/** The useModern* and faithfulBugs* battle features (battle-pr docs/BattleFeatures.md). */

const on = (gen, key) => withFeatures(gen, { [key]: true });
const off = (gen, key) => withFeatures(gen, { [key]: false });

describe('useModern* features', () => {
  test('useModernBurnDamage: 1/16 instead of 1/8, either way round', () => {
    expect(residualDamage('BURN', 160, 3)).toBe(20);
    expect(residualDamage('BURN', 160, on(3, 'useModernBurnDamage'))).toBe(10);
    expect(residualDamage('BURN', 160, 7)).toBe(10);
    expect(residualDamage('BURN', 160, off(7, 'useModernBurnDamage'))).toBe(20);
    expect(residualDamage('POISON', 160, on(3, 'useModernBurnDamage'))).toBe(20);
  });

  test('useModernParalysisSpeed: halves instead of quartering, Gen 2 too', () => {
    const b = { speed: 100, status: 'PARALYZE' };
    expect(getEffectiveSpeed(b, 3)).toBe(25);
    expect(getEffectiveSpeed(b, on(3, 'useModernParalysisSpeed'))).toBe(50);
    expect(getEffectiveSpeed(b, on(2, 'useModernParalysisSpeed'))).toBe(50);
    expect(getEffectiveSpeed(b, off(7, 'useModernParalysisSpeed'))).toBe(25);
  });

  test('useModernSleepTurns: 1–3 in any gen; off from Gen 5 on gives Gen 4\'s 1–4', () => {
    const max = () => ({ int: n => n - 1 });
    expect(rollSleepTurns(max(), 3)).toBe(5);
    expect(rollSleepTurns(max(), on(3, 'useModernSleepTurns'))).toBe(3);
    expect(rollSleepTurns(max(), on(1, 'useModernSleepTurns'))).toBe(3);
    expect(rollSleepTurns(max(), 5)).toBe(3);
    expect(rollSleepTurns(max(), off(5, 'useModernSleepTurns'))).toBe(4);
  });

  test('useModernConfusionSelfHit: 1/3 instead of 1/2', () => {
    const rng = () => ({ int: n => (n === 3 ? 0 : n - 1) }); // hits on the 1/3 roll, misses the 1/2 one
    expect(rollConfusionSelfHit(rng(), 3)).toBe(false);
    expect(rollConfusionSelfHit(rng(), on(3, 'useModernConfusionSelfHit'))).toBe(true);
    expect(rollConfusionSelfHit(rng(), on(2, 'useModernConfusionSelfHit'))).toBe(true);
    expect(rollConfusionSelfHit(rng(), off(7, 'useModernConfusionSelfHit'))).toBe(false);
  });

  test('useModernAbilityWeather: Drought lasts 5 turns instead of until replaced', () => {
    const attr = new WeatherOnSwitchInAbAttr('SUN', 'abilityIntensifiedSun');
    expect(attr.turns({ generation: 3 })).toBeNull();
    expect(attr.turns({ generation: 3, rules: on(3, 'useModernAbilityWeather') })).toBe(5);
    expect(attr.turns({ generation: 6 })).toBe(5);
    expect(attr.turns({ generation: 6, rules: off(6, 'useModernAbilityWeather') })).toBeNull();
  });

  test('useModernMultiHitOdds: 35/35/15/15 instead of 3/8 3/8 1/8 1/8', () => {
    // rng: Random() & 3 gives 2 (so a second roll, 2 again → 4 hits); the 1-in-20 roll gives 10 (3 hits).
    const hits = generation => {
      const p = { ctx: { generation, rng: { int: n => (n === 4 ? 2 : 10) } } };
      new MultiHitAttr('2-5').apply(p);
      return p.hitCount;
    };
    expect(hits(3)).toBe(4);
    expect(hits(on(3, 'useModernMultiHitOdds'))).toBe(3);
    expect(hits(5)).toBe(3);
    expect(hits(off(5, 'useModernMultiHitOdds'))).toBe(4);
  });

  test('useModernSpikes: 3 layers instead of 1', () => {
    expect([maxSpikesLayers(2), maxSpikesLayers(3)]).toEqual([1, 3]);
    expect(maxSpikesLayers(on(2, 'useModernSpikes'))).toBe(3);
    expect(maxSpikesLayers(off(4, 'useModernSpikes'))).toBe(1);
  });
});

describe('faithfulBugsGen1', () => {
  const fixed = withFeatures(1, { faithfulBugsGen1: false });
  const bugged3 = on(3, 'faithfulBugsGen1');

  test('Focus Energy: quarters the chance with the bug, ×4 without (also gen1 crits in Gen 3)', () => {
    const p = { baseSpeed: 100, power: 80, focusEnergy: true };
    expect(getCritChance(p, 1).threshold).toBe(12);
    expect(getCritChance(p, fixed).threshold).toBe(100);
    expect(getCritChance(p, withFeatures(3, { critStages: 'gen1' })).threshold).toBe(100);
  });

  test('100% moves: miss 1 in 256 with the bug, always hit without', () => {
    expect(getHitChance({ accuracy: 100 }, 1).alwaysHit).toBe(false);
    expect(getHitChance({ accuracy: 100 }, fixed).alwaysHit).toBe(true);
    expect(getHitChance({ accuracy: 90 }, fixed).alwaysHit).toBe(false);
  });

  test('Ghost on Psychic: ×0 with the bug in any chart, ×2 without', () => {
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], 1)).toBe(0);
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], fixed)).toBe(2);
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], bugged3)).toBe(0);
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], on(7, 'faithfulBugsGen1'))).toBe(0);
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], 3)).toBe(2);
  });

  test('a secondary effect can\'t hit a target sharing the move\'s type: only with the bug', () => {
    const opts = { moveType: 'NORMAL' };
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], 1, opts)).toBe(true);
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], fixed, opts)).toBe(false);
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], bugged3, opts)).toBe(true);
  });

  test('Reflect past 1023 Defense: wraps to a byte with the bug, caps at 255 without', () => {
    const input = {
      level: 50, power: 80, moveType: 'NORMAL', field: { reflect: true },
      attacker: { types: ['NORMAL'], hp: 100, maxHp: 100, stats: { attack: 100, defense: 100, special: 100 } },
      defender: { types: ['WATER'], hp: 100, maxHp: 100, stats: { attack: 100, defense: 520, special: 100 } },
    };
    expect(calcMoveDamage(input, 1).damage).toBe(333);
    expect(calcMoveDamage(input, fixed).damage).toBeLessThan(12);
  });
});

describe('Gen 1/2 escape overflow (either bug feature)', () => {
  const p = { playerSpeed: 10, enemySpeed: 1024 };
  test('(1024/4) % 256 = 0 is a free escape with the bug; without, 10·32/256 = 1 fails a high roll', () => {
    expect(rollEscape(p, new FakeRng([255]), 2)).toBe(true);
    expect(rollEscape(p, new FakeRng([255]), withFeatures(1, { faithfulBugsGen1: false }))).toBe(false);
    expect(rollEscape(p, new FakeRng([255]), withFeatures(2, { faithfulBugsGen2: false }))).toBe(false);
  });
});

describe('faithfulBugsGen2', () => {
  const fixed = withFeatures(2, { faithfulBugsGen2: false });

  test('catch: burn / poison / paralysis add 5 without the bug', () => {
    const p = { catchRate: 45, ball: 'poke_ball', hp: 50, maxHp: 100 }; // final rate 30
    expect(gen2FinalCatchRate({ ...p, status: 'PARALYSIS' })).toBe(30);
    expect(gen2FinalCatchRate({ ...p, status: 'PARALYSIS' }, fixed)).toBe(35);
    expect(gen2FinalCatchRate({ ...p, status: 'SLEEP' }, fixed)).toBe(40);
    expect(gen2FinalCatchRate(p, fixed)).toBe(30);
  });

  test('Moon Ball ×4 for Moon Stone evolvers and Love Ball ×8 for the opposite gender, without the bug', () => {
    expect(gen2BallRate(45, 'moon_ball', { species: 35 })).toBe(45);
    expect(gen2BallRate(45, 'moon_ball', { species: 35 }, fixed)).toBe(180);
    expect(gen2BallRate(45, 'moon_ball', { species: 25 }, fixed)).toBe(45);
    const love = { species: 29, playerSpecies: 29 };
    expect(gen2BallRate(30, 'love_ball', { ...love, gender: 'FEMALE', playerGender: 'MALE' }, fixed)).toBe(240);
    expect(gen2BallRate(30, 'love_ball', { ...love, gender: 'FEMALE', playerGender: 'FEMALE' }, fixed)).toBe(30);
  });

  test('Foresight: skips the attacker\'s accuracy stage too with the bug; without, only evasion', () => {
    const p = { accuracy: 70, accStage: -6, evaStage: 2, foresight: true }; // 70% → 178/256
    expect(getHitChance(p, 2).threshold).toBe(178);
    expect(getHitChance(p, fixed).threshold).toBe(getHitChance({ ...p, foresight: false, evaStage: 0 }, 2).threshold);
    expect(getHitChance(p, fixed).threshold).toBeLessThan(178);
  });
});
