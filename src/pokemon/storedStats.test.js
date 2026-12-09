import { storedStats } from './storedStats.js';
import * as GAMES from '../games';

const ivs = { hp: 31, attack: 20, defense: 10, spAttack: 31, spDefense: 5, speed: 0 };
const evs = { hp: 252, attack: 0, defense: 4, spAttack: 252, spDefense: 0, speed: 0 };

describe('storedStats', () => {
  test('Gen 3 stats (Pikachu L50 Modest)', () => {
    const mon = { species: 25, level: 50, nature: 'MODEST', ivs, evs, game: GAMES.POKEMON_FIRE_RED };
    expect(storedStats(mon, 3)).toEqual({ hp: 142, attack: 63, defense: 40, spAttack: 112, spDefense: 47, speed: 95 });
  });

  test('Gen 1/2 stat exp in evs.special feeds both Special stats', () => {
    const mon = { species: 25, level: 50, ivs: { hp: 15, attack: 15, defense: 15, spAttack: 15, spDefense: 15, speed: 15 },
      evs: { hp: 0, attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0, special: 65535 } };
    const plain = storedStats({ ...mon, evs: { ...mon.evs, special: 0 } }, 2);
    const trained = storedStats(mon, 2);
    expect(trained.spAttack).toBeGreaterThan(plain.spAttack);
    expect(trained.spDefense).toBeGreaterThan(plain.spDefense);
    expect(trained.attack).toBe(plain.attack);
  });

  test('Shedinja has 1 HP', () => {
    expect(storedStats({ species: 292, level: 50, nature: 'HARDY', ivs, evs }, 3).hp).toBe(1);
  });

  test('unknown species gives null', () => {
    expect(storedStats({ species: 99999, level: 5 }, 3)).toBeNull();
  });
});
