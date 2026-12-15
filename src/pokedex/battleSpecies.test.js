import { getBattleSpecies } from './battleSpecies.js';
import { POKEDEX as GEN3 } from './gen_3.js';
import { GAME_DEXES } from './gameDexes.js';
import * as GAMES from '../games.js';

const { rse: RSE, frlg: FRLG } = GAME_DEXES;

describe('getBattleSpecies', () => {
  test('resolves Showdown-style names with punctuation and gender suffixes', () => {
    const name = n => getBattleSpecies(n, { generation: 3 })?.id;
    expect(name('Mr. Mime')).toBe(122);
    expect(name('Nidoran-F')).toBe(29);
    expect(name('Nidoran♂')).toBe(32);
    expect(name('Ho-Oh')).toBe(250);
    expect(name("Farfetch’d")).toBe(83);
  });

  test('carries the name players see (Nidoran♀, Mr. Mime), title-cased where the dex has none', () => {
    for (const generation of [1, 3, 9]) {
      const shown = id => getBattleSpecies(id, { generation })?.displayName;
      expect([29, 32, 122, 1].map(shown)).toEqual(['Nidoran♀', 'Nidoran♂', 'Mr. Mime', 'Bulbasaur']);
    }
    expect(getBattleSpecies(83, { generation: 3 }).displayName).toBe("Farfetch'd");
    expect(getBattleSpecies(865, { generation: 8 }).displayName).toBe("Sirfetch'd");
    const gen9 = [439, 474, 669, 772, 785, 866, 984].map(id => getBattleSpecies(id, { generation: 9 })?.displayName);
    expect(gen9).toEqual(['Mime Jr.', 'Porygon-Z', 'Flabébé', 'Type: Null', 'Tapu Koko', 'Mr. Rime', 'Great Tusk']);
    expect([669, 866].map(id => getBattleSpecies(id, { generation: 8 })?.displayName)).toEqual(['Flabébé', 'Mr. Rime']);
  });
  test('gen 1 has a single Special stat; abilities come from Gen 3 (abilities battle feature)', () => {
    const m = getBattleSpecies(150, { generation: 1 });
    expect(m.baseStats.special).toBe(154);
    expect(m.abilities).toEqual(getBattleSpecies(m.id, { generation: 3 }).abilities);
  });
  test('gen 3 has split specials and abilities', () => {
    const m = getBattleSpecies('Mewtwo', { generation: 3 });
    expect(m.baseStats).toMatchObject({ spAttack: 154, spDefense: 90 });
    expect(m.abilities.length).toBeGreaterThan(0);
  });
  test('gen 3 Hoenn species resolve with catch rate and exp', () => {
    const s = getBattleSpecies(292, { generation: 3 });
    expect(s.key).toBe('SHEDINJA');
    expect(s.abilities).toContain('WONDER_GUARD');
    expect(s.catchRate).toBeGreaterThan(0);
  });
  test('every gen 1–3 species resolves', () => {
    for (const [gen, max] of [[1, 151], [2, 251], [3, 386]]) {
      for (let id = 1; id <= max; id++) {
        const s = getBattleSpecies(id, { generation: gen });
        expect(s && s.baseStats.hp > 0).toBe(true);
      }
    }
  });
  test('species from a later generation are null', () => {
    expect(getBattleSpecies(152, { generation: 1 })).toBeNull();
    expect(getBattleSpecies('Victini', { generation: 4 })).toBeNull();
    expect(getBattleSpecies('Chespin', { generation: 5 })).toBeNull();
    expect(getBattleSpecies('Rowlet', { generation: 6 })).toBeNull();
  });
});

describe('getBattleSpecies gen 3 decomp data', () => {
  test('every gen 3 species has abilities, catch rate, exp and EV yield', () => {
    for (let id = 1; id <= 386; id++) {
      const s = getBattleSpecies(id, { generation: 3 });
      expect(s.abilities.length).toBeGreaterThan(0);
      expect(s.catchRate).toBeGreaterThan(0);
      expect(s.baseExp).toBeGreaterThan(0);
      expect(Object.values(s.evYield).reduce((a, b) => a + b, 0)).toBeGreaterThan(0);
    }
  });
  test('Johto species get their gen 3 abilities', () => {
    expect(getBattleSpecies(248, { generation: 3 }).abilities).toEqual(['SAND_STREAM']); // Tyranitar
  });
});

describe('gen 3 dex files carry the decomp battle fields', () => {
  test.each([['gen_3', GEN3, 386], ['rse', RSE, 208], ['frlg', FRLG, 151]])('%s: every entry has abilities, capture rate, EVs, gender', (_, POKEDEX, count) => {
    const entries = Object.values(POKEDEX);
    expect(entries).toHaveLength(count);
    for (const e of entries) {
      expect(e.abilities.length).toBeGreaterThan(0);
      expect(e.capture_rate).toBeGreaterThan(0);
      expect(e.effort_yield.length).toBeGreaterThan(0);
      expect(e.gender.length).toBeGreaterThan(0);
    }
  });
  test('gender ratio and alternate forms', () => {
    expect(getBattleSpecies(1, { generation: 3 }).genderRatio).toBe(12.5);
    expect(getBattleSpecies(81, { generation: 3 }).genderRatio).toBe(-1); // Magnemite
    expect(RSE.DEOXYS_ATTACK.types).toEqual(['PSYCHIC']);
    expect(Object.values(RSE.DEOXYS_ATTACK.base_stats)[1]).toBe(180); // attack
    expect(RSE.CASTFORM_SUNNY.types).toEqual(['FIRE']);
  });
});

describe('getBattleSpecies gen 4–9', () => {
  test('every species up to the generation resolves, with gen 4–7 battle fields', () => {
    for (const [gen, max] of [[4, 493], [5, 649], [6, 721], [7, 809], [8, 905], [9, 1025]]) {
      for (let id = 1; id <= max; id++) {
        const s = getBattleSpecies(id, { generation: gen });
        expect(s && s.id === id && s.baseStats.hp > 0).toBe(true);
        if (gen <= 7) {
          expect(s.abilities.length).toBeGreaterThan(0);
          expect(s.catchRate).toBeGreaterThan(0);
          expect(s.weight).toBeGreaterThan(0);
        }
      }
    }
  });
  test('the generation\'s own values', () => {
    expect(getBattleSpecies('Pikachu', { generation: 5 }).baseStats.defense).toBe(30);
    expect(getBattleSpecies('Pikachu', { generation: 6 }).baseStats.defense).toBe(40);
    expect(getBattleSpecies('Clefairy', { generation: 6 }).types).toEqual(['FAIRY']);
    expect(getBattleSpecies('Kyogre', { generation: 6 }).catchRate).toBe(3); // ORAS
    expect(getBattleSpecies('Gengar', { generation: 6 }).abilities).toEqual(['LEVITATE']);
    expect(getBattleSpecies('Gengar', { generation: 7 }).abilities).toEqual(['CURSED_BODY']);
    expect(getBattleSpecies('Rowlet', { generation: 7 }).weight).toBe(1.5);
  });
  test('a game\'s regional dex, forms included', () => {
    expect(getBattleSpecies('Charizard-Mega-X', { game: GAMES.POKEMON_X, generation: 6 })?.types).toEqual(['FIRE', 'DRAGON']);
    expect(getBattleSpecies('Rattata-Alola', { game: GAMES.POKEMON_SUN, generation: 7 })?.types).toEqual(['DARK', 'NORMAL']);
  });
});

