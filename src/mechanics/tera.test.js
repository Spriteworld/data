/**
 * Terastallization (mechanics/tera.js): Tera STAB and the 60-power floor, and Tera STAB through calcMoveDamage.
 *
 * Damage vector (as in abilityDamage.test.js): L50, 80 BP, 100 vs 100, max roll, into a Normal defender:
 * 22·80·100/100/50 = 35, +2 = 37 before STAB.
 */
import { calcMoveDamage } from '../pokemon/utilities/calcDamage.js';
import { abilitySet } from './abilityDamage.js';
import { teraStabMod, teraPowerFloor, STELLAR, TERA_TYPES } from './tera.js';
import { feature } from './features.js';

const none = abilitySet([]);
const adapt = abilitySet(['ADAPTABILITY']);
/** A Charizard-like attacker (Fire/Flying) Terastallized into `teraType`. */
const zard = (teraType, o = {}) => ({
  baseTypes: ['FIRE', 'FLYING'], types: teraType && teraType !== STELLAR ? [teraType] : ['FIRE', 'FLYING'], teraType, ...o,
});

describe('teraStabMod', () => {
  test('not Terastallized: ×1.5 for its types, ×2 with Adaptability, none otherwise', () => {
    expect(teraStabMod({ types: ['FIRE'] }, 'FIRE', none)).toEqual([3, 2]);
    expect(teraStabMod({ types: ['FIRE'] }, 'fire', adapt)).toEqual([2, 1]);
    expect(teraStabMod({ types: ['FIRE'] }, 'WATER', none)).toBeNull();
  });

  test('a Tera type it already had: ×2, ×2.25 with Adaptability', () => {
    expect(teraStabMod(zard('FIRE'), 'FIRE', none)).toEqual([2, 1]);
    expect(teraStabMod(zard('FIRE'), 'FIRE', adapt)).toEqual([9, 4]);
  });

  test('a new Tera type: ×1.5 (×2 with Adaptability); its old types keep ×1.5, Adaptability or not', () => {
    expect(teraStabMod(zard('GRASS'), 'GRASS', none)).toEqual([3, 2]);
    expect(teraStabMod(zard('GRASS'), 'GRASS', adapt)).toEqual([2, 1]);
    expect(teraStabMod(zard('GRASS'), 'FIRE', none)).toEqual([3, 2]);
    expect(teraStabMod(zard('GRASS'), 'FLYING', adapt)).toEqual([3, 2]);
    expect(teraStabMod(zard('GRASS'), 'WATER', none)).toBeNull();
  });

  test('Stellar: the first move of each type ×2 for its types, ×4915/4096 for others; then ×1.5 or none', () => {
    expect(teraStabMod(zard(STELLAR, { stellarBoost: true }), 'FIRE', none)).toEqual([2, 1]);
    expect(teraStabMod(zard(STELLAR, { stellarBoost: true }), 'WATER', none)).toEqual([4915, 4096]);
    expect(teraStabMod(zard(STELLAR), 'FIRE', none)).toEqual([3, 2]);
    expect(teraStabMod(zard(STELLAR), 'WATER', none)).toBeNull();
    expect(teraStabMod(zard(STELLAR, { stellarBoost: true }), 'FIRE', adapt)).toEqual([2, 1]);
  });
});

describe('teraPowerFloor', () => {
  const tera = { teraType: 'FIRE', types: ['FIRE'] };
  test('a Tera-type move under 60 power hits with 60', () => {
    expect(teraPowerFloor(40, tera, { moveType: 'FIRE' })).toBe(60);
    expect(teraPowerFloor(75, tera, { moveType: 'FIRE' })).toBe(75);
  });

  test('not for other types, raised priority, multi-hit or worked-out power, or before Terastallizing', () => {
    expect(teraPowerFloor(40, tera, { moveType: 'WATER' })).toBe(40);
    expect(teraPowerFloor(40, tera, { moveType: 'FIRE', priority: 1 })).toBe(40);
    expect(teraPowerFloor(20, tera, { moveType: 'FIRE', multiHit: true })).toBe(20);
    expect(teraPowerFloor(20, tera, { moveType: 'FIRE', variablePower: true })).toBe(20);
    expect(teraPowerFloor(40, { types: ['FIRE'] }, { moveType: 'FIRE' })).toBe(40);
    expect(teraPowerFloor(0, tera, { moveType: 'FIRE' })).toBe(0);
  });

  test('Stellar: the floor is for its own types', () => {
    const stellar = { teraType: STELLAR, types: ['FIRE', 'FLYING'] };
    expect(teraPowerFloor(40, stellar, { moveType: 'FLYING' })).toBe(60);
    expect(teraPowerFloor(40, stellar, { moveType: 'WATER' })).toBe(40);
  });
});

describe('terastallization battle feature', () => {
  test('on from Gen 9', () => {
    expect(feature(8, 'terastallization')).toBe(false);
    expect(feature(9, 'terastallization')).toBe(true);
  });
});

describe('calcMoveDamage with Tera STAB', () => {
  const STATS = { attack: 100, defense: 100, spAttack: 100, spDefense: 100 };
  const hit = (attacker, moveType, gen = 9) => calcMoveDamage({
    level: 50, power: 80, moveType, category: 'SPECIAL',
    attacker: { hp: 100, maxHp: 100, stats: STATS, ...attacker },
    defender: { types: ['NORMAL'], hp: 100, maxHp: 100, stats: STATS },
  }, gen);

  test('Gen 9: ×1.5 plain, ×2 into a type it had, none for an off type', () => {
    expect(hit({ types: ['FIRE', 'FLYING'] }, 'FIRE').damage).toBe(55);
    expect(hit(zard('FIRE'), 'FIRE')).toMatchObject({ damage: 74, stab: true });
    expect(hit(zard('FIRE'), 'WATER')).toMatchObject({ damage: 37, stab: false });
    expect(hit(zard(STELLAR, { stellarBoost: true }), 'WATER')).toMatchObject({ damage: 44, stab: true });
  });

  test('the Gen 3 formula takes Tera STAB too', () => {
    expect(hit(zard('FIRE'), 'FIRE', 3).damage).toBe(2 * hit({ types: ['NORMAL'] }, 'FIRE', 3).damage);
  });
});

describe('TERA_TYPES', () => {
  test('is the eighteen types and Stellar', () => {
    expect(TERA_TYPES).toHaveLength(19);
    expect(TERA_TYPES).toEqual(expect.arrayContaining(['FIRE', 'FAIRY', 'STELLAR']));
    expect(TERA_TYPES).not.toContain('???');
  });
});
