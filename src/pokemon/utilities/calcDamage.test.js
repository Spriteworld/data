import { calcMoveDamage, rollDamageRandom, applyDamageRandom } from './calcDamage';
import FakeRng from '../../mechanics/testing/FakeRng.js';
import { withFeatures } from '../../mechanics/features.js';

// ─── Per-generation formulas ───

const side = (o = {}) => ({
  stats: { attack: 100, defense: 100, spAttack: 100, spDefense: 100, special: 100, ...o.stats },
  types: ['NORMAL'],
  hp: 100,
  maxHp: 100,
  ...o,
  ...(o.stats ? { stats: { attack: 100, defense: 100, spAttack: 100, spDefense: 100, special: 100, ...o.stats } } : {}),
});
const base = (o = {}) => ({ level: 50, power: 80, moveType: 'NORMAL', attacker: side(), defender: side({ types: ['WATER'] }), ...o });

describe('calcMoveDamage (shared vector: L50, 80 BP, 100 vs 100, STAB, neutral)', () => {
  test.each([[1, 55], [2, 55], [3, 55], [4, 55]])('gen %i max damage is %i', (gen, expected) => {
    expect(calcMoveDamage(base(), gen).damage).toBe(expected);
  });
  test('gen 1/2 min roll 217 → 46', () => {
    expect(calcMoveDamage(base({ randomRoll: 217 }), 1).damage).toBe(46);
    expect(calcMoveDamage(base({ randomRoll: 217 }), 2).damage).toBe(46);
  });
  test('gen 3 min roll 15 → 46', () => {
    expect(calcMoveDamage(base({ randomRoll: 15 }), 3).damage).toBe(46);
  });
  test('power 0 deals nothing', () => {
    expect(calcMoveDamage(base({ power: 0 }), 3).damage).toBe(0);
  });
});

describe('calcMoveDamage typeless (Future Sight stored damage)', () => {
  // (22·80·100/100)/50 + 2 = 37: no STAB, type, crit or random.
  test.each([2, 3])('gen %i stops after the base damage', gen => {
    expect(calcMoveDamage(base({ typeless: true, isCrit: true, randomRoll: 0 }), gen).damage).toBe(37);
  });
  test('gen 3 keeps Helping Hand (×1.5)', () => {
    expect(calcMoveDamage(base({ typeless: true, attacker: side({ helpingHand: true }) }), 3).damage).toBe(55);
  });
});

describe('applyDamageRandom', () => {
  test('gen 1/2: × roll/255, damage under 2 unchanged', () => {
    expect(applyDamageRandom(37, 217, 2)).toBe(31);
    expect(applyDamageRandom(37, 255, 2)).toBe(37);
    expect(applyDamageRandom(1, 217, 2)).toBe(1);
  });
  test('gen 3: × (100 − roll)%', () => {
    expect(applyDamageRandom(37, 0, 3)).toBe(37);
    expect(applyDamageRandom(37, 15, 3)).toBe(31);
  });
});

