/**
 * Per-generation damage tests for calcMoveDamage (pokemon/utilities/calcDamage.js).
 *
 * Every expected value is worked by hand from the formula documented on each
 * calcDamageGen* function. Shared vector unless stated: L50 (level factor 22),
 * 80 BP, 100 vs 100, Normal attacker using a Normal move (STAB) into a Water defender,
 * max roll. Base = 22·80·100/100/50 = 35, +2 = 37, STAB 37 + 18 = 55 (Gen 3+: 37·15/10 = 55).
 */
import { calcMoveDamage } from './calcDamage';
import { withFeatures } from '../../mechanics/features.js';

const STATS = { attack: 100, defense: 100, spAttack: 100, spDefense: 100, special: 100 };
const side = (o = {}) => ({ types: ['NORMAL'], hp: 100, maxHp: 100, ...o, stats: { ...STATS, ...o.stats } });
const input = (o = {}) => ({
  level: 50, power: 80, moveType: 'NORMAL',
  ...o,
  attacker: side(o.attacker),
  defender: side({ types: ['WATER'], ...o.defender }),
});
const dmg = (o, gen) => calcMoveDamage(input(o), gen).damage;

// A special move by a same-type attacker into a neutral Normal defender.
const special = (type, o = {}) => ({
  moveType: type, ...o,
  attacker: { types: [type], ...o.attacker },
  defender: { types: ['NORMAL'], ...o.defender },
});

describe('across generations', () => {
  test.each([1, 2, 3, 4, 5, 6, 7, 8])('gen %i: shared vector is 55', gen => {
    expect(dmg({}, gen)).toBe(55);
  });

  test('Ghost vs Psychic: no effect in Gen 1 (bug), ×2 from Gen 2', () => {
    const o = { moveType: 'GHOST', defender: { types: ['PSYCHIC'] } };
    expect(calcMoveDamage(input(o), 1)).toMatchObject({ damage: 0, immune: true });
    for (const gen of [2, 3, 4]) expect(dmg(o, gen)).toBe(74); // 37 ×2, no STAB
  });

  test('Bug vs Poison: ×2 in Gen 1, ×0.5 from Gen 2', () => {
    const o = { moveType: 'BUG', defender: { types: ['POISON'] } };
    expect(dmg(o, 1)).toBe(74);
    expect(dmg(o, 2)).toBe(18);
    expect(dmg(o, 3)).toBe(18);
  });

  test('Poison vs Bug: ×2 in Gen 1, neutral from Gen 2', () => {
    const o = { moveType: 'POISON', defender: { types: ['BUG'] } };
    expect(dmg(o, 1)).toBe(74);
    expect(dmg(o, 2)).toBe(37);
  });

  test('Ice vs Fire: neutral in Gen 1, ×0.5 from Gen 2', () => {
    const o = { moveType: 'ICE', defender: { types: ['FIRE'] } };
    expect(dmg(o, 1)).toBe(37);
    expect(dmg(o, 2)).toBe(18);
  });

  test('Fire vs Grass/Water: rows are applied in each table\'s order', () => {
    const o = { moveType: 'FIRE', defender: { types: ['GRASS', 'WATER'] } };
    // Gen 1 rows [20, 5]: 37·2 = 74, ·0.5 = 37.  Gen 3 rows [5, 20]: 37·0.5 = 18, ·2 = 36.
    expect(calcMoveDamage(input(o), 1)).toMatchObject({ damage: 37, multipliers: [20, 5] });
    expect(calcMoveDamage(input(o), 3)).toMatchObject({ damage: 36, multipliers: [5, 20] });
  });

  test('Ghost vs Steel: ×0.5 until Gen 5, neutral from Gen 6', () => {
    const o = { moveType: 'GHOST', category: 'SPECIAL', defender: { types: ['STEEL'] } };
    expect(dmg(o, 5)).toBe(18);
    expect(dmg(o, 6)).toBe(37);
  });

  test('crit: level ×2 (Gen 1), damage ×2 (Gen 2–5), ×1.5 (Gen 6+)', () => {
    const o = { isCrit: true };
    expect(dmg(o, 1)).toBe(103); // 42·80·100/100/50 = 67, +2 = 69, STAB 103
    expect(dmg(o, 2)).toBe(108); // 35·2 = 70, +2 = 72, STAB 108
    expect(dmg(o, 3)).toBe(111); // (35+2)·2 = 74, STAB 111
    expect(dmg(o, 4)).toBe(111); // 37·2 = 74, STAB 111
    expect(dmg(o, 6)).toBe(82); //  37·1.5 = 55, STAB 82
  });

  test('min roll: 217/255 in Gen 1/2, 85/100 in Gen 3+', () => {
    expect(dmg({ randomRoll: 217 }, 1)).toBe(46); // 55·217/255
    expect(dmg({ randomRoll: 217 }, 2)).toBe(46);
    expect(dmg({ randomRoll: 15 }, 3)).toBe(46); //  55·85/100
    expect(dmg({ randomRoll: 15 }, 4)).toBe(46); //  37·85/100 = 31, STAB 46
  });

  test('Self-Destruct / Explosion halve defense in Gen 1–3', () => {
    for (const gen of [1, 2, 3]) {
      expect(dmg({ power: 170, moveEffect: 'EXPLOSION' }, gen)).toBe(226); // 22·170·100/50/50 = 149, +2, STAB
    }
  });
});

