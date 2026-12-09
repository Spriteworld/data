import FakeRng from './testing/FakeRng.js';
import { applyStatStage } from './statStages.js';
import { getTypeMultipliers, getTypeEffectiveness, effectivenessLabel, gen1AiTypeEffectiveness } from './typeMultipliers.js';
import { getCritChance, rollCrit } from './crit.js';
import { getHitChance, rollHit } from './accuracy.js';
import { getEffectiveSpeed, rollQuickClaw, orderActions } from './turnOrder.js';
import {
  rollSleepTurns, rollFullParalysis, residualDamage, isStatusImmuneByType, thawTiming,
  rollConfusionTurns, rollConfusionSelfHit, rollThaw,
} from './status.js';
import { rollEscape } from './escape.js';
import { getCatchOdds, rollCatch, ballMultiplier } from './catch.js';
import { normalizeKey, hasStatus } from './util.js';
import { GEN_1, GEN_2, GEN_3, GEN_6, GEN_7, GEN_9 } from '../pokedex/generations';

describe('util', () => {
  test('normalizeKey upper-snakes names', () => {
    expect(normalizeKey('Huge Power')).toBe('HUGE_POWER');
    expect(normalizeKey("Farfetch'd")).toBe('FARFETCHD');
    expect(normalizeKey('swift-swim')).toBe('SWIFT_SWIM');
  });
  test('hasStatus accepts data STATUS values', () => {
    expect(hasStatus('BURNED', 'BURN')).toBe(true);
    expect(hasStatus('TOXIC', 'POISON')).toBe(true);
    expect(hasStatus(null)).toBe(false);
  });
});

describe('applyStatStage', () => {
  test('gen 1/2 use the 25..400 table capped at 999', () => {
    expect(applyStatStage(100, -1, 1)).toBe(66);
    expect(applyStatStage(400, 6, 2)).toBe(999);
  });
  test('gen 3 uses 10/40..40/10', () => {
    expect(applyStatStage(100, -1, 3)).toBe(66);
    expect(applyStatStage(400, 6, 3)).toBe(1600);
  });
});

describe('getTypeMultipliers', () => {
  test('gen 1 Ghost → Psychic is 0, gen 2 is 2×', () => {
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], 1)).toBe(0);
    expect(getTypeEffectiveness('GHOST', ['PSYCHIC'], 2)).toBe(2);
  });
  test('Foresight skips the Ghost immunity rows', () => {
    expect(getTypeMultipliers('NORMAL', ['GHOST'], 3, { foresight: true })).toEqual([]);
    expect(getTypeMultipliers('NORMAL', ['GHOST'], 6, { foresight: true })).toEqual([]);
  });
  test('gen 6 uses the Fairy chart', () => {
    expect(getTypeEffectiveness('DRAGON', ['FAIRY'], 6)).toBe(0);
  });
});

describe('getCritChance', () => {
  test('gen 1 uses base speed', () => {
    expect(getCritChance({ baseSpeed: 100 }, 1).threshold).toBe(50);
    expect(getCritChance({ baseSpeed: 100, highCrit: 1 }, 1).threshold).toBe(255);
    expect(getCritChance({ baseSpeed: 100, focusEnergy: true }, 1).threshold).toBe(12);
  });
  test('gen 1 thresholds (out of 256): floor(base / 2), ×8 for high-crit moves, capped at 255', () => {
    expect(getCritChance({ baseSpeed: 90 }, 1)).toMatchObject({ threshold: 45, outOf: 256 }); // Pikachu
    expect(getCritChance({ baseSpeed: 20, highCrit: 1 }, 1).threshold).toBe(80); // Geodude
    expect(getCritChance({ baseSpeed: 255, highCrit: 1 }, 1).threshold).toBe(255);
    expect(getCritChance({}, 1).threshold).toBe(0);
  });
  test('gen 2 stages and species items', () => {
    expect(getCritChance({ highCrit: 1 }, 2)).toMatchObject({ stage: 2, threshold: 64, outOf: 256 });
    expect(getCritChance({ holdEffect: 'STICK', species: "Farfetch'd", focusEnergy: true }, 2).stage).toBe(2);
  });
  test('gen 3 stages, cap and Battle Armor', () => {
    expect(getCritChance({ highCrit: 1, focusEnergy: true }, 3)).toMatchObject({ stage: 3, outOf: 3 });
    expect(getCritChance({ highCrit: 1, focusEnergy: true, holdEffect: 'SCOPE_LENS' }, 3).outOf).toBe(2);
    expect(getCritChance({ defenderAbility: 'Shell Armor' }, 3).threshold).toBe(0);
  });
  test('rollCrit consumes no rng when a crit is impossible', () => {
    const rng = new FakeRng([0]);
    expect(rollCrit({ power: 0 }, rng, 3)).toBe(false);
    expect(rng.calls).toHaveLength(0);
    expect(rollCrit({}, rng, 3)).toBe(true);
  });
});

