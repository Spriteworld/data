import { getMovesByGameId, getAllMoves } from './index';
import { movesForGen, allMoves } from './moveLists.js';
import { GAMES } from '../index';

describe('getMovesByGameId works', () => {
  let expected = {
    [GAMES.POKEMON_BLUE]: 1,
    [GAMES.POKEMON_RED]: 1,
    [GAMES.POKEMON_GREEN]: 1,
    [GAMES.POKEMON_YELLOW]: 1,
    [GAMES.POKEMON_GOLD]: 2,
    [GAMES.POKEMON_SILVER]: 2,
    [GAMES.POKEMON_CRYSTAL]: 2,
    [GAMES.POKEMON_RUBY]: 3,
    [GAMES.POKEMON_SAPPHIRE]: 3,
    [GAMES.POKEMON_FIRE_RED]: 3,
    [GAMES.POKEMON_LEAF_GREEN]: 3,
    [GAMES.POKEMON_EMERALD]: 3,
    [GAMES.POKEMON_DIAMOND]: 4,
    [GAMES.POKEMON_PEARL]: 4,
    [GAMES.POKEMON_PLATINUM]: 4,
    [GAMES.POKEMON_HEART_GOLD]: 4,
    [GAMES.POKEMON_SOUL_SILVER]: 4,
    [GAMES.POKEMON_BLACK]: 5,
    [GAMES.POKEMON_WHITE]: 5,
    [GAMES.POKEMON_BLACK_2]: 5,
    [GAMES.POKEMON_WHITE_2]: 5,
    [GAMES.POKEMON_X]: 6,
    [GAMES.POKEMON_Y]: 6,
    [GAMES.POKEMON_OMEGA_RUBY]: 6,
    [GAMES.POKEMON_ALPHA_SAPPHIRE]: 6,
    [GAMES.POKEMON_SUN]: 7,
    [GAMES.POKEMON_MOON]: 7,
    [GAMES.POKEMON_ULTRA_SUN]: 7,
    [GAMES.POKEMON_ULTRA_MOON]: 7,
    [GAMES.POKEMON_LETS_GO_PIKACHU]: 1,
    [GAMES.POKEMON_LETS_GO_EEVEE]: 1,
    [GAMES.POKEMON_SWORD]: 8,
    [GAMES.POKEMON_SHIELD]: 8,
  };
  Object.keys(expected).forEach(game => {
    test(game+' has expected movedex', () => {
      expect(getMovesByGameId(game)).toBe(movesForGen(expected[game]));
    });
  });

  test('Champions has every move', () => {
    expect(getMovesByGameId(GAMES.POKEMON_CHAMPIONS)).toBe(allMoves());
    expect(getAllMoves()).toBe(allMoves());
  });

  test('pokemon test returns an error', () => {
    expect(() => getMovesByGameId('test')).toThrow('GameId "test" is invalid!');
  });
});