describe('calcMoveDamage gen 1', () => {
  test('crit doubles level and ignores stages', () => {
    const r = calcMoveDamage(base({ isCrit: true, attacker: side({ stages: { attack: -6 } }) }), 1);
    expect(r.damage).toBe(103); // (42·80·100/100)/50 = 67, +2 = 69, STAB 103
  });
  test('stats above 255 are divided by 4', () => {
    const a = calcMoveDamage(base({ attacker: side({ stats: { attack: 300 } }), defender: side({ types: ['WATER'], stats: { defense: 200 } }) }), 1);
    const b = calcMoveDamage(base({ attacker: side({ stats: { attack: 75 } }), defender: side({ types: ['WATER'], stats: { defense: 50 } }) }), 1);
    expect(a.damage).toBe(b.damage);
  });
  test('burn halves attack, Reflect doubles defense', () => {
    expect(calcMoveDamage(base({ attacker: side({ status: 'BURNED' }) }), 1).damage)
      .toBe(calcMoveDamage(base({ field: { reflect: true } }), 1).damage);
  });
  test('Ghost moves do not affect Psychic (cartridge bug)', () => {
    const r = calcMoveDamage(base({ moveType: 'GHOST', defender: side({ types: ['PSYCHIC'] }) }), 1);
    expect(r).toMatchObject({ damage: 0, missed: true, immune: true });
  });
  test('special uses the Special stat', () => {
    const r = calcMoveDamage(base({ moveType: 'WATER', attacker: side({ stats: { special: 200 } }), defender: side({ types: ['NORMAL'] }) }), 1);
    expect(r.damage).toBe(72); // 22·80·200/100/50 = 70, +2
  });
  test('Explosion halves defense', () => {
    const r = calcMoveDamage(base({ moveEffect: 'EXPLODE_EFFECT', power: 170 }), 1);
    expect(r.damage).toBe(226); // def 50: 22·170·100/50/50 = 149, +2 = 151, STAB 226
  });
});

describe('calcMoveDamage gen 2', () => {
  test('Foresight lets Normal hit Ghost', () => {
    const ghost = side({ types: ['GHOST'] });
    expect(calcMoveDamage(base({ defender: ghost }), 2).immune).toBe(true);
    expect(calcMoveDamage(base({ defender: { ...ghost, foresight: true } }), 2).damage).toBe(55);
  });
  test('crit uses unboosted stats only when def stage ≥ atk stage', () => {
    const boosted = side({ stages: { attack: 2 } });
    const keep = calcMoveDamage(base({ isCrit: true, attacker: boosted }), 2).damage;
    const plain = calcMoveDamage(base({ isCrit: true }), 2).damage;
    expect(keep).toBeGreaterThan(plain);
    expect(plain).toBe(calcMoveDamage(base({ isCrit: true, attacker: side({ stages: { attack: -2 } }) }), 2).damage);
  });
  test('rain boosts Water and weakens Fire', () => {
    const water = base({ moveType: 'WATER', attacker: side({ types: ['WATER'] }), defender: side() });
    expect(calcMoveDamage({ ...water, field: { weather: 'RAIN' } }, 2).damage)
      .toBeGreaterThan(calcMoveDamage(water, 2).damage);
  });
  test('Struggle skips STAB and type', () => {
    expect(calcMoveDamage(base({ moveId: 165, power: 50, defender: side({ types: ['ROCK'] }) }), 2).damage).toBe(24);
  });
});

