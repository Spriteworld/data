import { GAME_DEXES } from '../gameDexes.js';
import * as GAMES from '../../games.js';

const {
  rby: RBY, gsc: GSC, rse: RSE, frlg: FRLG, dp: DP, plat: PLAT, hgss: HGSS, bw: BW, b2w2: B2W2,
  xy: XY, oras: ORAS, sm: SM, usum: USUM, lgpe: LGPE, swsh: SWSH, sv: SV, champions: CHAMPIONS,
} = GAME_DEXES;

/**
 * The one table of games: which generation each belongs to and which regional dex
 * it uses. generationForGame and getPokedexByGameId both read it.
 * (BDSP and Legends Arceus use the Platinum dex until they get their own.)
 * @type {Object.<string, {generation:number, dex:object}>}
 */
const g = (generation, dex, ...games) => games.map(game => [game, { generation, dex }]);
export const GAME_INFO = Object.freeze(Object.fromEntries([
  ...g(1, RBY, GAMES.POKEMON_RED, GAMES.POKEMON_BLUE, GAMES.POKEMON_GREEN, GAMES.POKEMON_YELLOW),
  ...g(2, GSC, GAMES.POKEMON_GOLD, GAMES.POKEMON_SILVER, GAMES.POKEMON_CRYSTAL),
  ...g(3, RSE, GAMES.POKEMON_RUBY, GAMES.POKEMON_SAPPHIRE, GAMES.POKEMON_EMERALD),
  ...g(3, FRLG, GAMES.POKEMON_FIRE_RED, GAMES.POKEMON_LEAF_GREEN),
  ...g(4, DP, GAMES.POKEMON_DIAMOND, GAMES.POKEMON_PEARL),
  ...g(4, PLAT, GAMES.POKEMON_PLATINUM),
  ...g(4, HGSS, GAMES.POKEMON_HEART_GOLD, GAMES.POKEMON_SOUL_SILVER),
  ...g(5, BW, GAMES.POKEMON_BLACK, GAMES.POKEMON_WHITE),
  ...g(5, B2W2, GAMES.POKEMON_BLACK_2, GAMES.POKEMON_WHITE_2),
  ...g(6, XY, GAMES.POKEMON_X, GAMES.POKEMON_Y),
  ...g(6, ORAS, GAMES.POKEMON_OMEGA_RUBY, GAMES.POKEMON_ALPHA_SAPPHIRE),
  ...g(7, SM, GAMES.POKEMON_SUN, GAMES.POKEMON_MOON),
  ...g(7, USUM, GAMES.POKEMON_ULTRA_SUN, GAMES.POKEMON_ULTRA_MOON),
  ...g(7, LGPE, GAMES.POKEMON_LETS_GO_PIKACHU, GAMES.POKEMON_LETS_GO_EEVEE),
  ...g(8, SWSH, GAMES.POKEMON_SWORD, GAMES.POKEMON_SHIELD),
  ...g(8, PLAT, GAMES.POKEMON_BRILLIANT_DIAMOND, GAMES.POKEMON_SHINING_PEARL, GAMES.POKEMON_LEGENDS_ARCEUS),
  ...g(9, SV, GAMES.POKEMON_SCARLET, GAMES.POKEMON_VIOLET),
  ...g(9, CHAMPIONS, GAMES.POKEMON_CHAMPIONS),
]));

/**
 * Generation number a game belongs to.
 * @param {string} gameId - A GAMES value
 * @param {number} [fallback=3] - Returned for unknown games
 * @returns {number}
 */
export function generationForGame(gameId, fallback = 3) {
  return GAME_INFO[gameId]?.generation ?? fallback;
}

/**
 * The regional dex a game uses, or null for an unknown game.
 * @param {string} gameId - A GAMES value
 * @returns {object|null}
 */
export function dexForGame(gameId) {
  return GAME_INFO[gameId]?.dex ?? null;
}
