import * as gen_1 from './gen_1.js';
import * as gen_2 from './gen_2.js';
import * as gen_3 from './gen_3.js';
import * as gen_4 from './gen_4.js';
import * as gen_5 from './gen_5.js';
import * as gen_6 from './gen_6.js';
import * as gen_7 from './gen_7.js';
import * as gen_8 from './gen_8.js';
import * as all from './all.js';
import { GAMES } from '../index.js';
import * as MOVE_CATEGORIES from './definitions.js';

export {
  MOVE_CATEGORIES,
  gen_1,
  gen_2,
  gen_3,
  gen_4,
  gen_5,
  gen_6,
  gen_7,
  gen_8,
  all,
};

/**
 * Returns all moves across all generations.
 * @returns {object} The full moves dictionary.
 */
export function getAllMoves() {
  return all.MOVES;
}

export { MOVE_EFFECTS } from './effects/index.js';
export { MOVE_OVERRIDES } from './overrides/index.js';
export { MOVE_PRIORITIES, getActionPriority } from './priority.js';
export { MULTI_TURN_MOVES } from './multiTurn.js';
export { MULTI_HIT_MOVES, rollHitCount } from './multiHit.js';
export { STAT_STAGE_MULTIPLIERS, ACC_STAGE_MULTIPLIERS, STAT_DISPLAY_NAMES } from './statStages.js';

/**
 * Returns the moves available for a given generation number.
 * @param {number} gen - The generation number (1–8).
 * @returns {object} The moves dictionary for the specified generation.
 */
export function getMovesByGen(gen=8) {
  let moves = {};
  switch(gen) {
    case 1: moves = gen_1.MOVES; break;
    case 2: moves = gen_2.MOVES; break;
    case 3: moves = gen_3.MOVES; break;
    case 4: moves = gen_4.MOVES; break;
    case 5: moves = gen_5.MOVES; break;
    case 6: moves = gen_6.MOVES; break;
    case 7: moves = gen_7.MOVES; break;
    case 8: moves = gen_8.MOVES; break;
    default:
      throw 'Gen "'+ gen +'" is invalid!';
  }
  return moves;
}

/**
 * Returns the moves available for a given game ID.
 * @param {string} gameId - The game identifier from the GAMES enum.
 * @returns {object} The moves dictionary for the specified game.
 */
export function getMovesByGameId(gameId) {
  switch(gameId) {
    case GAMES.POKEMON_BLUE:
    case GAMES.POKEMON_RED:
    case GAMES.POKEMON_GREEN:
    case GAMES.POKEMON_YELLOW:
    case GAMES.POKEMON_LETS_GO_PIKACHU:
    case GAMES.POKEMON_LETS_GO_EEVEE:
      return gen_1.MOVES;

    case GAMES.POKEMON_GOLD:
    case GAMES.POKEMON_SILVER:
    case GAMES.POKEMON_CRYSTAL:
      return gen_2.MOVES;

    case GAMES.POKEMON_RUBY:
    case GAMES.POKEMON_SAPPHIRE:
    case GAMES.POKEMON_FIRE_RED:
    case GAMES.POKEMON_LEAF_GREEN:
    case GAMES.POKEMON_EMERALD:
      return gen_3.MOVES;

    case GAMES.POKEMON_DIAMOND:
    case GAMES.POKEMON_PEARL:
    case GAMES.POKEMON_PLATINUM:
    case GAMES.POKEMON_HEART_GOLD:
    case GAMES.POKEMON_SOUL_SILVER:
      return gen_4.MOVES;

    case GAMES.POKEMON_BLACK:
    case GAMES.POKEMON_WHITE:
    case GAMES.POKEMON_BLACK_2:
    case GAMES.POKEMON_WHITE_2:
      return gen_5.MOVES;

    case GAMES.POKEMON_X:
    case GAMES.POKEMON_Y:
    case GAMES.POKEMON_OMEGA_RUBY:
    case GAMES.POKEMON_ALPHA_SAPPHIRE:
      return gen_6.MOVES;

    case GAMES.POKEMON_SUN:
    case GAMES.POKEMON_MOON:
    case GAMES.POKEMON_ULTRA_SUN:
    case GAMES.POKEMON_ULTRA_MOON:
      return gen_7.MOVES;

    case GAMES.POKEMON_SWORD:
    case GAMES.POKEMON_SHIELD:
    case GAMES.POKEMON_SCARLET:
    case GAMES.POKEMON_VIOLET:
      return gen_8.MOVES;

    case GAMES.POKEMON_CHAMPIONS:
      return all.MOVES;

    default:
      throw 'GameId "' + gameId + '" is invalid!';
  }
}
