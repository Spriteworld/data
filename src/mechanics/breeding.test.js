import {
  daycareCompatibility, eggOf, eggMoveset, createEgg, breedEgg, hatchEgg, collectMon, daycareLevels, daycareCost,
  boardMon, eggAppears, offspringRoll, firstStage, COMPATIBILITY,
} from './breeding.js';
import { expForLevel } from './exp.js';
import { createDex } from '../dex/dex.js';
import { buildStoredMon } from '../pokemon/buildMon.js';
import { genderFromPersonality } from '../pokemon/personality.js';
import { getEggMoves } from '../learnsets/eggMoves/index.js';
import { EGG_MOVES } from '../learnsets/eggMoves/gen3.js';
import { getMoveDef } from '../moves/moveDefs.js';

const dex = createDex({ game: 'POKEMON FIRE' });
const ME = { tid: 1, sid: 2 };
const THEM = { tid: 9, sid: 9 };
const move = name => getMoveDef(name).id;
const mon = (species, gender, extra = {}) => ({
  ...buildStoredMon(species, 20, { dex, gender, ot: ME }), ...extra,
});
const M = 'MALE';
const F = 'FEMALE';
const seeded = (seed) => {
  let s = seed;
  return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
};

describe('egg moves (pokefirered egg_moves.h)', () => {
  test('first stages only, and every id is a move', () => {
    expect(getEggMoves(1)).toContain(move('Petal Dance'));
    expect(getEggMoves(2)).toEqual([]);
    for (const list of Object.values(EGG_MOVES)) for (const id of list) expect(getMoveDef(id)).toBeTruthy();
  });

  test('a world species made from another takes its egg moves', () => {
    const d = createDex({ pokemon: { 10001: { copyOf: 'bulbasaur', name: 'leafbud' } } });
    expect(d.getEggMoves('leafbud')).toEqual(getEggMoves(1));
  });
});

describe('compatibility (GetDaycareCompatibilityScore)', () => {
  test.each([
    ['same species, same OT', mon(25, M), mon(25, F), COMPATIBILITY.MEDIUM],
    ['same species, different OT', mon(25, M), mon(25, F, THEM), COMPATIBILITY.MAX],
    ['different species, same OT', mon(25, M), mon(19, F), COMPATIBILITY.LOW],
    ['different species, different OT', mon(25, M), mon(19, F, THEM), COMPATIBILITY.MEDIUM],
    ['same gender', mon(25, M), mon(25, M), 0],
    ['no shared egg group', mon(25, M), mon(16, F), 0],
    ['Undiscovered', mon(150, null), mon(132, null), 0],
    ['two Ditto', mon(132, null), mon(132, null, THEM), 0],
    ['Ditto, same OT', mon(132, null), mon(25, M), COMPATIBILITY.LOW],
    ['Ditto, different OT, genderless', mon(81, null), mon(132, null, THEM), COMPATIBILITY.MEDIUM],
    ['two genderless', mon(81, null), mon(81, null, THEM), 0],
    ['an egg', mon(25, M), mon(25, F, { isEgg: true }), 0],
  ])('%s', (_, a, b, score) => {
    expect(daycareCompatibility(a, b, dex)).toBe(score);
    expect(daycareCompatibility(b, a, dex)).toBe(score);
  });

  test('the roll: a score is about the percent chance', () => {
    expect(eggAppears(20, () => 0.19)).toBe(true);
    expect(eggAppears(20, () => 0.21)).toBe(false);
    expect(eggAppears(0, () => 0)).toBe(false);
    expect(offspringRoll(() => 0)).toBe(1);
    expect(offspringRoll(() => 0.99999)).toBeLessThanOrEqual(0xFFFE);
  });
});

describe('what the egg is', () => {
  test("the mother's family from its first stage; the father is the other", () => {
    const [father, mother] = [mon(6, M), mon(3, F)];
    expect(eggOf([father, mother], 1, dex)).toEqual({ species: 1, mother, father });
    expect(firstStage(26, dex)).toBe(172);
  });

  test('a world without the baby gives the first stage it has', () => {
    expect(firstStage(26, createDex({ game: 'POKEMON FIRE', species: [25, 26] }))).toBe(25);
  });

  test("Ditto gives the other's species, and only a female partner isn't the father", () => {
    const ditto = mon(132, null);
    const [male, female] = [mon(3, M), mon(3, F)];
    expect(eggOf([ditto, male], 1, dex)).toMatchObject({ species: 1, father: male });
    expect(eggOf([ditto, female], 1, dex)).toMatchObject({ species: 1, father: ditto });
  });

  test('Nidoran♀ and Illumise eggs can be the male species', () => {
    const parents = [mon(29, F), mon(32, M)];
    expect(eggOf(parents, 0x0001, dex).species).toBe(29);
    expect(eggOf(parents, 0x8001, dex).species).toBe(32);
    expect(eggOf([mon(314, F), mon(313, M)], 0x8001, dex).species).toBe(313);
  });

  test('Wynaut and Azurill need their incense', () => {
    const [m, f] = [mon(202, M), mon(202, F)];
    expect(eggOf([m, f], 1, dex).species).toBe(202);
    expect(eggOf([m, { ...f, item: 'lax_incense' }], 1, dex).species).toBe(360);
    expect(eggOf([mon(184, M, { item: 'sea_incense' }), mon(184, F)], 1, dex).species).toBe(298);
    expect(eggOf([mon(184, M, { item: 'lax_incense' }), mon(184, F)], 1, dex).species).toBe(183);
  });
});