describe('getHitChance', () => {
  test('gen 1 100% moves miss on 255', () => {
    expect(getHitChance({ accuracy: 100 }, 1)).toMatchObject({ threshold: 255, outOf: 256 });
    expect(rollHit({ accuracy: 100 }, new FakeRng([255]), 1)).toBe(false);
  });
  test('gen 2 100% moves always hit', () => {
    expect(getHitChance({ accuracy: 100 }, 2).alwaysHit).toBe(true);
    expect(getHitChance({ accuracy: 100, defenderHoldEffect: 'BRIGHTPOWDER', defenderHoldParam: 20 }, 2).threshold).toBe(235);
    expect(getHitChance({ accuracy: 100, defenderHoldEffect: 'bright_powder' }, 2).threshold).toBe(235);
    expect(getHitChance({ accuracy: 100, defenderHoldEffect: 'bright_powder' }, 3).threshold).toBe(90);
  });
  test('gen 3 stages and modifiers', () => {
    expect(getHitChance({ accuracy: 90, accStage: -1 }, 3).threshold).toBe(67);
    expect(getHitChance({ accuracy: 70, moveEffect: 'THUNDER', weather: 'SUN' }, 3).threshold).toBe(50);
    expect(getHitChance({ accuracy: 100, attackerAbility: 'COMPOUND_EYES', evaStage: 2 }, 3).threshold).toBe(78);
  });
  test('Thunder never misses in rain from Gen 2 (no rng call), whatever the stages', () => {
    for (const gen of [2, 3, 4]) {
      expect(getHitChance({ accuracy: 70, moveEffect: 'THUNDER', weather: 'RAIN', evaStage: 6 }, gen).alwaysHit).toBe(true);
      const rng = new FakeRng();
      expect(rollHit({ accuracy: 70, moveEffect: 'THUNDER', weather: 'RAIN' }, rng, gen)).toBe(true);
      expect(rng.calls).toHaveLength(0);
    }
    expect(getHitChance({ accuracy: 70, moveEffect: 'THUNDER', weather: 'RAIN' }, 1).alwaysHit).toBe(false);
    expect(getHitChance({ accuracy: 70, moveEffect: 'THUNDER', weather: null }, 3)).toMatchObject({ alwaysHit: false, threshold: 70 });
    expect(getHitChance({ accuracy: 70, moveEffect: 'FREEZE_HIT', weather: 'RAIN' }, 3).alwaysHit).toBe(false);
  });
  test('null accuracy never misses', () => {
    expect(rollHit({ accuracy: null }, new FakeRng(), 3)).toBe(true);
  });
});

