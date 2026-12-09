import * as GAMES from '../../games.js';
import { GAME_INFO, generationForGame, dexForGame } from './games.js';
import { getPokedexByGameId } from './getPokedexByGameId.js';
import { GAME_DEXES } from '../gameDexes.js';

describe('GAME_INFO', () => {
  test.each(Object.entries(GAMES).filter(([, v]) => typeof v === 'string'))('%s is listed with a generation and a dex', (_, game) => {
    expect(GAME_INFO[game]).toBeDefined();
    expect(generationForGame(game)).toBeGreaterThanOrEqual(1);
    expect(Object.keys(dexForGame(game)).length).toBeGreaterThan(0);
  });
  test('getPokedexByGameId and generationForGame read the same row', () => {
    expect(getPokedexByGameId(GAMES.POKEMON_FIRE_RED)).toBe(GAME_DEXES.frlg);
    expect(generationForGame(GAMES.POKEMON_FIRE_RED)).toBe(3);
    expect(generationForGame(GAMES.POKEMON_BRILLIANT_DIAMOND)).toBe(8);
  });
  test('unknown games', () => {
    expect(generationForGame('NOPE')).toBe(3);
    expect(dexForGame('NOPE')).toBeNull();
    expect(() => getPokedexByGameId('NOPE')).toThrow();
  });
});
