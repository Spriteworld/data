/**
 * Gen 4 / 5 ability damage modifiers (mechanics/abilityDamage.js) through calcMoveDamage.
 *
 * Shared vector (as in calcDamage.gen.test.js): L50 (level factor 22), 80 BP, 100 vs 100, a Normal attacker
 * using a Normal move into a Water defender, max roll: 22·80·100/100/50 = 35, +2 = 37, STAB 55.
 */
import { calcMoveDamage } from '../pokemon/utilities/calcDamage.js';
import { withFeatures } from './features.js';
import {
  IGNORABLE_ABILITIES, abilitySet, targetAbilities, readStage, abilityStatDelta, hasMoldBreaker,
} from './abilityDamage.js';

const STATS = { attack: 100, defense: 100, spAttack: 100, spDefense: 100 };
const side = (o = {}) => ({ types: ['NORMAL'], hp: 100, maxHp: 100, ...o, stats: { ...STATS, ...o.stats } });
const input = (o = {}) => ({
  level: 50, power: 80, moveType: 'NORMAL',
  ...o,
  attacker: side(o.attacker),
  defender: side({ types: ['WATER'], ...o.defender }),
});
const dmg = (o, gen = 3) => calcMoveDamage(input(o), gen).damage;
const special = (type, o = {}) => ({
  moveType: type, ...o,
  attacker: { types: [type], ...o.attacker },
  defender: { types: ['NORMAL'], ...o.defender },
});

describe('abilityDamage: base power (Gen 3 formula)', () => {
  test.each([
    ['Technician ×1.5 at 60 power', { power: 60, attacker: { ability: 'TECHNICIAN' } }, 61], // 90 BP: 39+2, STAB
    ['Technician does nothing above 60', { power: 61, attacker: { ability: 'TECHNICIAN' } }, 42],
    ['Iron Fist ×1.2 on punches', { punch: true, attacker: { ability: 'IRON_FIST' } }, 66], // 96 BP: 42+2
    ['Iron Fist ignores other moves', { attacker: { ability: 'IRON_FIST' } }, 55],
    ['Reckless ×1.2 on recoil moves', { moveEffect: 'DOUBLE_EDGE', attacker: { ability: 'RECKLESS' } }, 66],
    ['Rivalry ×1.25 on the same gender', { attacker: { ability: 'RIVALRY', gender: 'MALE' }, defender: { gender: 'MALE' } }, 69],
    ['Rivalry ×0.75 on the other gender', { attacker: { ability: 'RIVALRY', gender: 'MALE' }, defender: { gender: 'FEMALE' } }, 42],
    ['Rivalry does nothing against a genderless foe', { attacker: { ability: 'RIVALRY', gender: 'MALE' }, defender: { gender: 'GENDERLESS' } }, 55],
    ['Sheer Force ×1.3 on moves with a secondary effect', { sheerForce: true, attacker: { ability: 'SHEER_FORCE' } }, 70], // 104 BP
    ['Analytic ×1.3 when moving last', { lastToMove: true, attacker: { ability: 'ANALYTIC' } }, 70],
    ['Toxic Boost ×1.5 physical while poisoned', { attacker: { ability: 'TOXIC_BOOST', status: 'POISONED' } }, 81],
    ['Sand Force ×1.3 Rock in sandstorm', {
      moveType: 'ROCK', field: { weather: 'SANDSTORM' },
      attacker: { types: ['ROCK'], ability: 'SAND_FORCE' }, defender: { types: ['NORMAL'] },
    }, 70],
    ['Dry Skin takes Fire ×1.25', special('FIRE', { defender: { ability: 'DRY_SKIN' } }), 69],
    ['Heatproof halves Fire', special('FIRE', { defender: { ability: 'HEATPROOF' } }), 28],
    ['Flare Boost ×1.5 special while burned', special('WATER', { attacker: { ability: 'FLARE_BOOST', status: 'BURNED' } }), 81],
  ])('%s', (_, o, expected) => {
    expect(dmg(o)).toBe(expected);
  });
});

