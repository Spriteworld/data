import { GAME_DEXES, NATIONAL_DEXES } from '../gameDexes';
import { GAMES } from '../../index';
import { GENERATION_RANGES } from '../generations';
import { getPokedexByGameId, getPokedexByGeneration } from './getPokedexByGameId';

describe('getPokedexByGameId works', () => {
  let expected = {
    [GAMES.POKEMON_BLUE]: GAME_DEXES.rby,
    [GAMES.POKEMON_RED]: GAME_DEXES.rby,
    [GAMES.POKEMON_GREEN]: GAME_DEXES.rby,
    [GAMES.POKEMON_YELLOW]: GAME_DEXES.rby,
    [GAMES.POKEMON_GOLD]: GAME_DEXES.gsc,
    [GAMES.POKEMON_SILVER]: GAME_DEXES.gsc,
    [GAMES.POKEMON_CRYSTAL]: GAME_DEXES.gsc,
    [GAMES.POKEMON_RUBY]: GAME_DEXES.rse,
    [GAMES.POKEMON_SAPPHIRE]: GAME_DEXES.rse,
    [GAMES.POKEMON_EMERALD]: GAME_DEXES.rse,
    [GAMES.POKEMON_FIRE_RED]: GAME_DEXES.frlg,
    [GAMES.POKEMON_LEAF_GREEN]: GAME_DEXES.frlg,
    [GAMES.POKEMON_DIAMOND]: GAME_DEXES.dp,
    [GAMES.POKEMON_PEARL]: GAME_DEXES.dp,
    [GAMES.POKEMON_PLATINUM]: GAME_DEXES.plat,
    [GAMES.POKEMON_HEART_GOLD]: GAME_DEXES.hgss,
    [GAMES.POKEMON_SOUL_SILVER]: GAME_DEXES.hgss,
    [GAMES.POKEMON_BLACK]: GAME_DEXES.bw,
    [GAMES.POKEMON_WHITE]: GAME_DEXES.bw,
    [GAMES.POKEMON_BLACK_2]: GAME_DEXES.b2w2,
    [GAMES.POKEMON_WHITE_2]: GAME_DEXES.b2w2,
    [GAMES.POKEMON_X]: GAME_DEXES.xy,
    [GAMES.POKEMON_Y]: GAME_DEXES.xy,
    [GAMES.POKEMON_OMEGA_RUBY]: GAME_DEXES.oras,
    [GAMES.POKEMON_ALPHA_SAPPHIRE]: GAME_DEXES.oras,
    [GAMES.POKEMON_SUN]: GAME_DEXES.sm,
    [GAMES.POKEMON_MOON]: GAME_DEXES.sm,
    [GAMES.POKEMON_ULTRA_SUN]: GAME_DEXES.usum,
    [GAMES.POKEMON_ULTRA_MOON]: GAME_DEXES.usum,
    [GAMES.POKEMON_LETS_GO_PIKACHU]: GAME_DEXES.lgpe,
    [GAMES.POKEMON_LETS_GO_EEVEE]: GAME_DEXES.lgpe,
    [GAMES.POKEMON_SWORD]: GAME_DEXES.swsh,
    [GAMES.POKEMON_SHIELD]: GAME_DEXES.swsh,
  };
  Object.keys(expected).forEach(game => {
    test(game+' has expected pokedex', () => {
      expect(getPokedexByGameId(game)).toBe(expected[game]);
    });
  });

  test('pokemon test returns an error', () => {
    expect(() => getPokedexByGameId('test')).toThrow('GameId "test" is invalid!');
  });
});

describe('getPokedexByGameId — later games', () => {
  test.each([
    [GAMES.POKEMON_BRILLIANT_DIAMOND, GAME_DEXES.plat],
    [GAMES.POKEMON_SHINING_PEARL, GAME_DEXES.plat],
    [GAMES.POKEMON_LEGENDS_ARCEUS, GAME_DEXES.plat],
    [GAMES.POKEMON_SCARLET, GAME_DEXES.sv],
    [GAMES.POKEMON_VIOLET, GAME_DEXES.sv],
    [GAMES.POKEMON_CHAMPIONS, GAME_DEXES.champions],
  ])('%s has expected pokedex', (game, dex) => {
    expect(getPokedexByGameId(game)).toBe(dex);
  });

  test('every GAMES value resolves to a pokedex', () => {
    for (const game of Object.values(GAMES)) {
      expect(getPokedexByGameId(game)).toBeObject();
    }
  });
});

describe('getPokedexByGeneration', () => {
  const ids = list => list.map(p => p.nat_dex_id);
  const isSorted = arr => arr.every((v, i) => i === 0 || arr[i - 1] <= v);

  test.each(Object.entries(GENERATION_RANGES))('generation %s stays inside its nat-dex range, sorted', (gen, range) => {
    const list = getPokedexByGeneration(Number(gen));
    expect(list.length).toBeGreaterThan(0);
    for (const id of ids(list)) {
      expect(id).toBeGreaterThanOrEqual(range.min);
      expect(id).toBeLessThanOrEqual(range.max);
    }
    expect(isSorted(ids(list))).toBe(true);
  });

  test.each(Object.entries(GENERATION_RANGES))('generation %s has every species of its range', (gen, { min, max }) => {
    const have = new Set(ids(getPokedexByGeneration(Number(gen))));
    for (let id = min; id <= max; id++) expect(have.has(id)).toBe(true);
  });

  test('generation 1 is exactly Bulbasaur (1) through Mew (151)', () => {
    expect(ids(getPokedexByGeneration(1))).toEqual(Array.from({ length: 151 }, (_, i) => i + 1));
  });

  test('generation 2 is exactly Chikorita (152) through Celebi (251)', () => {
    expect(ids(getPokedexByGeneration(2))).toEqual(Array.from({ length: 100 }, (_, i) => i + 152));
  });

  test('generation 3 starts at Treecko and ends at Deoxys', () => {
    const list = getPokedexByGeneration(3);
    expect(list[0].species).toBe('treecko');
    expect(list[list.length - 1].nat_dex_id).toBe(386);
  });

  test('\'all\' returns the full Gen 9 dex unfiltered', () => {
    const all = getPokedexByGeneration('all');
    expect(all).toEqual(Object.values(NATIONAL_DEXES[9]));
    expect(Math.min(...ids(all))).toBe(1);
    expect(Math.max(...ids(all))).toBe(1025);
  });

  test('throws for an unknown generation', () => {
    expect(() => getPokedexByGeneration(0)).toThrow('Generation "0" is invalid!');
    expect(() => getPokedexByGeneration(10)).toThrow('Generation "10" is invalid!');
    expect(() => getPokedexByGeneration('1')).toThrow('Generation "1" is invalid!');
  });
});