describe('the egg', () => {
  const known = (...names) => names.map(n => ({ id: move(n), pp: 1, ppUps: 0 }));

  test('its moves: own, egg moves, machines, shared level-up moves; a full set drops the first', () => {
    const father = mon(6, M, { moves: known('Petal Dance', 'Toxic', 'Solar Beam', 'Flamethrower') });
    const mother = mon(3, F, { moves: known('Solar Beam') });
    // Tackle, Growl → Petal Dance → Toxic → SolarBeam (TM22, and shared) pushes Tackle out.
    expect(eggMoveset(1, father, mother, dex)).toEqual(['Growl', 'Petal Dance', 'Toxic', 'Solar Beam'].map(move));
  });

  test('three IVs come from the parents, and the personality keeps the offspring roll', () => {
    const iv = n => ({ hp: n, attack: n, defense: n, spAttack: n, spDefense: n, speed: n });
    const parents = [mon(25, M, { ivs: iv(77) }), mon(25, F, { ivs: iv(88) })];
    const egg = breedEgg(parents, 0x1234, { dex, ot: ME, rng: seeded(5), pid: 42 });
    expect(Object.values(egg.ivs).filter(v => v === 77 || v === 88)).toHaveLength(3);
    expect(egg.personality & 0xFFFF).toBe(0x1234);
    expect(egg.gender).toBe(genderFromPersonality(egg.personality, dex.getEntry(172).gender));
    expect(egg).toMatchObject({ pid: 42, species: 172, level: 5, isEgg: true, friendship: 10, metLevel: 0, ...ME });
  });

  test('a gift egg, and one of a species the world lacks', () => {
    expect(createEgg('togepi', { dex, ot: ME })).toMatchObject({ species: 175, isEgg: true, friendship: 10 });
    expect(createEgg(175, { dex: createDex({ game: 'POKEMON FIRE', species: [1] }), ot: ME })).toBeNull();
  });

  test('hatching', () => {
    const egg = createEgg(1, { dex, ot: ME });
    const out = hatchEgg(egg, { metLocation: 'ROUTE 5', otName: 'RED' });
    expect(out).toMatchObject({ species: 1, level: 5, friendship: 120, metLevel: 0, metLocation: 'ROUTE 5', otName: 'RED' });
    expect(out).not.toHaveProperty('isEgg');
    expect(out.ivs).toEqual(egg.ivs);
    expect(out.personality).toBe(egg.personality);
  });
});

describe('boarding', () => {
  const entry = dex.getEntry(1);
  const at = level => mon(1, M, { level, exp: expForLevel(entry.growth, level) });

  test('1 EXP a step; the cost is ¥100 and ¥100 a level', () => {
    const steps = expForLevel(entry.growth, 12) - expForLevel(entry.growth, 10);
    expect(daycareLevels(at(10), steps - 1, dex)).toBe(1);
    expect(daycareLevels(at(10), steps, dex)).toBe(2);
    expect(daycareCost(2)).toBe(300);
    expect(daycareLevels(at(100), 5000, dex)).toBe(0);
    expect(daycareLevels(at(10), 1e6, dex, 15)).toBe(5);
  });

  test('comes back with its levels and moves, healthy, and not evolved', () => {
    const before = { ...at(18), hp: 0, status: 'POISONED', moves: [33, 45, 73, 22].map(id => ({ id, pp: 3, ppUps: 0 })) };
    const after = collectMon(before, expForLevel(entry.growth, 20) - before.exp, dex);
    expect(after).toMatchObject({ species: 1, level: 20 });
    expect(after.moves.map(m => m.id)).toEqual([45, 73, 22, move('Razor Leaf')]);
    expect(after.hp).toBeUndefined();
    expect(after.status).toBeUndefined();
    expect(before.moves).toHaveLength(4);
    expect(before.level).toBe(18);
  });

  test('EXP stops at the level cap', () => {
    expect(collectMon(at(14), 1e6, dex, 15)).toMatchObject({ level: 15, exp: expForLevel(entry.growth, 15) });
  });

  test('PP is restored on the way in', () => {
    expect(boardMon({ moves: [{ id: 33, pp: 0, ppUps: 1 }] }).moves).toEqual([{ id: 33, pp: 42, ppUps: 1 }]);
  });
});
