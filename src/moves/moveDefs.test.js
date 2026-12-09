import { getMoveDef, getAllMoveDefs, normalizeMoveKey } from './moveDefs.js';

describe('getMoveDef', () => {
  test('resolves renamed moves by their other names', () => {
    expect(getMoveDef('Vise Grip', 3).name).toBe(getMoveDef('Vice Grip', 3).name);
    expect(getMoveDef('Hi Jump Kick', 1).name).toBe(getMoveDef('High Jump Kick', 1).name);
    expect(getMoveDef('Faint Attack', 3).name).toBe(getMoveDef('Feint Attack', 3).name);
    expect(getMoveDef('SmellingSalt', 3).name).toBe(getMoveDef('Smelling Salts', 3).name);
    expect(getMoveDef('Faint Attack', 1)).toBeNull();
  });
  test('looks up by id and by any name spelling', () => {
    expect(getMoveDef(85, 3).name).toBe(getMoveDef('Thunderbolt', 3).name);
    expect(normalizeMoveKey('Vice-Grip')).toBe('vicegrip');
  });
  test('gen 1 Bite is Normal and physical; gen 3 Bite is Dark and special', () => {
    expect(getMoveDef(44, 1)).toMatchObject({ type: 'NORMAL', category: 'PHYSICAL' });
    expect(getMoveDef(44, 3)).toMatchObject({ type: 'DARK', category: 'SPECIAL' });
  });
  test("reads battle meta from the gen's Move instance", () => {
    expect(getMoveDef(98, 3)).toMatchObject({ priority: 1, flags: expect.arrayContaining(['CONTACT']) }); // Quick Attack
    expect(getMoveDef(2, 3).critStage).toBe(1); // Karate Chop
    expect(getMoveDef(57, 3).target).toBe('ALL_NEAR_ENEMIES'); // Surf: both foes in Gen 3
    expect(getMoveDef(89, 3).target).toBe('ALL_NEAR_OTHERS'); // Earthquake hits the ally too
  });
  test('Bounce: charge, then a 30% paralysis (pokeemerald BattleScript_SecondTurnSemiInvulnerable)', () => {
    const names = getMoveDef('bounce', 3).attrs.map(a => a.constructor.name);
    expect(names).toEqual(['ChargeAttr', 'StatusEffectAttr']);
    expect(getMoveDef('fly', 3).attrs.map(a => a.constructor.name)).toEqual(['ChargeAttr']);
  });

  test('returns null for moves not in the generation', () => {
    expect(getMoveDef(200, 1)).toBeNull();
  });
});

describe('per-generation overrides', () => {
  test.each([[1, 165], [2, 251], [3, 354]])('gen %i has %i move defs', (gen, count) => {
    expect(getAllMoveDefs(gen)).toHaveLength(count);
  });
  test('Bite: gen 1 10% / threshold 26, gen 2 threshold 76, gen 3+ 30%', () => {
    expect(getMoveDef(44, 1)).toMatchObject({ effectChance: 10, effectThreshold: 26 });
    expect(getMoveDef(44, 2)).toMatchObject({ effectChance: 30, effectThreshold: 76 });
    expect(getMoveDef(44, 3)).toMatchObject({ effectChance: 30, effect: 'FLINCH_HIT' });
    expect(getMoveDef(44, 3).effectThreshold).toBeUndefined();
  });
  test('Spit Up: Gen 3 base power 100 (pokeemerald), multiplied by the stockpile count', () => {
    expect(getMoveDef(255, 3)).toMatchObject({ power: 100, effect: 'SPIT_UP' });
  });
  test('latest-gen base: Gen 4+ moves carry modern meta', () => {
    expect(getMoveDef('Shadow Sneak', 4)).toMatchObject({ priority: 1, flags: expect.arrayContaining(['CONTACT']) });
    expect(getMoveDef('Night Slash', 4).critStage).toBe(1);
  });
});