describe('abilityDamage: stats and stages', () => {
  test.each([
    ['Solar Power ×1.5 Sp. Atk in sun', special('GRASS', { attacker: { ability: 'SOLAR_POWER' }, field: { weather: 'SUN' } }), 81],
    ['an ally\'s Flower Gift ×1.5 Attack in sun', { field: { weather: 'SUN' }, attacker: { allyAbilities: ['FLOWER_GIFT'] } }, 81],
    ['Flower Gift ×1.5 Sp. Def in sun', special('GRASS', { defender: { ability: 'FLOWER_GIFT' }, field: { weather: 'SUN' } }), 37],
    ['Slow Start halves Attack while it runs', { attacker: { ability: 'SLOW_START', slowStart: true } }, 28],
    ['Slow Start after its turns', { attacker: { ability: 'SLOW_START' } }, 55],
    ['Defeatist halves Attack at half HP', { attacker: { ability: 'DEFEATIST', hp: 50 } }, 28],
    ['Defeatist above half HP', { attacker: { ability: 'DEFEATIST', hp: 51 } }, 55],
    ['Unaware ignores the attacker\'s stages', { attacker: { stages: { attack: 2 } }, defender: { ability: 'UNAWARE' } }, 55],
    ['the attacker\'s Unaware ignores the target\'s stages', { attacker: { ability: 'UNAWARE' }, defender: { stages: { defense: 6 } } }, 55],
    ['Simple doubles stages up to abilityGen 4', { attacker: { ability: 'SIMPLE', stages: { attack: 1 } } }, 108], // +2: 70+2
  ])('%s', (_, o, expected) => {
    expect(dmg(o)).toBe(expected);
  });

  test('Simple reads stages as stored from abilityGen 5', () => {
    const o = { attacker: { ability: 'SIMPLE', stages: { attack: 1 } } };
    expect(dmg(o, withFeatures(3, { abilityGen: 5 }))).toBe(81); // +1: 52+2
    expect(dmg(o, 5)).toBe(81);
  });
});

describe('abilityDamage: final multipliers', () => {
  const rock = { defender: { types: ['ROCK'] } };
  const fighting = { moveType: 'FIGHTING', attacker: { types: ['FIGHTING'] }, defender: { types: ['NORMAL'] } };
  test.each([
    ['Tinted Lens doubles not-very-effective hits', { ...rock, attacker: { ability: 'TINTED_LENS' } }, 54], // 27 ×2
    ['Filter ×0.75 on super-effective hits', { ...fighting, defender: { types: ['NORMAL'], ability: 'FILTER' } }, 82], // 110 ×3/4
    ['Solid Rock ×0.75 on super-effective hits', { ...fighting, defender: { types: ['NORMAL'], ability: 'SOLID_ROCK' } }, 82],
    ['Filter ignores neutral hits', { defender: { ability: 'FILTER' } }, 55],
    ['Multiscale halves at full HP', { defender: { ability: 'MULTISCALE' } }, 27],
    ['Multiscale below full HP', { defender: { ability: 'MULTISCALE', hp: 99 } }, 55],
    ['an ally\'s Friend Guard ×0.75', { defender: { allyAbilities: ['FRIEND_GUARD'] } }, 41],
    ['Sniper ×1.5 more on a crit', { isCrit: true, attacker: { ability: 'SNIPER' } }, 166], // 74, STAB 111, ×3/2
    ['Adaptability: STAB ×2', { attacker: { ability: 'ADAPTABILITY' } }, 74],
    ['Scrappy: Normal hits Ghost', { attacker: { ability: 'SCRAPPY' }, defender: { types: ['GHOST'] } }, 55],
  ])('%s', (_, o, expected) => {
    expect(dmg(o)).toBe(expected);
  });

  test('Infiltrator ignores Reflect and Light Screen', () => {
    const reflect = { field: { reflect: true } };
    expect(dmg(reflect)).toBe(28);
    expect(dmg({ ...reflect, attacker: { ability: 'INFILTRATOR' } })).toBe(55);
    expect(dmg({ ...reflect, attacker: { ability: 'INFILTRATOR' } }, 5)).toBe(55);
    expect(dmg(special('WATER', { field: { lightScreen: true }, attacker: { ability: 'INFILTRATOR' } }))).toBe(55);
  });

  test('the same modifiers in the modern formula (floored)', () => {
    expect(dmg({ power: 60, attacker: { ability: 'TECHNICIAN' } }, 5)).toBe(61);
    expect(dmg({ ...fighting, defender: { types: ['NORMAL'], ability: 'FILTER' } }, 5)).toBe(82);
    expect(dmg({ ...rock, attacker: { ability: 'TINTED_LENS' } }, 5)).toBe(54);
    expect(dmg({ attacker: { ability: 'ADAPTABILITY' } }, 4)).toBe(74);
  });
});

