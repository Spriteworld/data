import { withFeatures } from './features.js';
import FakeRng from './testing/FakeRng.js';
import {
  ballKey, rollCatch, getCatchOdds, catchChanceGen1, criticalCaptureChance, hasCriticalCapture, CRITICAL_CAPTURE_MULTIPLIERS, rollCatchGen1, rollCatchGen2, gen2BallRate, gen2FinalCatchRate, WOBBLE_PROBABILITIES,
} from './catch.js';
import { getBall, ballIds, ballId } from '../items/battle/balls.js';

describe('ballKey', () => {
  test('reads any spelling of a ball', () => {
    expect(ballKey('Poké Ball')).toBe('POKE');
    expect(ballKey('poke_ball')).toBe('POKE');
    expect(ballKey('POKEBALL')).toBe('POKE');
    expect(ballKey('great_ball')).toBe('GREAT');
    expect(ballKey('Level Ball')).toBe('LEVEL');
  });
});

describe('rollCatchGen1 (pokered ItemUseBall)', () => {
  const pidgey = { catchRate: 255, ball: 'poke_ball', hp: 30, maxHp: 30 };

  test('catches when Rand2 ≤ X; W = ⌊⌊maxHP·255/12⌋ / ⌊HP/4⌋⌋', () => {
    // W = ⌊637 / 7⌋ = 91
    expect(rollCatchGen1(pidgey, new FakeRng([200, 91]))).toEqual({ caught: true, shakes: 4 });
  });

  test('a failed throw wobbles by Z = ⌊X·Y/255⌋', () => {
    // Y = 255·100/255 = 100, Z = ⌊91·100/255⌋ = 35 → 2 wobbles
    expect(rollCatchGen1(pidgey, new FakeRng([200, 92]))).toEqual({ caught: false, shakes: 2 });
  });

  test('Ultra Ball rerolls Rand1 above 150; Rand1 > catch rate fails with no Rand2; Z < 10 misses', () => {
    const rng = new FakeRng([220, 160, 4]);
    // W = ⌊2125/25⌋ = 85, Y = ⌊300/150⌋ = 2, Z = ⌊170/255⌋ = 0
    expect(rollCatchGen1({ catchRate: 3, ball: 'ultra_ball', hp: 100, maxHp: 100 }, rng)).toEqual({ caught: false, shakes: 0 });
    expect(rng.calls).toHaveLength(3);
  });

  test('sleep catches outright when Rand1 < 25', () => {
    const rng = new FakeRng([20]);
    expect(rollCatchGen1({ catchRate: 3, ball: 'poke_ball', hp: 100, maxHp: 100, status: 'SLEEP' }, rng).caught).toBe(true);
    expect(rng.calls).toHaveLength(1);
  });

  test('Great Ball: factor 8, Rand1 ≤ 200; W > 255 catches with no Rand2', () => {
    const rng = new FakeRng([250, 40]);
    // 40 − 12 (paralysis) = 28 ≤ 45; W = ⌊3187/12⌋ = 265
    expect(rollCatchGen1({ catchRate: 45, ball: 'great_ball', hp: 50, maxHp: 100, status: 'PARALYSIS' }, rng).caught).toBe(true);
    expect(rng.calls).toHaveLength(2);
  });

  test('status adds 5 / 10 to Z', () => {
    // Rand1 30 − 12 = 18 > catch rate 3: fails. W = 85, Y = ⌊300/255⌋ = 1, Z = 0 + 5 → 0 wobbles
    expect(rollCatchGen1({ catchRate: 3, ball: 'poke_ball', hp: 100, maxHp: 100, status: 'BURN' }, new FakeRng([30])).shakes).toBe(0);
    // Pidgey asleep: Rand1 200 − 25 = 175 ≤ 255, Rand2 fails. Z = 35 + 10 = 45 → 2
    expect(rollCatchGen1({ ...pidgey, status: 'SLEEP' }, new FakeRng([200, 255])).shakes).toBe(2);
  });

  test('Master Ball always catches (after one roll)', () => {
    const rng = new FakeRng([255]);
    expect(rollCatchGen1({ catchRate: 3, ball: 'master_ball', hp: 100, maxHp: 100 }, rng).caught).toBe(true);
    expect(rng.calls).toHaveLength(1);
  });
});