describe('turn order', () => {
  test('gen 3 Swift Swim, paralysis, Macho Brace', () => {
    expect(getEffectiveSpeed({ speed: 100, ability: 'SWIFT_SWIM' }, 3, { weather: 'RAIN' })).toBe(200);
    expect(getEffectiveSpeed({ speed: 100, status: 'PARALYZED' }, 3)).toBe(25);
    expect(getEffectiveSpeed({ speed: 100, holdEffect: 'MACHO_BRACE' }, 3)).toBe(50);
  });
  test('Quick Claw', () => {
    expect(rollQuickClaw({ holdEffect: 'QUICK_CLAW' }, new FakeRng([59]), 2)).toBe(true);
    expect(rollQuickClaw({ holdEffect: 'QUICK_CLAW' }, new FakeRng(), 3, 13106)).toBe(true);
    expect(rollQuickClaw({ holdEffect: 'QUICK_CLAW' }, new FakeRng(), 3, 13107)).toBe(false);
    // Gen 1 (with the heldItems battle feature) rolls like Gen 2.
    expect(rollQuickClaw({ holdEffect: 'QUICK_CLAW' }, new FakeRng([0]), 1)).toBe(true);
  });
  test('orderActions: priority, then Quick Claw, then speed, then coin flip', () => {
    const acts = [
      { id: 'slow', priority: 0, speed: 10 },
      { id: 'fast', priority: 0, speed: 90 },
      { id: 'qa', priority: 1, speed: 5 },
      { id: 'claw', priority: 0, speed: 1, quickClaw: true },
    ];
    expect(orderActions(acts, new FakeRng()).map(a => a.id)).toEqual(['qa', 'claw', 'fast', 'slow']);
    const tie = [{ id: 'a', priority: 0, speed: 50 }, { id: 'b', priority: 0, speed: 50 }];
    expect(orderActions(tie, new FakeRng([0])).map(a => a.id)).toEqual(['b', 'a']);
    expect(orderActions(tie, new FakeRng([1])).map(a => a.id)).toEqual(['a', 'b']);
  });
});

describe('status', () => {
  test('sleep ranges per gen', () => {
    expect(rollSleepTurns(new FakeRng([8, 3]), 1)).toBe(3);
    expect(rollSleepTurns(new FakeRng([7, 2]), 2)).toBe(2);
    expect(rollSleepTurns(new FakeRng([3]), 3)).toBe(5);
  });
  test('full paralysis', () => {
    expect(rollFullParalysis(new FakeRng([62]), 1)).toBe(true);
    expect(rollFullParalysis(new FakeRng([63]), 2)).toBe(false);
    expect(rollFullParalysis(new FakeRng([4]), 3)).toBe(true);
  });
  test('residual damage', () => {
    expect(residualDamage('POISON', 160, 1)).toBe(10);
    expect(residualDamage('BURN', 160, 3)).toBe(20);
    expect(residualDamage('TOXIC', 160, 3, 3)).toBe(30);
    expect(residualDamage('BURN', 5, 3)).toBe(1);
  });
  test('type immunities', () => {
    expect(isStatusImmuneByType('POISON', ['STEEL'], 1)).toBe(false);
    expect(isStatusImmuneByType('POISON', ['STEEL'], 2)).toBe(true);
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], 1, { moveType: 'NORMAL' })).toBe(true);
    expect(isStatusImmuneByType('PARALYZE', ['ELECTRIC'], 3)).toBe(false);
  });
  test('thaw timing', () => {
    expect([1, 2, 3].map(thawTiming)).toEqual(['never', 'endOfTurn', 'beforeMove']);
  });
});

describe('rollEscape', () => {
  test('faster always escapes', () => {
    expect(rollEscape({ playerSpeed: 100, enemySpeed: 50 }, new FakeRng(), 3)).toBe(true);
  });
  test('gen 3 odds', () => {
    expect(rollEscape({ playerSpeed: 50, enemySpeed: 100 }, new FakeRng([63]), 3)).toBe(true);
    expect(rollEscape({ playerSpeed: 50, enemySpeed: 100 }, new FakeRng([64]), 3)).toBe(false);
    expect(rollEscape({ playerSpeed: 50, enemySpeed: 100, attempts: 1 }, new FakeRng([93]), 3)).toBe(true);
  });
  test('gen 1/2 odds', () => {
    // B = 25, A = 50·32/25 = 64
    expect(rollEscape({ playerSpeed: 50, enemySpeed: 100 }, new FakeRng([63]), 1)).toBe(true);
    expect(rollEscape({ playerSpeed: 50, enemySpeed: 100 }, new FakeRng([64]), 2)).toBe(false);
  });
});

