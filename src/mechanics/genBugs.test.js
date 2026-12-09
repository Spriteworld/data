/**
 * Cartridge bugs and quirks that the per-generation mechanics reproduce on purpose.
 * Each test pins the buggy generation's behaviour and, where it was fixed, the
 * generation that fixed it — so a "cleanup" that removes a bug fails here.
 *
 * The bugs behind faithfulBugsGen1 / faithfulBugsGen2 are tested both ways in
 * featureRules.test.js. Engine-level quirks (Hyper Beam no recharge on KO, partial-trap
 * lock, Counter type limits, Belly Drum) live in the battle engine, not in data/.
 */
import { getCritChance } from './crit.js';
import { getHitChance, rollHit } from './accuracy.js';
import { isStatusImmuneByType, rollThaw } from './status.js';
import { rollEscape } from './escape.js';
import { getTypeMultipliers } from './typeMultipliers.js';
import FakeRng from './testing/FakeRng.js';
import { calcMoveDamage } from '../pokemon/utilities/calcDamage';

// Damage vector: L50, 80 BP Normal move from a Normal attacker into a Water defender,
// 100 vs 100, max roll → 55 (see calcDamage.gen.test.js).
const STATS = { attack: 100, defense: 100, spAttack: 100, spDefense: 100, special: 100 };
const side = (o = {}) => ({ types: ['NORMAL'], hp: 100, maxHp: 100, ...o, stats: { ...STATS, ...o.stats } });
const input = (o = {}) => ({
  level: 50, power: 80, moveType: 'NORMAL',
  ...o,
  attacker: side(o.attacker),
  defender: side({ types: ['WATER'], ...o.defender }),
});
const damage = (o, gen) => calcMoveDamage(input(o), gen);

describe('Gen 1: Focus Energy quarters the crit chance', () => {
  test('normal move: 50/256 without, 12/256 with', () => {
    // base Speed 100: T = 50; ×2 = 100 (or /2 = 25 with FE); /2 for a normal move.
    expect(getCritChance({ baseSpeed: 100, power: 80 }, 1).threshold).toBe(50);
    expect(getCritChance({ baseSpeed: 100, power: 80, focusEnergy: true }, 1).threshold).toBe(12);
  });
  test('high-crit move: 255/256 without, 100/256 with', () => {
    expect(getCritChance({ baseSpeed: 100, power: 70, highCrit: 1 }, 1).threshold).toBe(255);
    expect(getCritChance({ baseSpeed: 100, power: 70, highCrit: 1, focusEnergy: true }, 1).threshold).toBe(100);
  });
  test('fixed from Gen 2: Focus Energy raises the chance', () => {
    expect(getCritChance({ power: 80, focusEnergy: true }, 2).threshold)
      .toBeGreaterThan(getCritChance({ power: 80 }, 2).threshold);
    expect(getCritChance({ power: 80, focusEnergy: true }, 3).outOf)
      .toBeLessThan(getCritChance({ power: 80 }, 3).outOf);
  });
});

describe('Gen 1: 100% moves miss 1 time in 256', () => {
  test('100% accuracy is 255/256', () => {
    expect(getHitChance({ accuracy: 100 }, 1)).toEqual({ alwaysHit: false, threshold: 255, outOf: 256 });
    expect(rollHit({ accuracy: 100 }, new FakeRng([255]), 1)).toBe(false);
    expect(rollHit({ accuracy: 100 }, new FakeRng([254]), 1)).toBe(true);
  });
  test('Gen 2: an accuracy of exactly 255 always hits, without a roll', () => {
    const rng = new FakeRng([255]);
    expect(rollHit({ accuracy: 100 }, rng, 2)).toBe(true);
    expect(rng.calls).toHaveLength(0);
  });
  test('Gen 2: anything that lowers it below 255 brings the 1/256 miss back', () => {
    // Bright Powder: 255 − 20 = 235.
    expect(getHitChance({ accuracy: 100, defenderHoldEffect: 'BRIGHTPOWDER' }, 2))
      .toEqual({ alwaysHit: false, threshold: 235, outOf: 256 });
  });
  test('Gen 3: 100% is 100/100', () => {
    expect(rollHit({ accuracy: 100 }, new FakeRng([99]), 3)).toBe(true);
  });
});

describe('Gen 2: Foresight skips accuracy stages entirely when evasion ≥ accuracy', () => {
  test('the attacker\'s own accuracy drop is ignored too', () => {
    const p = { accuracy: 70, accStage: -6, evaStage: 0 }; // 70% → 178/256
    expect(getHitChance({ ...p, foresight: true }, 2).threshold).toBe(178);
    expect(getHitChance(p, 2).threshold).toBeLessThan(178);
  });
});

describe('Gen 1: Ghost moves do not affect Psychic types', () => {
  test('type table entry is ×0 in Gen 1, ×2 from Gen 2', () => {
    expect(getTypeMultipliers('GHOST', ['PSYCHIC'], 1)).toEqual([0]);
    expect(getTypeMultipliers('GHOST', ['PSYCHIC'], 2)).toEqual([20]);
  });
  test('damage reports immune', () => {
    expect(damage({ moveType: 'GHOST', defender: { types: ['PSYCHIC'] } }, 1))
      .toMatchObject({ damage: 0, immune: true, immuneBy: 'TYPE' });
  });
});

describe('Gen 1: a secondary effect cannot hit a target sharing the move\'s type', () => {
  test('Body Slam cannot paralyze a Normal type in Gen 1 only', () => {
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], 1, { moveType: 'NORMAL' })).toBe(true);
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], 2, { moveType: 'NORMAL' })).toBe(false);
  });
  test('a primary status move (no moveType) still works', () => {
    expect(isStatusImmuneByType('PARALYZE', ['NORMAL'], 1)).toBe(false);
  });
});

