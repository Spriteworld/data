import { movesForGen, allMoves } from './moveLists.js';
import * as GAMES from '../games.js';

/**
 * Returns all moves across all generations (each with its latest generation's values).
 * @returns {import('./Move.js').default[]}
 */
export function getAllMoves() {
  return allMoves();
}

/**
 * Returns the moves available for a given game ID.
 * @param {string} gameId - The game identifier from the GAMES enum.
 * @returns {import('./Move.js').default[]} The game's generation's moves (Let's Go: the Gen 1 list).
 */
export function getMovesByGameId(gameId) {
  switch(gameId) {
    case GAMES.POKEMON_BLUE:
    case GAMES.POKEMON_RED:
    case GAMES.POKEMON_GREEN:
    case GAMES.POKEMON_YELLOW:
    case GAMES.POKEMON_LETS_GO_PIKACHU:
    case GAMES.POKEMON_LETS_GO_EEVEE:
      return movesForGen(1);

    case GAMES.POKEMON_GOLD:
    case GAMES.POKEMON_SILVER:
    case GAMES.POKEMON_CRYSTAL:
      return movesForGen(2);

    case GAMES.POKEMON_RUBY:
    case GAMES.POKEMON_SAPPHIRE:
    case GAMES.POKEMON_FIRE_RED:
    case GAMES.POKEMON_LEAF_GREEN:
    case GAMES.POKEMON_EMERALD:
      return movesForGen(3);

    case GAMES.POKEMON_DIAMOND:
    case GAMES.POKEMON_PEARL:
    case GAMES.POKEMON_PLATINUM:
    case GAMES.POKEMON_HEART_GOLD:
    case GAMES.POKEMON_SOUL_SILVER:
      return movesForGen(4);

    case GAMES.POKEMON_BLACK:
    case GAMES.POKEMON_WHITE:
    case GAMES.POKEMON_BLACK_2:
    case GAMES.POKEMON_WHITE_2:
      return movesForGen(5);

    case GAMES.POKEMON_X:
    case GAMES.POKEMON_Y:
    case GAMES.POKEMON_OMEGA_RUBY:
    case GAMES.POKEMON_ALPHA_SAPPHIRE:
      return movesForGen(6);

    case GAMES.POKEMON_SUN:
    case GAMES.POKEMON_MOON:
    case GAMES.POKEMON_ULTRA_SUN:
    case GAMES.POKEMON_ULTRA_MOON:
      return movesForGen(7);

    case GAMES.POKEMON_SWORD:
    case GAMES.POKEMON_SHIELD:
      return movesForGen(8);

    case GAMES.POKEMON_SCARLET:
    case GAMES.POKEMON_VIOLET:
      return movesForGen(9);

    case GAMES.POKEMON_CHAMPIONS:
      return allMoves();

    default:
      throw 'GameId "' + gameId + '" is invalid!';
  }
}