describe('catch', () => {
  test('gen 3 odds', () => {
    expect(getCatchOdds({ catchRate: 45, ball: 'POKE_BALL', hp: 100, maxHp: 100 })).toEqual({ guaranteed: false, shakeOdds: 32767, rate: 15 });
    expect(getCatchOdds({ catchRate: 255, ball: 'ULTRA_BALL', hp: 1, maxHp: 100 }).guaranteed).toBe(true);
    expect(getCatchOdds({ catchRate: 3, ball: 'MASTER_BALL', hp: 100, maxHp: 100 }).guaranteed).toBe(true);
  });
  test('rollCatch counts shakes', () => {
    const p = { catchRate: 45, ball: 'POKE_BALL', hp: 100, maxHp: 100 };
    expect(rollCatch(p, new FakeRng([0, 0, 40000]))).toEqual({ caught: false, shakes: 2, critical: false });
    expect(rollCatch(p, new FakeRng([0, 0, 0, 0]))).toEqual({ caught: true, shakes: 4, critical: false });
  });
  test('ball multipliers', () => {
    expect(ballMultiplier('NET_BALL', { types: ['WATER'] })).toBe(30);
    expect(ballMultiplier('NEST_BALL', { level: 35 })).toBe(10);
    expect(ballMultiplier('NEST_BALL', { level: 5 })).toBe(35);
    expect(ballMultiplier('TIMER_BALL', { turn: 50 })).toBe(40);
  });
});

// ── status.js ────────────────────────────────────────────────────────────────

describe('rollSleepTurns', () => {
  test('Gen 1 re-rolls 0 and returns rand & 7', () => {
    const rng = new FakeRng([8, 15]); // 8 & 7 = 0 → re-roll; 15 & 7 = 7
    expect(rollSleepTurns(rng, 1)).toBe(7);
    expect(rng.calls).toHaveLength(2);
  });

  test('Gen 2 re-rolls both 0 and 7', () => {
    const rng = new FakeRng([0, 7, 6]);
    expect(rollSleepTurns(rng, GEN_2)).toBe(6);
    expect(rng.calls).toHaveLength(3);
  });

  test('Gen 3 is (Random() & 3) + 2', () => {
    expect(rollSleepTurns(new FakeRng([7]), 3)).toBe(5);
    expect(rollSleepTurns(new FakeRng([4]), GEN_3)).toBe(2);
  });

  test('Gen 4 is 1–4 and Gen 5+ is 1–3', () => {
    expect(rollSleepTurns(new FakeRng([3]), 4)).toBe(4);
    expect(rollSleepTurns(new FakeRng([3]), 5)).toBe(1); // 3 % 3 = 0
    expect(rollSleepTurns(new FakeRng([2]), GEN_9)).toBe(3);
    const rng = new FakeRng([0]);
    rollSleepTurns(rng, 7);
    expect(rng.calls[0]).toEqual(['int', 3, 0]);
  });
});

describe('rollConfusionTurns', () => {
  test('is (rand & 3) + 2 from a byte in Gen 1–2', () => {
    const rng = new FakeRng([255]);
    expect(rollConfusionTurns(rng, GEN_1)).toBe(5);
    expect(rng.calls[0][1]).toBe(256);
  });

  test('is (Random() & 3) + 2 from 16 bits in Gen 3+', () => {
    const rng = new FakeRng([0x1235]);
    expect(rollConfusionTurns(rng, 3)).toBe(3);
    expect(rng.calls[0][1]).toBe(65536);
    expect(rollConfusionTurns(new FakeRng([2]))).toBe(4);
  });
});