describe('gen 1', () => {
  test('Light Screen doubles the Special stat', () => {
    expect(dmg(special('WATER', { field: { lightScreen: true } }), 1)).toBe(28); // 880/50 = 17, +2 = 19, STAB 28
  });
  test('crit ignores burn and Reflect', () => {
    expect(dmg({ isCrit: true, attacker: { status: 'BURNED' }, field: { reflect: true } }, 1)).toBe(103);
  });
  test('base damage caps at 997 before +2', () => {
    expect(dmg({ level: 100, power: 250, attacker: { types: ['FIRE'], stats: { attack: 255 } }, defender: { stats: { defense: 1 } } }, 1)).toBe(999);
  });
  test('the random factor only applies at 2+ damage', () => {
    // (0+2)·10·1/255 = 0, +2 = 2; Normal vs Rock ·0.5 = 1; 1 is not randomised.
    const o = { level: 1, power: 10, randomRoll: 217, attacker: { types: ['FIRE'], stats: { attack: 1 } }, defender: { types: ['ROCK'], stats: { defense: 255 } } };
    expect(dmg(o, 1)).toBe(1);
  });
});

describe('gen 2', () => {
  test('Thick Club doubles Attack for Cubone/Marowak only', () => {
    expect(dmg({ attacker: { holdEffect: 'THICK_CLUB', species: 'MAROWAK' } }, 2)).toBe(108); // 70+2, STAB
    expect(dmg({ attacker: { holdEffect: 'THICK_CLUB', species: 'PIKACHU' } }, 2)).toBe(55);
  });
  test('Light Ball doubles Special Attack for Pikachu', () => {
    expect(dmg(special('ELECTRIC', { attacker: { holdEffect: 'LIGHT_BALL', species: 'PIKACHU' } }), 2)).toBe(108);
  });
  test('Metal Powder ×1.5 Defense for Ditto', () => {
    expect(dmg({ defender: { holdEffect: 'METAL_POWDER', species: 'DITTO' } }, 2)).toBe(37); // 1173/50 = 23, +2 = 25, STAB 37
  });
  test('type-boost item ×1.1 after the base formula', () => {
    expect(dmg({ attacker: { holdEffect: 'NORMAL_POWER', holdParam: 10 } }, 2)).toBe(60); // 35·1.1 = 38, +2 = 40, STAB 60
  });
  test('stats above 255 are both divided by 4', () => {
    expect(dmg({ attacker: { stats: { attack: 400 } } }, 2)).toBe(213); // 100 vs 25: 7040/50 = 140, +2, STAB 213
  });
  test('rain halves Solar Beam; sun halves Water', () => {
    const beam = special('GRASS', { moveId: 76, power: 120 });
    expect(dmg(beam, 2)).toBe(81); //                               2640/50 = 52, +2 = 54, STAB 81
    expect(dmg({ ...beam, field: { weather: 'RAIN' } }, 2)).toBe(40); // 54·0.5 = 27, STAB 40
    expect(dmg(special('WATER', { field: { weather: 'SUN' } }), 2)).toBe(27); // 37·0.5 = 18, STAB 27
  });
  test('a type multiplier never takes damage below 1', () => {
    const o = { level: 1, power: 10, attacker: { types: ['FIRE'], stats: { attack: 1 } }, defender: { types: ['ROCK'], stats: { defense: 255 } } };
    expect(dmg(o, 2)).toBe(1);
  });
  test('Rage ×(counter + 1) after type effectiveness, before the random factor', () => {
    expect(dmg({ rageMultiplier: 3 }, 2)).toBe(165); // 55·3
    expect(dmg({ rageMultiplier: 3, randomRoll: 217 }, 2)).toBe(140); // 165·217/255
    expect(dmg({ rageMultiplier: 3 }, 3)).toBe(55); // Gen 2 only
  });
});