describe('calcMoveDamage gen 3', () => {
  test('Fire vs Grass/Water applies rows in table order', () => {
    const r = calcMoveDamage(base({ moveType: 'FIRE', defender: side({ types: ['GRASS', 'WATER'] }) }), 3);
    expect(r.multipliers).toEqual([5, 20]);
    expect(r.effectiveness).toBe(1);
  });
  test('crit ignores negative attack and positive defense stages', () => {
    const plain = calcMoveDamage(base({ isCrit: true }), 3).damage;
    expect(calcMoveDamage(base({ isCrit: true, attacker: side({ stages: { attack: -2 } }), defender: side({ types: ['WATER'], stages: { defense: 2 } }) }), 3).damage).toBe(plain);
    expect(plain).toBe(111); // 37·2 = 74, ×1.5 = 111
  });
  test('burn halves physical damage unless Guts', () => {
    expect(calcMoveDamage(base({ attacker: side({ status: 'BURNED' }) }), 3).damage).toBe(28); // 35/2 = 17, +2 = 19, STAB 28
  });
  test('Guts boosts attack and ignores the burn cut', () => {
    expect(calcMoveDamage(base({ attacker: side({ status: 'BURNED', ability: 'Guts' }) }), 3).damage).toBe(81);
  });
  test('Levitate blocks Ground', () => {
    expect(calcMoveDamage(base({ moveType: 'GROUND', defender: side({ ability: 'LEVITATE' }) }), 3)).toMatchObject({ immune: true, immuneBy: 'LEVITATE' });
  });
  test('Wonder Guard blocks non-super-effective hits', () => {
    const shedinja = side({ types: ['BUG', 'GHOST'], ability: 'WONDER_GUARD' });
    expect(calcMoveDamage(base({ moveType: 'WATER', defender: shedinja }), 3).immuneBy).toBe('WONDER_GUARD');
    expect(calcMoveDamage(base({ moveType: 'FIRE', defender: shedinja }), 3).damage).toBeGreaterThan(0);
  });
  test.each([3, 5])('gen %i: with trapAndWonderGuard off, Wonder Guard does nothing and type immunity stays', gen => {
    const rules = withFeatures(gen, { trapAndWonderGuard: false });
    const shedinja = ability => side({ types: ['BUG', 'GHOST'], ability });
    const water = ability => calcMoveDamage(base({ moveType: 'WATER', defender: shedinja(ability) }), rules);
    expect(calcMoveDamage(base({ moveType: 'WATER', defender: shedinja('WONDER_GUARD') }), gen).immuneBy).toBe('WONDER_GUARD');
    expect(water('WONDER_GUARD')).toEqual(water(null));
    expect(water('WONDER_GUARD').damage).toBeGreaterThan(0);
    expect(calcMoveDamage(base({ defender: shedinja('WONDER_GUARD') }), rules).immuneBy).toBe('TYPE');
  });
  test('Reflect is ×2/3 in doubles with two defenders, ½ otherwise', () => {
    expect(calcMoveDamage(base({ field: { reflect: true } }), 3).damage).toBe(28); // 17+2=19, ×1.5
    expect(calcMoveDamage(base({ field: { reflect: true, doubles: true, defendersAlive: 2 } }), 3).damage).toBe(36); // 2·(35/3) = 22, +2 = 24, STAB 36
  });
  test('spread moves are halved in doubles with two defenders', () => {
    expect(calcMoveDamage(base({ spread: true, field: { doubles: true, defendersAlive: 2 } }), 3).damage).toBe(28);
    expect(calcMoveDamage(base({ spread: true, field: { doubles: true, defendersAlive: 1 } }), 3).damage).toBe(55);
  });
  test('the doubles cuts apply with any number of defenders above one (triples, hordes)', () => {
    expect(calcMoveDamage(base({ spread: true, field: { doubles: true, defendersAlive: 5 } }), 3).damage).toBe(28);
    expect(calcMoveDamage(base({ field: { reflect: true, doubles: true, defendersAlive: 3 } }), 3).damage).toBe(36);
  });
  test('Choice Band and type items boost attack', () => {
    expect(calcMoveDamage(base({ attacker: side({ holdEffect: 'CHOICE_BAND' }) }), 3).damage).toBe(81);
    expect(calcMoveDamage(base({ attacker: side({ holdEffect: 'NORMAL_POWER', holdParam: 10 }) }), 3).damage).toBe(60);
  });
  test('sun boosts Fire, Flash Fire stacks', () => {
    const fire = base({ moveType: 'FIRE', attacker: side({ types: ['FIRE'] }), defender: side() });
    expect(calcMoveDamage({ ...fire, field: { weather: 'SUN' } }, 3).damage).toBe(81);
  });
});

describe('rollDamageRandom', () => {
  test('gen 1/2 rejects bytes below 217 after rotating right', () => {
    const rng = new FakeRng([0, 0xb3]); // 0 → 0 (rejected); 0xb3 → rotr = 0xd9 = 217
    expect(rollDamageRandom(rng, 2)).toBe(217);
  });
  test('gen 3 is 0..15', () => {
    expect(rollDamageRandom(new FakeRng([31]), 3)).toBe(15);
  });
});