describe('rollConfusionSelfHit', () => {
  test('Gen 1–2 hit themselves when rand(256) >= 128', () => {
    expect(rollConfusionSelfHit(new FakeRng([128]), 2)).toBe(true);
    expect(rollConfusionSelfHit(new FakeRng([127]), GEN_1)).toBe(false);
  });

  test('Gen 3–6 is 1 in 2, Gen 7+ is 1 in 3', () => {
    // queued value 2: 2 % 2 = 0 (hit) in Gen 3, 2 % 3 = 2 (no hit) in Gen 7
    expect(rollConfusionSelfHit(new FakeRng([2]), GEN_3)).toBe(true);
    expect(rollConfusionSelfHit(new FakeRng([2]), 7)).toBe(false);
    expect(rollConfusionSelfHit(new FakeRng([3]), 6)).toBe(false);
    expect(rollConfusionSelfHit(new FakeRng([3]), GEN_9)).toBe(true);
  });
});

describe('rollThaw', () => {
  test('never thaws in Gen 1 and does not consume rng', () => {
    const rng = new FakeRng([0]);
    expect(rollThaw(rng, GEN_1)).toBe(false);
    expect(rng.calls).toHaveLength(0);
  });

  test('Gen 2 thaws when rand(256) < 25, Gen 3+ 1 in 5', () => {
    expect(rollThaw(new FakeRng([24]), 2)).toBe(true);
    expect(rollThaw(new FakeRng([25]), 2)).toBe(false);
    // value 10: 10 < 25 thaws in Gen 2; 10 % 5 = 0 also thaws in Gen 3; value 11 differs
    expect(rollThaw(new FakeRng([11]), 2)).toBe(true);
    expect(rollThaw(new FakeRng([11]), GEN_3)).toBe(false);
    expect(rollThaw(new FakeRng([10]))).toBe(true);
  });
});

describe('residualDamage — generation splits', () => {
  test('burn drops to 1/16 from Gen 7 while poison stays 1/8', () => {
    expect(residualDamage('BURN', 160, 6)).toBe(20);
    expect(residualDamage('BURN', 160, GEN_7)).toBe(10);
    expect(residualDamage('POISON', 160, 7)).toBe(20);
  });

  test('Gen 1 uses 1/16 for poison and burn', () => {
    expect(residualDamage('POISON', 160, GEN_1)).toBe(10);
    expect(residualDamage('burn', 160, 1)).toBe(10);
  });

  test('toxic scales with the counter, minimum 1', () => {
    expect(residualDamage('TOXIC', 160, 3, 3)).toBe(30);
    expect(residualDamage('TOXIC', 10, 3)).toBe(1);
  });
});

describe('isStatusImmuneByType — extra cases', () => {
  test('null types are never immune', () => {
    expect(isStatusImmuneByType('BURN', null)).toBe(false);
    expect(isStatusImmuneByType('BURN', undefined, 1, { moveType: 'FIRE' })).toBe(false);
  });

  test('Electric resists paralysis from Gen 6 only', () => {
    expect(isStatusImmuneByType('PARALYZE', ['ELECTRIC'], 5)).toBe(false);
    expect(isStatusImmuneByType('PARALYZE', ['electric'], GEN_6)).toBe(true);
  });

  test('sleep has no type immunity', () => {
    expect(isStatusImmuneByType('SLEEP', ['GHOST', 'STEEL'], 9)).toBe(false);
  });

  test('the Gen 1 same-type rule ignores later generations', () => {
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], 1, { moveType: 'Normal' })).toBe(true);
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], 2, { moveType: 'NORMAL' })).toBe(false);
  });
});

// ── typeMultipliers.js ───────────────────────────────────────────────────────

describe('effectivenessLabel', () => {
  test.each([
    [0, 'immune'],
    [0.25, 'notVeryEffective'],
    [0.5, 'notVeryEffective'],
    [1, 'effective'],
    [2, 'superEffective'],
    [4, 'superEffective'],
  ])('labels %p as %s', (eff, label) => {
    expect(effectivenessLabel(eff)).toBe(label);
  });
});

