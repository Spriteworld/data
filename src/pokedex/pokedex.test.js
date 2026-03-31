import { Pokedex } from './pokedex.js';
import { GAMES, FORMS } from '../index.js';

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