describe('gen2BallRate (pokecrystal ball functions)', () => {
  test('Ultra ×2, Great ×1.5, capped at 255', () => {
    expect(gen2BallRate(45, 'ultra_ball')).toBe(90);
    expect(gen2BallRate(45, 'great_ball')).toBe(67);
    expect(gen2BallRate(200, 'ultra_ball')).toBe(255);
  });

  test('Level Ball: ×2 / ×4 / ×8 by the player level', () => {
    expect(gen2BallRate(45, 'level_ball', { level: 50, playerLevel: 50 })).toBe(45);
    expect(gen2BallRate(45, 'level_ball', { level: 30, playerLevel: 50 })).toBe(90);
    expect(gen2BallRate(45, 'level_ball', { level: 20, playerLevel: 50 })).toBe(180);
    expect(gen2BallRate(10, 'level_ball', { level: 10, playerLevel: 50 })).toBe(80);
  });

  test('Heavy Ball: −20 under 102.4 kg (min 1), up to +40', () => {
    expect(gen2BallRate(45, 'heavy_ball', { weight: 6.9 })).toBe(25);
    expect(gen2BallRate(3, 'heavy_ball', { weight: 6.9 })).toBe(1);
    expect(gen2BallRate(45, 'heavy_ball', { weight: 120 })).toBe(45);
    expect(gen2BallRate(25, 'heavy_ball', { weight: 460 })).toBe(65);
  });

  test('Lure Ball ×3 when fishing; Fast Ball ×4 for the first three FleeMons only', () => {
    expect(gen2BallRate(45, 'lure_ball', { fishing: true })).toBe(135);
    expect(gen2BallRate(45, 'lure_ball', {})).toBe(45);
    expect(gen2BallRate(45, 'fast_ball', { species: 81 })).toBe(180);
    expect(gen2BallRate(45, 'fast_ball', { species: 122 })).toBe(45); // Mr. Mime: 4th in the list
  });

  test('bugs: Moon Ball changes nothing; Love Ball boosts the same gender', () => {
    expect(gen2BallRate(45, 'moon_ball', { species: 35 })).toBe(45);
    const love = { species: 29, playerSpecies: 29 };
    expect(gen2BallRate(30, 'love_ball', { ...love, gender: 'FEMALE', playerGender: 'FEMALE' })).toBe(240);
    expect(gen2BallRate(30, 'love_ball', { ...love, gender: 'FEMALE', playerGender: 'MALE' })).toBe(30);
    expect(gen2BallRate(30, 'love_ball', { ...love, playerSpecies: 30, gender: 'MALE', playerGender: 'MALE' })).toBe(30);
  });
});

