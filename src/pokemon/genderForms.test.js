/**
 * Species whose females are a form of their own (Meowstic): the dexes list the male default and a 'Female'
 * form; the species rolls 50:50 and a female takes the form's data (battleSpecies.js GENDER_FORM_RATIO).
 */
import { buildMon, buildStoredMon } from './buildMon.js';
import { getBattleSpecies, femaleFormEntry, GENDER_FORM_RATIO } from '../pokedex/battleSpecies.js';
import { createDex } from '../dex/dex.js';
import { withFeatures } from '../mechanics/features.js';
import { normalizeMon } from './storedMon.js';
import { GENDERS } from '../genders.js';
import { RNG } from '../utilities/rng.js';
import * as GAMES from '../games.js';

const MEOWSTIC = 678;
const ratio = { MALE: 50, FEMALE: 50 };
const asRatio = g => Object.fromEntries(g.map(x => [x.name, x.ratio]));

describe('getBattleSpecies', () => {
  test.each([6, 7, 8, 9])('Gen %i Meowstic is 50:50; as a female she has Competitive, not Prankster', gen => {
    const male = getBattleSpecies(MEOWSTIC, { generation: gen });
    const female = getBattleSpecies(MEOWSTIC, { generation: gen, gender: 'FEMALE' });
    expect(asRatio(male.gender)).toEqual(ratio);
    expect(male.genderRatio).toBe(50);
    expect(male.abilities).not.toContain('COMPETITIVE');
    expect(female.abilities).toContain('COMPETITIVE');
    expect(female.abilities).not.toContain('PRANKSTER');
    expect([female.id, female.displayName, female.baseStats]).toEqual([MEOWSTIC, 'Meowstic', male.baseStats]);
  });
  test('Gen 6 uses X / Y\'s Female form entry', () => {
    expect(getBattleSpecies(MEOWSTIC, { generation: 6, gender: GENDERS.FEMALE }).key).toBe('MEOWSTIC_F');
    expect(getBattleSpecies('Meowstic', { generation: 6, gender: 'F' }).color).toBeUndefined();
  });
  test('other species are unchanged by gender', () => {
    const plain = getBattleSpecies('pikachu', { generation: 6 });
    expect(getBattleSpecies('pikachu', { generation: 6, gender: 'FEMALE' })).toEqual(plain);
    expect(asRatio(plain.gender)).toEqual({ MALE: 50, FEMALE: 50 });
    expect(asRatio(getBattleSpecies('espurr', { generation: 6 }).gender)).toEqual(ratio);
    expect(femaleFormEntry(677, 6)).toBeNull();
    expect(femaleFormEntry(MEOWSTIC, 5)).toBeNull();
  });
  test('a world dex passes the gender through', () => {
    const rules = withFeatures(6, {}, createDex({ game: GAMES.POKEMON_X }));
    expect(getBattleSpecies(MEOWSTIC, { generation: rules, gender: 'FEMALE' }).abilities).toContain('COMPETITIVE');
    expect(getBattleSpecies(MEOWSTIC, { generation: rules }).abilities).toContain('PRANKSTER');
  });
  test('GENDER_FORM_RATIO is frozen and copied into results', () => {
    expect(Object.isFrozen(GENDER_FORM_RATIO)).toBe(true);
    expect(getBattleSpecies(MEOWSTIC, { generation: 6 }).gender).not.toBe(GENDER_FORM_RATIO);
  });
});

describe('buildMon', () => {
  const genders = opts => {
    const rng = new RNG(1234);
    return Array.from({ length: 200 }, () => buildMon(MEOWSTIC, 30, { ...opts, rng }).gender);
  };
  test.each([
    ['X', { game: GAMES.POKEMON_X }],
    ['Sword', { game: GAMES.POKEMON_SWORD }],
    ['an X world dex', { game: GAMES.POKEMON_X, dex: { game: GAMES.POKEMON_X } }],
  ])('a Meowstic in %s rolls female about half the time', (_, opts) => {
    const g = genders(opts);
    const females = g.filter(x => x === GENDERS.FEMALE).length;
    expect(females).toBeGreaterThan(70);
    expect(females).toBeLessThan(130);
    expect(new Set(g)).toEqual(new Set([GENDERS.MALE, GENDERS.FEMALE]));
  });
  test('a female gets one of her form\'s regular abilities, and a forced gender holds', () => {
    const mon = buildStoredMon(MEOWSTIC, 30, { game: GAMES.POKEMON_X, gender: GENDERS.FEMALE, rng: new RNG(5) });
    expect(mon.gender).toBe(GENDERS.FEMALE);
    expect(['KEEN_EYE', 'INFILTRATOR']).toContain(mon.ability);
    expect(buildMon(MEOWSTIC, 30, { game: GAMES.POKEMON_X, gender: GENDERS.MALE, rng: new RNG(5) }).gender).toBe(GENDERS.MALE);
  });
  test('a stored Meowstic without a personality solves one that keeps her gender', () => {
    const mon = normalizeMon({ species: MEOWSTIC, level: 30, game: GAMES.POKEMON_X, gender: 'FEMALE', moves: [] },
      { rng: (r => () => r.nextFloat())(new RNG(3)) });
    expect(mon.gender).toBe(GENDERS.FEMALE);
    expect(mon.personality).toEqual(expect.any(Number));
  });
});