describe('Gen 1: frozen Pokémon never thaw on their own', () => {
  test('no thaw roll in Gen 1; Gen 2 rolls 25/256', () => {
    const rng = new FakeRng([0]);
    expect(rollThaw(rng, 1)).toBe(false);
    expect(rng.calls).toHaveLength(0);
    expect(rollThaw(new FakeRng([24]), 2)).toBe(true);
  });
});

describe('Gen 1/2: escape odds overflow on a fast enemy', () => {
  test('enemy Speed 1024: (1024/4) % 256 = 0, so escape always succeeds', () => {
    const rng = new FakeRng([255]);
    expect(rollEscape({ playerSpeed: 10, enemySpeed: 1024 }, rng, 1)).toBe(true);
    expect(rollEscape({ playerSpeed: 10, enemySpeed: 1024 }, rng, 2)).toBe(true);
    expect(rng.calls).toHaveLength(0);
  });
  test('fixed in Gen 3: 10·128/1024 = 1, so a high roll fails', () => {
    expect(rollEscape({ playerSpeed: 10, enemySpeed: 1024 }, new FakeRng([255]), 3)).toBe(false);
  });
});

describe('Gen 1: stats over 255 are /4 and truncated to a byte', () => {
  test('staged stats cap at 999 first: Attack 1020 acts as 999 → 249', () => {
    // 999/4 = 249 vs 100/4 = 25: 22·80·249/25/50 = 350, +2 = 352, STAB 528.
    expect(damage({ attacker: { stats: { attack: 1020 } } }, 1).damage).toBe(528);
  });
  test('Reflect can push Defense past 1023, wrapping it to a tiny byte', () => {
    // No Reflect: 100/4 = 25 vs 520/4 = 130: 22·80·25/130/50 = 6, +2 = 8, STAB 12.
    expect(damage({ defender: { stats: { defense: 520 } } }, 1).damage).toBe(12);
    // Reflect: 1040/4 = 260 & 0xFF = 4: 22·80·25/4/50 = 220, +2 = 222, STAB 333.
    expect(damage({ defender: { stats: { defense: 520 } }, field: { reflect: true } }, 1).damage).toBe(333);
  });
  test('fixed in Gen 2: Reflect helps the same defender (no byte wrap)', () => {
    expect(damage({ defender: { stats: { defense: 520 } }, field: { reflect: true } }, 2).damage)
      .toBeLessThan(damage({ defender: { stats: { defense: 520 } } }, 2).damage);
  });
});

describe('Gen 1: crits ignore stat stages, good or bad', () => {
  test('the attacker\'s own +2 Attack and the target\'s −2 Defense are dropped', () => {
    expect(damage({ isCrit: true }, 1).damage).toBe(103);
    expect(damage({ isCrit: true, attacker: { stages: { attack: 2 } } }, 1).damage).toBe(103);
    expect(damage({ isCrit: true, defender: { stages: { defense: -2 } } }, 1).damage).toBe(103);
  });
  test('without a crit the +2 counts: 200 vs 100 → 70+2, STAB 108', () => {
    expect(damage({ attacker: { stages: { attack: 2 } } }, 1).damage).toBe(108);
  });
});

describe('Gen 2: a crit drops the attacker\'s boosts if the target\'s Defense stage is as high', () => {
  test('+2 Atk vs 0 Def: boosts kept (70·2 = 140, +2, STAB 213)', () => {
    expect(damage({ isCrit: true, attacker: { stages: { attack: 2 } } }, 2).damage).toBe(213);
  });
  test('+2 Atk vs +2 Def: equal stages, both dropped (35·2 = 70, +2, STAB 108)', () => {
    expect(damage({ isCrit: true, attacker: { stages: { attack: 2 } }, defender: { stages: { defense: 2 } } }, 2).damage).toBe(108);
  });
  test('Gen 3 keeps a positive attack stage on a crit', () => {
    // 200 vs 100: 70 +2 = 72, ×2 = 144, STAB 216.
    expect(damage({ isCrit: true, attacker: { stages: { attack: 2 } }, defender: { stages: { defense: 2 } } }, 3).damage).toBe(216);
  });
});

describe('Gen 1: a type row that leaves 0 damage is a miss, not a hit for 0', () => {
  test('two ×0.5 rows: 2 → 1 → 0', () => {
    const o = { level: 1, power: 10, moveType: 'GRASS', attacker: { types: ['WATER'], stats: { attack: 1 } }, defender: { types: ['FIRE', 'FLYING'], stats: { defense: 255 } } };
    expect(damage(o, 1)).toMatchObject({ damage: 0, missed: true, immune: false });
    expect(damage(o, 2).damage).toBe(1); // Gen 2 floors each type step at 1
  });
});

describe('Gen 3: spread moves are halved (×0.75 from Gen 4)', () => {
  const o = { spread: true, field: { doubles: true, defendersAlive: 2 } };
  test('Gen 3: 35/2 = 17, +2 = 19, STAB 28', () => {
    expect(damage(o, 3).damage).toBe(28);
  });
  test('Gen 4: 37·0.75 = 27, STAB 40', () => {
    expect(damage(o, 4).damage).toBe(40);
  });
  test('only with two targets left', () => {
    expect(damage({ ...o, field: { doubles: true, defendersAlive: 1 } }, 3).damage).toBe(55);
  });
});