describe('gen2FinalCatchRate', () => {
  test('rate·(3·maxHP − 2·HP)/(3·maxHP), both ÷4 when 3·maxHP > 255', () => {
    expect(gen2FinalCatchRate({ catchRate: 45, ball: 'poke_ball', hp: 50, maxHp: 100 })).toBe(30);
    expect(gen2FinalCatchRate({ catchRate: 45, ball: 'poke_ball', hp: 20, maxHp: 20 })).toBe(15);
    expect(gen2FinalCatchRate({ catchRate: 45, ball: 'poke_ball', hp: 1, maxHp: 20 })).toBe(43);
    expect(gen2FinalCatchRate({ catchRate: 45, ball: 'ultra_ball', hp: 50, maxHp: 100 })).toBe(60);
  });

  test('sleep and freeze add 10; the BRN/PSN/PAR bug adds nothing', () => {
    const p = { catchRate: 45, ball: 'poke_ball', hp: 50, maxHp: 100 };
    expect(gen2FinalCatchRate({ ...p, status: 'SLEEP' })).toBe(40);
    expect(gen2FinalCatchRate({ ...p, status: 'FREEZE' })).toBe(40);
    expect(gen2FinalCatchRate({ ...p, status: 'PARALYSIS' })).toBe(30);
    expect(gen2FinalCatchRate({ ...p, status: 'POISON' })).toBe(30);
  });

  test('8-bit arithmetic: 3·maxHP/4 above 255 wraps', () => {
    // 3·400/4 = 300 → 44; 2·400/4 = 200; (44 − 200) & 0xff = 100; ⌊45·100/44⌋ = 102
    expect(gen2FinalCatchRate({ catchRate: 45, ball: 'poke_ball', hp: 400, maxHp: 400 })).toBe(102);
  });

  test('Level Ball skips the HP and status steps', () => {
    expect(gen2FinalCatchRate({ catchRate: 45, ball: 'level_ball', hp: 100, maxHp: 100, status: 'SLEEP', ballContext: { level: 30, playerLevel: 50 } })).toBe(90);
  });
});

describe('rollCatchGen2', () => {
  const p = { catchRate: 45, ball: 'poke_ball', hp: 50, maxHp: 100 }; // final rate 30

  test('caught when Random ≤ the final rate', () => {
    expect(rollCatchGen2(p, new FakeRng([30]))).toEqual({ caught: true, shakes: 4 });
  });

  test('a failed throw wobbles while Random < the WobbleProbabilities chance (rate 30 → 149)', () => {
    const rng = new FakeRng([31, 148, 149]);
    expect(rollCatchGen2(p, rng)).toEqual({ caught: false, shakes: 1 });
    expect(rng.calls).toHaveLength(3);
    expect(rollCatchGen2(p, new FakeRng([255, 0, 0, 0]))).toEqual({ caught: false, shakes: 3 });
  });

  test('Master Ball needs no roll', () => {
    const rng = new FakeRng();
    expect(rollCatchGen2({ ...p, ball: 'master_ball' }, rng).caught).toBe(true);
    expect(rng.calls).toHaveLength(0);
  });

  test('the wobble table ends at 255', () => {
    expect(WOBBLE_PROBABILITIES.at(-1)).toEqual([255, 255]);
  });
});

describe('rollCatch', () => {
  test('dispatches on the generation', () => {
    const p = { catchRate: 45, ball: 'poke_ball', hp: 50, maxHp: 100 };
    expect(rollCatch(p, new FakeRng([30]), 2).caught).toBe(true);
    expect(rollCatch(p, new FakeRng([31, 0, 0, 0]), 2)).toEqual({ caught: false, shakes: 3, critical: false });
    expect(rollCatch(p, new FakeRng([0, 0, 0, 0]), 3)).toEqual({ caught: true, shakes: 4, critical: false });
    // Gen 1: Rand1 46 > 45 fails
    expect(rollCatch(p, new FakeRng([46]), 1).caught).toBe(false);
  });
});

describe('getBall', () => {
  test('balls per generation', () => {
    expect(ballIds(1)).toEqual(['poke_ball', 'great_ball', 'ultra_ball', 'master_ball']);
    expect(getBall('level_ball', 2)).toMatchObject({ id: 'level_ball', key: 'LEVEL', name: 'LEVEL BALL', gen: 2 });
    expect(getBall('level_ball', 3)).toBeNull();
    expect(getBall('net_ball', 2)).toBeNull();
    expect(getBall('Poké Ball', 1)).toMatchObject({ id: 'poke_ball', name: 'POKé BALL' });
    expect(getBall('timer_ball', 3).name).toBe('TIMER BALL');
    expect(getBall('potion', 3)).toBeNull();
    expect(getBall('safari_ball', 3)).toBeNull();
  });

  test('ballId', () => {
    expect(ballId('POKEBALL')).toBe('poke_ball');
    expect(ballId('Great Ball')).toBe('great_ball');
  });
});

