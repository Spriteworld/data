import * as DEX_RBY from '../rby.js';
import * as DEX_GSC from '../gsc.js';
import * as DEX_RSE from '../rse.js';
import * as DEX_FRLG from '../frlg.js';
import * as DEX_DP from '../dp.js';
import * as DEX_PLAT from '../plat.js';
import * as DEX_HGSS from '../hgss.js';
import * as DEX_BW from '../bw.js';
import * as DEX_B2W2 from '../b2w2.js';
import * as DEX_XY from '../xy.js';
import * as DEX_ORAS from '../oras.js';
import * as DEX_SM from '../sm.js';
import * as DEX_USUM from '../usum.js';
import * as DEX_LGPE from '../lgpe.js';
import * as DEX_SWSH from '../swsh.js';
import * as DEX_SV from '../sv.js';
import * as DEX_GEN9 from '../gen_9.js';
import * as GAMES from '../../games.js';
import { GENERATION_RANGES } from '../../generations/index.js';

/**
 * Given a Game ID, returns the corresponding Pokedex
 * @param  string gameId GameID
 * @return object
 * @throws Error if gameId is invalid
 */
export function getPokedexByGameId(gameId) {
  switch(gameId) {
    case GAMES.POKEMON_BLUE:
    case GAMES.POKEMON_RED:
    case GAMES.POKEMON_GREEN:
    case GAMES.POKEMON_YELLOW:
      return DEX_RBY.POKEDEX;

    case GAMES.POKEMON_GOLD:
    case GAMES.POKEMON_SILVER:
    case GAMES.POKEMON_CRYSTAL:
      return DEX_GSC.POKEDEX;

    case GAMES.POKEMON_RUBY:
    case GAMES.POKEMON_SAPPHIRE:
    case GAMES.POKEMON_EMERALD:
      return DEX_RSE.POKEDEX;

    case GAMES.POKEMON_FIRE_RED:
    case GAMES.POKEMON_LEAF_GREEN:
      return DEX_FRLG.POKEDEX;

    case GAMES.POKEMON_DIAMOND:
    case GAMES.POKEMON_PEARL:
      return DEX_DP.POKEDEX;

    case GAMES.POKEMON_PLATINUM:
      return DEX_PLAT.POKEDEX;

    case GAMES.POKEMON_HEART_GOLD:
    case GAMES.POKEMON_SOUL_SILVER:
      return DEX_HGSS.POKEDEX;

    case GAMES.POKEMON_BLACK:
    case GAMES.POKEMON_WHITE:
      return DEX_BW.POKEDEX;

    case GAMES.POKEMON_BLACK_2:
    case GAMES.POKEMON_WHITE_2:
      return DEX_B2W2.POKEDEX;

    case GAMES.POKEMON_X:
    case GAMES.POKEMON_Y:
      return DEX_XY.POKEDEX;

    case GAMES.POKEMON_OMEGA_RUBY:
    case GAMES.POKEMON_ALPHA_SAPPHIRE:
      return DEX_ORAS.POKEDEX;

    case GAMES.POKEMON_SUN:
    case GAMES.POKEMON_MOON:
      return DEX_SM.POKEDEX;

    case GAMES.POKEMON_ULTRA_SUN:
    case GAMES.POKEMON_ULTRA_MOON:
      return DEX_USUM.POKEDEX;

    case GAMES.POKEMON_LETS_GO_PIKACHU:
    case GAMES.POKEMON_LETS_GO_EEVEE:
      return DEX_LGPE.POKEDEX;

    case GAMES.POKEMON_SWORD:
    case GAMES.POKEMON_SHIELD:
      return DEX_SWSH.POKEDEX;

    case GAMES.POKEMON_BRILLIANT_DIAMOND:
    case GAMES.POKEMON_SHINING_PEARL:
    case GAMES.POKEMON_LEGENDS_ARCEUS:
      return DEX_PLAT.POKEDEX;

    case GAMES.POKEMON_SCARLET:
    case GAMES.POKEMON_VIOLET:
      return DEX_SV.POKEDEX;

    case GAMES.POKEMON_CHAMPIONS:
      return DEX_GEN9.POKEDEX;

    default:
      throw 'GameId "' + gameId + '" is invalid!';
  }
}

/**
 * Returns an array of all Pokémon *introduced* in the given generation,
 * sourced from the canonical game data for that generation and filtered
 * to that generation's nat_dex_id range. Sorted ascending by nat_dex_id.
 * @param  {number} generation - Generation number (1–8)
 * @return {object[]}
 * @throws if generation is invalid
 */
export function getPokedexByGeneration(generation) {

  let pokedex = [];
  switch(generation) {
    case 1: 
      pokedex = {
        ...DEX_RBY.POKEDEX,
      };  
    break;
    case 2: 
      pokedex = {
        ...DEX_RBY.POKEDEX,
        ...DEX_GSC.POKEDEX,
      };  
    break;
    case 3: 
      pokedex = {
        ...DEX_RBY.POKEDEX,
        ...DEX_GSC.POKEDEX,
        ...DEX_RSE.POKEDEX,
      };  
    break;
    case 4: 
      pokedex = {
        ...DEX_RBY.POKEDEX,
        ...DEX_GSC.POKEDEX,
        ...DEX_RSE.POKEDEX,
        ...DEX_DP.POKEDEX,
      };   
    break;
    case 5: 
      pokedex = {
        ...DEX_RBY.POKEDEX,
        ...DEX_GSC.POKEDEX,
        ...DEX_RSE.POKEDEX,
        ...DEX_DP.POKEDEX,
        ...DEX_BW.POKEDEX,
      };   
    break;
    case 6: 
      pokedex = {
        ...DEX_RBY.POKEDEX,
        ...DEX_GSC.POKEDEX,
        ...DEX_RSE.POKEDEX,
        ...DEX_DP.POKEDEX,
        ...DEX_BW.POKEDEX,
        ...DEX_XY.POKEDEX,
      };   
    break;
    case 7: 
      pokedex = {
        ...DEX_SM.POKEDEX,
      };   
    break;
    case 8:
      pokedex = {
        ...DEX_SWSH.POKEDEX,
      };
    break;
    case 9:
      pokedex = {
        ...DEX_SV.POKEDEX,
      };
    break;
    case 'all':
      pokedex = {
        ...DEX_GEN9.POKEDEX,
      };
    break;
    default: throw `Generation "${generation}" is invalid!`;
  }

  if (generation === 'all') {
    return Object.values(pokedex);
  }

  const range = GENERATION_RANGES[generation];
  if (!range) throw `Generation "${generation}" is invalid!`;
  
  return Object.values(pokedex)
    .filter(p => p.nat_dex_id >= range.min && p.nat_dex_id <= range.max)
    .sort((a, b) => a.nat_dex_id - b.nat_dex_id);
}