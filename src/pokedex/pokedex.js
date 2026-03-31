import { getPokedexByGameId, getPokedexByGeneration } from './utilities/getPokedexByGameId.js';
import { GENERATION_RANGES } from '../generations/index.js';

export class Pokedex {
  constructor(gameId=null) {
    if (gameId === null) {
      return this;
    }
    
    this.pokedex = getPokedexByGameId(gameId);

    return this;
  }

  getPokemonById(id) {
    let pokemon = Object.values(this.pokedex).find(pokemon => {
      return pokemon.nat_dex_id === id;
    });
    if (typeof pokemon === 'undefined' || pokemon.length === 0) {
      throw 'PokemonId "'+id+'" is invalid!';
    }

    return pokemon;
  }

  getPokedexByGeneration(generation) {
     return getPokedexByGeneration(generation);
  }

  getNationalDex(upToGen) {
    const entries = [];
    for (let g = 1; g <= upToGen; g++) {
      entries.push(...getPokedexByGeneration(g));
    }
    entries.sort((a, b) => a.nat_dex_id - b.nat_dex_id);
    const seen = new Set();
    return entries.filter(e => {
      if (seen.has(e.nat_dex_id)) return false;
      seen.add(e.nat_dex_id);
      return true;
    });
  }

  getPokemonBySpecies(species, form=null) {
    let pokemon = Object.values(this.pokedex).find(pokemon => {
      if (form === null) {
        return pokemon.species.toLowerCase() === species.toLowerCase();
      } else {
        return pokemon.species.toLowerCase() === species.toLowerCase() 
          && pokemon.form.toLowerCase() === form.toLowerCase();
      }
    });
    if (typeof pokemon === 'undefined' || pokemon.length === 0) {
      throw 'Pokemon "'+species+'" is invalid!';
    }

    return pokemon;
  }
}