describe('critical capture (Gen 5+)', () => {
  // Rate 45, Poké Ball, half HP: odds = ⌊45·200/300⌋ = 30
  const p = { catchRate: 45, ball: 'poke_ball', hp: 50, maxHp: 100 };

  test('the multiplier follows the species caught; the Catching Charm doubles it', () => {
    expect(CRITICAL_CAPTURE_MULTIPLIERS[0]).toEqual([600, 2.5]);
    expect(criticalCaptureChance(30, { caughtCount: 30 })).toBe(0);
    expect(criticalCaptureChance(30, { caughtCount: 31 })).toBe(2);   // ⌊30·0.5/6⌋
    expect(criticalCaptureChance(30, { caughtCount: 151 })).toBe(5);
    expect(criticalCaptureChance(30, { caughtCount: 301 })).toBe(7);
    expect(criticalCaptureChance(30, { caughtCount: 451 })).toBe(10);
    expect(criticalCaptureChance(30, { caughtCount: 601 })).toBe(12);
    expect(criticalCaptureChance(30, { caughtCount: 601, catchingCharm: true })).toBe(25);
    expect(criticalCaptureChance(400, { caughtCount: 601 })).toBe(106); // min(255, rate)
  });

  test('the criticalCapture battle feature: default Gen 5+, any generation when on', () => {
    expect([3, 4, 5].map(hasCriticalCapture)).toEqual([false, false, true]);
    expect(getCatchOdds(p).rate).toBe(30);
    const criticalCapture = { caughtCount: 601 }; // chance 12
    // Gen 3: no critical roll; four shake checks.
    expect(rollCatch({ ...p, criticalCapture }, new FakeRng([0, 0, 0, 0]), 3)).toEqual({ caught: true, shakes: 4, critical: false });
    // Gen 5: Random 11 < 12 is critical; one shake check decides it.
    const rng = new FakeRng([11, 0]);
    expect(rollCatch({ ...p, criticalCapture }, rng, 5)).toEqual({ caught: true, shakes: 1, critical: true });
    expect(rng.calls).toHaveLength(2);
    expect(rollCatch({ ...p, criticalCapture }, new FakeRng([11, 0xffff]), 5)).toEqual({ caught: false, shakes: 1, critical: true });
    // Random 12 is not critical: the usual four checks.
    expect(rollCatch({ ...p, criticalCapture }, new FakeRng([12, 0, 0, 0xffff]), 5)).toEqual({ caught: false, shakes: 2, critical: false });
    // On in Gen 3 (a PokeRogue extra).
    expect(rollCatch({ ...p, criticalCapture }, new FakeRng([0, 0]), withFeatures(3, { criticalCapture: true })).critical).toBe(true);
    // Off in Gen 5: the usual four checks.
    expect(rollCatch({ ...p, criticalCapture }, new FakeRng([0, 0, 0, 0]), withFeatures(5, { criticalCapture: false })).critical).toBe(false);
  });

  test('no roll when the chance is 0 or the catch is certain', () => {
    const rng = new FakeRng([0, 0, 0, 0]);
    rollCatch({ ...p, criticalCapture: { caughtCount: 10 } }, rng, 5);
    expect(rng.calls).toHaveLength(4);
    const master = new FakeRng();
    expect(rollCatch({ ...p, ball: 'master_ball', criticalCapture: { caughtCount: 700 } }, master, 5)).toMatchObject({ caught: true, critical: false });
    expect(master.calls).toHaveLength(0);
    expect(rollCatch({ ...p, criticalCapture: { caughtCount: 700 } }, new FakeRng([30]), 2)).toEqual({ caught: true, shakes: 4, critical: false });
  });

  test('Gen 1/2 with the feature: the gen\'s catch rate is the odds, one shake check decides', () => {
    const gen2 = withFeatures(2, { criticalCapture: true });
    const rate = gen2FinalCatchRate(p);
    const chance = criticalCaptureChance(rate, { caughtCount: 601 });
    expect(chance).toBeGreaterThan(0);
    expect(rollCatch({ ...p, criticalCapture: { caughtCount: 601 } }, new FakeRng([chance - 1, 0]), gen2)).toEqual({ caught: true, shakes: 1, critical: true });
    expect(rollCatch({ ...p, criticalCapture: { caughtCount: 601 } }, new FakeRng([chance - 1, 0xffff]), gen2)).toEqual({ caught: false, shakes: 1, critical: true });
    // Not critical: the Gen 2 roll as usual.
    expect(rollCatch({ ...p, criticalCapture: { caughtCount: 601 } }, new FakeRng([chance, 0]), gen2)).toEqual({ caught: true, shakes: 4, critical: false });
    const gen1 = withFeatures(1, { criticalCapture: true });
    expect(rollCatch({ ...p, criticalCapture: { caughtCount: 601 } }, new FakeRng([0, 0]), gen1).critical).toBe(true);
  });

  test('a separate rng can make the critical roll', () => {
    const crit = new FakeRng([0]);
    expect(rollCatch({ ...p, criticalCapture: { caughtCount: 601 } }, new FakeRng([0]), 5, crit).critical).toBe(true);
    expect(crit.calls).toHaveLength(1);
  });
});