describe('getTypeMultipliers — generation differences', () => {
  test('Bug vs Poison is ×2 in Gen 1 and ×0.5 in Gen 3', () => {
    expect(getTypeMultipliers('BUG', ['POISON'], GEN_1)).toEqual([20]);
    expect(getTypeMultipliers('BUG', ['POISON'], GEN_3)).toEqual([5]);
    expect(getTypeEffectiveness('BUG', ['POISON'], 1)).toBe(2);
    expect(getTypeEffectiveness('BUG', ['POISON'], 3)).toBe(0.5);
  });

  test('Gen 4–5 use the Gen 2 chart one entry per defender type', () => {
    expect(getTypeMultipliers('ICE', ['GRASS', 'FLYING'], 4)).toEqual([20, 20]);
    expect(getTypeMultipliers('FIRE', ['WATER', 'GRASS'], 5)).toEqual([5, 20]);
    expect(getTypeMultipliers('NORMAL', ['PSYCHIC'], 4)).toEqual([]);
    expect(getTypeEffectiveness('GROUND', ['FLYING'], 5)).toBe(0);
  });

  test('Dragon vs Fairy is neutral in Gen 5 and immune in Gen 6', () => {
    expect(getTypeMultipliers('DRAGON', ['FAIRY'], 5)).toEqual([]);
    expect(getTypeMultipliers('DRAGON', ['FAIRY'], GEN_6)).toEqual([0]);
  });

  test('Steel stops resisting Dark in Gen 6', () => {
    expect(getTypeEffectiveness('DARK', ['STEEL'], 5)).toBe(0.5);
    expect(getTypeEffectiveness('DARK', ['STEEL'], 6)).toBe(1);
  });

  test('Foresight removes the Normal/Fighting → Ghost immunity in Gen 4+', () => {
    expect(getTypeMultipliers('NORMAL', ['GHOST'], 4)).toEqual([0]);
    expect(getTypeMultipliers('NORMAL', ['GHOST'], 4, { foresight: true })).toEqual([]);
    expect(getTypeMultipliers('FIGHTING', ['GHOST', 'DARK'], 5, { foresight: true })).toEqual([20]);
    // Other immunities stay.
    expect(getTypeMultipliers('ELECTRIC', ['GROUND'], 4, { foresight: true })).toEqual([0]);
  });

  test('dedupes repeated defender types and ignores null entries', () => {
    expect(getTypeMultipliers('ICE', ['GRASS', 'GRASS'], 4)).toEqual([20]);
    expect(getTypeMultipliers('ICE', ['GRASS', null], 6)).toEqual([20]);
    expect(getTypeMultipliers('ICE', null, 6)).toEqual([]);
    expect(getTypeMultipliers('ICE', null, 3)).toEqual([]);
  });

  test('normalises lower-case type names', () => {
    expect(getTypeMultipliers('fire', ['grass'], 6)).toEqual([20]);
  });
});

describe('gen1AiTypeEffectiveness', () => {
  test('reads only the first matching row of the Gen 1 table (pokered AIGetTypeEffectiveness)', () => {
    // Water on Grass / Ground: the Grass row (×0.5) comes first; the real multiplier is ×1.
    expect(gen1AiTypeEffectiveness('WATER', ['GRASS', 'GROUND'])).toBe(0.5);
    expect(getTypeEffectiveness('WATER', ['GRASS', 'GROUND'], 1)).toBe(1);
    // Water on Fire / Rock: ×2 for the AI, ×4 for damage.
    expect(gen1AiTypeEffectiveness('WATER', ['FIRE', 'ROCK'])).toBe(2);
  });

  test('neutral is 1 and an immunity is 0, as for damage', () => {
    expect(gen1AiTypeEffectiveness('NORMAL', ['WATER'])).toBe(1);
    expect(gen1AiTypeEffectiveness('ELECTRIC', ['GROUND', 'ROCK'])).toBe(0);
    expect(gen1AiTypeEffectiveness('GHOST', ['PSYCHIC'])).toBe(0);
  });
});
