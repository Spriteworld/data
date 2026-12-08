import { Pokedex } from './pokedex.js';
import * as GAMES from '../games.js';

describe('Pokedex class can do things', () => {
  Object.values(GAMES).forEach(gameId => {
    test(gameId+' is valid gameId', () => {
      expect(new Pokedex(gameId)).toHaveProperty('pokedex');
    });
  });

  test('pokedex throws error on invalid gameIds', () => {
    expect(() => new Pokedex('test')).toThrow('GameId "test" is invalid!');
  });

  test('pokedex can get pokemon by Id', () => {
    let pokemon = new Pokedex(GAMES.POKEMON_RED).getPokemonById(1);

    expect(pokemon).toHaveProperty('id');
    expect(pokemon).toHaveProperty('species');
    expect(pokemon).toHaveProperty('types');
    expect(pokemon).toHaveProperty('gender');
    expect(pokemon).toHaveProperty('abilities');
    expect(pokemon).toHaveProperty('form');
    expect(pokemon).toHaveProperty('base_stats');
  });

  test('pokedex can get pokemon by species', () => {
    let pokemon = new Pokedex(GAMES.POKEMON_RED).getPokemonBySpecies('bulbasaur');

    expect(pokemon).toHaveProperty('id');
    expect(pokemon).toHaveProperty('species');
    expect(pokemon).toHaveProperty('types');
    expect(pokemon).toHaveProperty('gender');
    expect(pokemon).toHaveProperty('abilities');
    expect(pokemon).toHaveProperty('form'); 
    expect(pokemon).toHaveProperty('base_stats');
  });

  // test('some pokemon change stats between generations', () => {
  //   let xybutterfree = new Pokedex(GAMES.POKEMON_X).getPokemonBySpecies('butterfree');
  //   console.log(xybutterfree);
  //   let bwbutterfree = new Pokedex(GAMES.POKEMON_BLACK).getPokemonBySpecies('butterfree');
  //   console.log(bwbutterfree);
    
  //   expect(xybutterfree).toNotEqual(bwbutterfree);
  // });

  // test('pokedex can get pokemon by species and form', () => {
  //   let pokedex = new Pokedex(GAMES.POKEMON_CRYSTAL);
  //   let pokemon = pokedex.getPokemonBySpecies('unown', FORMS.F);

  //   expect(pokemon).toHaveProperty('id');
  //   expect(pokemon).toHaveProperty('species');
  //   expect(pokemon).toHaveProperty('types');
  //   expect(pokemon).toHaveProperty('gender');
  //   expect(pokemon).toHaveProperty('abilities');
  //   expect(pokemon).toHaveProperty('form');
  //   expect(pokemon).toHaveProperty('base_stats');
  //   expect(pokemon.form).toBe(FORMS.F);
  // });
});

describe('Pokedex.constructor', () => {
  test('creates an empty Pokedex with no game id', () => {
    expect(new Pokedex()).not.toHaveProperty('pokedex');
    expect(new Pokedex(null)).not.toHaveProperty('pokedex');
  });
});

describe('Pokedex.getPokemonById', () => {
  test('returns the entry with that nat-dex id', () => {
    expect(new Pokedex(GAMES.POKEMON_RED).getPokemonById(25).species).toBe('pikachu');
  });

  test('throws for an id outside the game\'s dex', () => {
    expect(() => new Pokedex(GAMES.POKEMON_RED).getPokemonById(252)).toThrow('PokemonId "252" is invalid!');
    expect(new Pokedex(GAMES.POKEMON_EMERALD).getPokemonById(252).species).toBe('treecko');
  });
});

describe('Pokedex.getPokemonBySpecies', () => {
  test('matches the species case-insensitively', () => {
    expect(new Pokedex(GAMES.POKEMON_RED).getPokemonBySpecies('PIKACHU').nat_dex_id).toBe(25);
  });

  test('throws for an unknown species', () => {
    expect(() => new Pokedex(GAMES.POKEMON_RED).getPokemonBySpecies('treecko')).toThrow('Pokemon "treecko" is invalid!');
  });

  test('matches species and form when a form is given', () => {
    const dex = new Pokedex(GAMES.POKEMON_SUN);
    expect(dex.getPokemonBySpecies('rattata').form).toBe('');
    expect(dex.getPokemonBySpecies('rattata', 'alolan').form).toBe('Alolan');
    expect(dex.getPokemonBySpecies('Pikachu', 'PARTNER').form).toBe('Partner');
  });

  test('throws when the form does not exist for that species', () => {
    expect(() => new Pokedex(GAMES.POKEMON_RED).getPokemonBySpecies('pikachu', 'partner'))
      .toThrow('Pokemon "pikachu" is invalid!');
  });
});

describe('Pokedex.getPokedexByGeneration', () => {
  test('delegates to getPokedexByGeneration', () => {
    const list = new Pokedex().getPokedexByGeneration(1);
    expect(list).toHaveLength(151);
    expect(list[0].nat_dex_id).toBe(1);
  });
});

describe('Pokedex.getNationalDex', () => {
  test('returns Gen 1 as ids 1–151 in order', () => {
    const dex = new Pokedex().getNationalDex(1);
    expect(dex.map(p => p.nat_dex_id)).toEqual(Array.from({ length: 151 }, (_, i) => i + 1));
  });

  test('accumulates earlier generations, sorted with one entry per id', () => {
    const dex = new Pokedex().getNationalDex(3);
    const ids = dex.map(p => p.nat_dex_id);
    expect(ids[0]).toBe(1);
    expect(ids[ids.length - 1]).toBe(386);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort((a, b) => a - b)).toEqual(ids);
    // Gen 3 has form duplicates (141 entries for 135 species) that are dropped here.
    expect(ids.filter(id => id >= 252)).toHaveLength(135);
  });

  test('returns an empty list below generation 1', () => {
    expect(new Pokedex().getNationalDex(0)).toEqual([]);
  });

  test('throws for an unknown generation', () => {
    expect(() => new Pokedex().getNationalDex(10)).toThrow('Generation "10" is invalid!');
  });
});