describe('gen 3', () => {
  test.each([
    ['Huge Power ×2 Attack', { attacker: { ability: 'HUGE_POWER' } }, 108], //   70+2, STAB
    ['Hustle ×1.5 Attack', { attacker: { ability: 'HUSTLE' } }, 81], //         52+2, STAB
    ['Guts ×1.5 Attack when statused', { attacker: { ability: 'GUTS', status: 'POISONED' } }, 81],
    ['Marvel Scale ×1.5 Defense when statused', { defender: { ability: 'MARVEL_SCALE', status: 'BURNED' } }, 37], // 23+2, STAB
    ['badge boost ×1.1 Attack', { attacker: { badgeBoost: { attack: true } } }, 60], // 38+2, STAB
    ['Helping Hand ×1.5 after +2', { attacker: { helpingHand: true } }, 82], // 37·1.5 = 55, STAB 82
    ['dmgMultiplier after +2', { dmgMultiplier: 2 }, 111], //                      74, STAB 111
    ['random roll 8', { randomRoll: 8 }, 50], //                                  55·92/100
    ['Foresight: Normal hits Ghost', { defender: { types: ['GHOST'], foresight: true } }, 55],
  ])('%s', (_, o, expected) => {
    expect(dmg(o, 3)).toBe(expected);
  });

  test.each([
    ['Thick Fat halves Fire Sp. Atk', special('FIRE', { defender: { ability: 'THICK_FAT' } }), 28], // 17+2, STAB
    ['Plus/Minus ×1.5 Sp. Atk', special('ELECTRIC', { attacker: { ability: 'PLUS', plusMinus: true } }), 81],
    ['Soul Dew ×1.5 Sp. Atk for Latios', special('PSYCHIC', { attacker: { holdEffect: 'SOUL_DEW', species: 'LATIOS' } }), 81],
    ['Deep Sea Scale ×2 Sp. Def for Clamperl', special('WATER', { defender: { holdEffect: 'DEEP_SEA_SCALE', species: 'CLAMPERL' } }), 28],
    ['Mud Sport halves Electric power', special('ELECTRIC', { field: { mudSport: true } }), 28],
    ['Water Sport halves Fire power', special('FIRE', { field: { waterSport: true } }), 28],
    ['Charge ×2 Electric after +2', special('ELECTRIC', { attacker: { charged: true } }), 111],
    ['Flash Fire ×1.5 before +2', special('FIRE', { attacker: { flashFire: true } }), 81], // 52+2, STAB
    ['Light Screen halves (singles)', special('WATER', { field: { lightScreen: true } }), 28],
    ['burn does not affect special moves', special('WATER', { attacker: { status: 'BURNED' } }), 55],
    ['sandstorm halves Solar Beam', special('GRASS', { moveId: 76, power: 120, field: { weather: 'SANDSTORM' } }), 42], // 26+2, STAB
  ])('%s', (_, o, expected) => {
    expect(dmg(o, 3)).toBe(expected);
  });

  test('Blaze ×1.5 power at or below 1/3 HP', () => {
    const blaze = hp => special('FIRE', { attacker: { ability: 'BLAZE', hp } });
    expect(dmg(blaze(33), 3)).toBe(81); // power 120
    expect(dmg(blaze(34), 3)).toBe(55);
  });

  test('Struggle skips STAB and type', () => {
    expect(dmg({ moveId: 165, power: 50, defender: { types: ['ROCK'] } }, 3)).toBe(24); // 22+2
  });

  test('??? type moves deal only the +2', () => {
    expect(dmg({ moveType: 'MYSTERY', attacker: { types: ['FIRE'] } }, 3)).toBe(2);
  });
});

describe('gen 4+ (modern)', () => {
  test('category, not type, picks the stats', () => {
    const o = special('WATER', { attacker: { stats: { attack: 200 } } });
    expect(dmg({ ...o, category: 'PHYSICAL' }, 4)).toBe(108); // 70+2, STAB
    expect(dmg({ ...o, category: 'SPECIAL' }, 4)).toBe(55);
  });
  test('spread ×0.75 with two defenders', () => {
    expect(dmg({ spread: true, field: { doubles: true, defendersAlive: 2 } }, 4)).toBe(40); // 27, STAB 40
  });
  test('burn ×0.5 on physical moves; Guts skips it and raises Attack ×1.5', () => {
    expect(dmg({ attacker: { status: 'BURNED' } }, 4)).toBe(27);
    expect(dmg({ attacker: { status: 'BURNED', ability: 'GUTS' } }, 4)).toBe(81);
  });
  test('Reflect ×0.5 singles, ×2/3 doubles; crits ignore it', () => {
    expect(dmg({ field: { reflect: true } }, 4)).toBe(27);
    expect(dmg({ field: { reflect: true, doubles: true, defendersAlive: 2 } }, 4)).toBe(36);
    expect(dmg({ isCrit: true, field: { reflect: true } }, 4)).toBe(111);
  });
  test('weather ×1.5 / ×0.5', () => {
    expect(dmg(special('WATER', { category: 'SPECIAL', field: { weather: 'RAIN' } }), 4)).toBe(82); // 55, STAB 82
    expect(dmg(special('FIRE', { category: 'SPECIAL', field: { weather: 'RAIN' } }), 4)).toBe(27); // 18, STAB 27
  });
});