describe('abilityDamage: Mold Breaker', () => {
  test('ignores Levitate, Thick Fat and Wonder Guard', () => {
    const mb = { ability: 'MOLD_BREAKER' };
    expect(dmg({ moveType: 'GROUND', attacker: { types: ['GROUND'], ...mb }, defender: { types: ['NORMAL'], ability: 'LEVITATE' } })).toBe(55);
    expect(dmg(special('FIRE', { attacker: mb, defender: { ability: 'THICK_FAT' } }))).toBe(55);
    expect(dmg({ attacker: { ability: 'TERAVOLT' }, defender: { types: ['NORMAL'], ability: 'WONDER_GUARD' } })).toBe(55);
    expect(dmg({ attacker: { ability: 'TURBOBLAZE' }, defender: { ability: 'MULTISCALE' } })).toBe(55);
  });

  test('without it Levitate and Wonder Guard still block', () => {
    const r = calcMoveDamage(input({ moveType: 'GROUND', defender: { ability: 'LEVITATE' } }), 3);
    expect(r).toMatchObject({ damage: 0, immuneBy: 'LEVITATE' });
    expect(calcMoveDamage(input({ defender: { types: ['NORMAL'], ability: 'WONDER_GUARD' } }), 5).immuneBy).toBe('WONDER_GUARD');
  });

  test('targetAbilities keeps abilities Mold Breaker cannot ignore', () => {
    const d = abilitySet(['LEVITATE', 'SPEED_BOOST']);
    expect([...targetAbilities(abilitySet('MOLD_BREAKER'), d)]).toEqual(['SPEED_BOOST']);
    expect(targetAbilities(abilitySet('BLAZE'), d)).toBe(d);
    expect(hasMoldBreaker(['BLAZE', 'TERAVOLT'])).toBe(true);
    expect(IGNORABLE_ABILITIES.has('INTIMIDATE')).toBe(false);
  });
});

describe('abilityDamage: stage helpers', () => {
  test('readStage: Simple caps at ±6; Unaware wins', () => {
    const simple = abilitySet('SIMPLE');
    expect(readStage(4, simple, new Set(), 3)).toBe(6);
    expect(readStage(-2, simple, new Set(), 4)).toBe(-4);
    expect(readStage(2, simple, abilitySet('UNAWARE'), 3)).toBe(0);
  });

  test('abilityStatDelta: Contrary inverts; Simple doubles from abilityGen 5', () => {
    expect(abilityStatDelta(-1, 'CONTRARY', 5)).toBe(1);
    expect(abilityStatDelta(2, 'SIMPLE', 5)).toBe(4);
    expect(abilityStatDelta(2, 'SIMPLE', 4)).toBe(2);
    expect(abilityStatDelta(1, ['BLAZE', 'SIMPLE'], withFeatures(3, { abilityGen: 5 }))).toBe(2);
  });
});