describe('minCatchRate battle feature', () => {
  // A full-HP Mewtwo: about 1% in Gen 3, less in Gen 1/2.
  const hard = { catchRate: 3, ball: 'poke_ball', hp: 200, maxHp: 200 };
  const easy = { catchRate: 255, ball: 'ultra_ball', hp: 1, maxHp: 200 };
  // A repeatable generator, so the measured rates never change.
  const lcg = () => {
    let s = 12345;
    return { int: (n) => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return Math.floor((s / 2 ** 32) * n); } };
  };
  const rate = (p, rules, n = 20000) => {
    const rng = lcg();
    let caught = 0;
    for (let i = 0; i < n; i++) if (rollCatch(p, rng, rules).caught) caught++;
    return caught / n;
  };

  test.each([1, 2, 3])('Gen %i: a hard catch is raised to it, not past it', (gen) => {
    expect(rate(hard, gen)).toBeLessThan(0.03);
    for (const min of [25, 60]) {
      expect(Math.abs(rate(hard, withFeatures(gen, { minCatchRate: min })) - min / 100)).toBeLessThan(0.02);
    }
  });

  test.each([1, 2, 3])('Gen %i: better odds are left alone, and 100 always catches', (gen) => {
    expect(rate(easy, withFeatures(gen, { minCatchRate: 10 }))).toBe(rate(easy, gen));
    expect(rate(hard, withFeatures(gen, { minCatchRate: 100 }), 500)).toBe(1);
  });

  test('catchChanceGen1 is the chance rollCatchGen1 has', () => {
    for (const p of [
      { catchRate: 90, ball: 'great_ball', hp: 60, maxHp: 80 },
      { catchRate: 45, ball: 'ultra_ball', hp: 10, maxHp: 80, status: 'SLEEP' },
      { catchRate: 200, ball: 'poke_ball', hp: 80, maxHp: 80, status: 'POISON' },
    ]) {
      expect(Math.abs(rate(p, 1, 40000) - catchChanceGen1(p))).toBeLessThan(0.015);
    }
  });

  test('a critical throw reaches it too', () => {
    const p = { ...hard, catchRate: 45, criticalCapture: { caughtCount: 700 } };
    expect(rollCatch(p, new FakeRng([0, 58981]), withFeatures(5, { minCatchRate: 90 }))).toEqual({ caught: true, shakes: 1, critical: true });
  });
});