describe('calcMoveDamage battle features (Gen 3 formula)', () => {
  test('physicalSpecialSplit: a Ghost move with a SPECIAL category uses Sp. Atk', () => {
    const o = { moveType: 'GHOST', category: 'SPECIAL', attacker: { stats: { attack: 200 } } };
    expect(dmg(o, 3)).toBeGreaterThan(dmg({ moveType: 'GHOST', category: 'SPECIAL' }, 3));
    expect(dmg(o, withFeatures(3, { physicalSpecialSplit: true }))).toBe(dmg({ moveType: 'GHOST', category: 'SPECIAL' }, 3));
  });

  test('useModernCritMultiplier ×1.5: 37 → 55, STAB 82 (×2: 74, STAB 111)', () => {
    expect(dmg({ isCrit: true }, 3)).toBe(111);
    expect(dmg({ isCrit: true }, withFeatures(3, { useModernCritMultiplier: true }))).toBe(82);
  });

  test('useModernSpreadMultiplier ×0.75: 35 → 26 +2, STAB 42 (×0.5: 17 +2, STAB 28)', () => {
    const o = { spread: true, field: { doubles: true, defendersAlive: 2 } };
    expect(dmg(o, 3)).toBe(28);
    expect(dmg(o, withFeatures(3, { useModernSpreadMultiplier: true }))).toBe(42);
  });

  test('typeChart modern: Dragon into Fairy does nothing', () => {
    const o = { moveType: 'DRAGON', defender: { types: ['FAIRY'] } };
    expect(calcMoveDamage(input(o), withFeatures(3, { typeChart: 'modern' }))).toMatchObject({ damage: 0, immune: true });
  });

  test('legendsStatus: frostbite halves special moves only; a drowsy target takes a third more', () => {
    const on = withFeatures(3, { legendsStatus: true });
    const fire = { moveType: 'FIRE', defender: { types: ['NORMAL'] } };
    const frozen = { attacker: { status: 'FROZEN' } };
    expect(dmg({ ...fire, ...frozen }, on)).toBe(Math.floor(dmg(fire, 3) / 2));
    expect(dmg(frozen, on)).toBe(dmg({}, 3));
    expect(dmg({ defender: { status: 'SLEEP' } }, on)).toBe(Math.floor(dmg({}, 3) * 4 / 3));
    expect(dmg({ ...fire, ...frozen }, 3)).toBe(dmg(fire, 3));
  });

  test('no features: identical to the plain generation', () => {
    expect(dmg({ isCrit: true }, withFeatures(3))).toBe(dmg({ isCrit: true }, 3));
  });
});

describe('badge boosts (mechanics/badges.js)', () => {
  const atkBadge = { attacker: { badgeBoost: { attack: 1 } } };
  test.each([1, 2])('gen %i: ×9/8 on the staged Attack', gen => {
    expect(dmg(atkBadge, gen)).toBe(61); // 112: 1971/50 = 39, +2 = 41, STAB 61
  });
  test('gen 1: Special badge on a special move', () => {
    expect(dmg(special('WATER', { attacker: { badgeBoost: { spAttack: 1 } } }), 1)).toBe(61);
  });
  test.each([1, 2])('gen %i: a crit that uses the unmodified stats ignores the boost', gen => {
    expect(dmg({ ...atkBadge, isCrit: true }, gen)).toBe(dmg({ isCrit: true }, gen));
  });
  test('gen 2: the Glacier Badge bug skips Sp. Def unless the staged Sp. Atk is in range', () => {
    const glacier = spAtk => special('WATER', { defender: { badgeBoost: { spAttack: 1, spDefense: 1 }, stats: { spAttack: spAtk } } });
    expect(dmg(glacier(100), 2)).toBe(55); //  no boost
    expect(dmg(glacier(250), 2)).toBe(49); //  def 112: 1571/50 = 31, +2 = 33, STAB 49
    expect(dmg(glacier(100), withFeatures(2, { faithfulBugsGen2: false }))).toBe(49);
  });
  test('gen 4+: only with the badgeBoosts feature', () => {
    expect(dmg(atkBadge, 4)).toBe(55);
    expect(dmg(atkBadge, withFeatures(4, { badgeBoosts: 'gen3' }))).toBe(60);
  });
});
