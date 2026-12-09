import {
  normalizeMon, toStoredMove, toStoredStats, toStoredPokerus, maxPp, ppUpsFromMax, DEFAULT_FRIENDSHIP,
} from './storedMon.js';
import { buildMon } from './buildMon.js';
import { isShiny, natureFromPersonality, genderFromPersonality } from './personality.js';
import { getMoveDef } from '../moves/moveDefs.js';
import { getBattleSpecies } from '../pokedex/battleSpecies.js';
import * as GAMES from '../games';
import { RNG } from '../utilities/rng';

const FRLG = GAMES.POKEMON_FIRE_RED;

describe('maxPp / ppUpsFromMax', () => {
  test('Gen 3: base + base·ups/5', () => {
    expect(maxPp(35, 0)).toBe(35);
    expect(maxPp(35, 1)).toBe(42);
    expect(maxPp(35, 3)).toBe(56);
    expect(maxPp(40, 3)).toBe(64);
    expect(maxPp(5, 3)).toBe(8);
    expect(maxPp(1, 3)).toBe(1); // Sketch
  });

  test('Gen 1/2: at most 7 a PP Up, so 40 PP tops out at 61', () => {
    expect(maxPp(40, 3, 2)).toBe(61);
    expect(maxPp(35, 3, 1)).toBe(56);
  });

  test('works the PP Ups back from a max', () => {
    expect(ppUpsFromMax(35, 42)).toBe(1);
    expect(ppUpsFromMax(35, 56)).toBe(3);
    expect(ppUpsFromMax(35, 35)).toBe(0);
    expect(ppUpsFromMax(35, 99)).toBe(0);
    expect(ppUpsFromMax(40, 61, 2)).toBe(3);
  });
});

describe('toStoredMove', () => {
  test('converts the old {name, pp: {max, current}} shape', () => {
    const tackle = getMoveDef('tackle', 3);
    expect(toStoredMove({ name: 'tackle', pp: { max: tackle.pp, current: 3 } }, 3))
      .toEqual({ id: tackle.id, pp: 3, ppUps: 0 });
    expect(toStoredMove({ name: 'tackle', pp: { max: maxPp(tackle.pp, 2), current: 40 } }, 3))
      .toEqual({ id: tackle.id, pp: 40, ppUps: 2 });
  });

  test('keeps the stored shape and fills bare ids', () => {
    const thunder = getMoveDef('thunderbolt', 3);
    expect(toStoredMove({ id: thunder.id, pp: 4, ppUps: 1 }, 3)).toEqual({ id: thunder.id, pp: 4, ppUps: 1 });
    expect(toStoredMove('thunderbolt', 3)).toEqual({ id: thunder.id, pp: thunder.pp, ppUps: 0 });
  });

  test('keeps an unknown move rather than dropping it', () => {
    expect(toStoredMove({ name: 'not a move', pp: { max: 10, current: 5 } }, 3)).toEqual({ id: 'not a move', pp: 5, ppUps: 0 });
  });
});

describe('toStoredStats / toStoredPokerus', () => {
  test('STATS keys become stored keys; special is kept', () => {
    expect(toStoredStats({ HP: 1, ATTACK: 2, DEFENSE: 3, SPECIAL_ATTACK: 4, SPECIAL_DEFENSE: 5, SPEED: 6 }))
      .toEqual({ hp: 1, attack: 2, defense: 3, spAttack: 4, spDefense: 5, speed: 6 });
    expect(toStoredStats({ hp: 9, special: 7 })).toEqual({ hp: 9, attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0, special: 7 });
  });

  test('pokerus', () => {
    expect(toStoredPokerus(true)).toEqual({ strain: 1, days: 4 });
    expect(toStoredPokerus(1)).toEqual({ strain: 1, days: 4 });
    expect(toStoredPokerus(false)).toBeNull();
    expect(toStoredPokerus(undefined)).toBeNull();
    expect(toStoredPokerus({ strain: 5, days: 0 })).toEqual({ strain: 5, days: 0 });
    expect(toStoredPokerus({ strain: 0, days: 0 })).toBeNull();
  });
});

describe('normalizeMon', () => {
  const player = { tid: 31337, sid: 4242 };

  const oldPartyMon = {
    pid: 7, species: 1, level: 12, exp: 1500, game: FRLG,
    nature: 'MODEST', gender: 'female', ability: { name: 'OVERGROW' },
    moves: [{ name: 'tackle', pp: { max: 35, current: 20 } }, { name: 'growl', pp: { max: 48, current: 48 } }],
    ivs: { HP: 1, ATTACK: 2, DEFENSE: 3, SPECIAL_ATTACK: 4, SPECIAL_DEFENSE: 5, SPEED: 6 },
    evs: { HP: 0, ATTACK: 0, DEFENSE: 0, SPECIAL_ATTACK: 0, SPECIAL_DEFENSE: 0, SPEED: 0 },
    shiny: true, pokerus: true, heldItem: 'oran_berry', currentHp: 20, nickname: 'Bulby', tid: 31337,
    readyToEvolve: false, pendingMovesToLearn: [],
  };

  test('renames the old fields', () => {
    const mon = normalizeMon(oldPartyMon, { player, rng: new RNG(1).nextFloat.bind(new RNG(1)) });
    expect(mon).toMatchObject({
      pid: 7, species: 1, level: 12, exp: 1500, nickname: 'Bulby', item: 'oran_berry', hp: 20,
      ability: 'OVERGROW', gender: 'FEMALE', nature: 'MODEST', friendship: DEFAULT_FRIENDSHIP,
      pokerus: { strain: 1, days: 4 }, tid: 31337, sid: 4242, readyToEvolve: false, pendingMovesToLearn: [],
    });
    expect(mon.ivs).toEqual({ hp: 1, attack: 2, defense: 3, spAttack: 4, spDefense: 5, speed: 6 });
    expect(mon.moves[0]).toEqual({ id: getMoveDef('tackle', 3).id, pp: 20, ppUps: 0 });
    expect(mon.moves[1]).toEqual({ id: getMoveDef('growl', 3).id, pp: 48, ppUps: 1 });
    for (const k of ['heldItem', 'currentHp', 'shiny', 'isShiny']) expect(mon).not.toHaveProperty(k);
  });

  test('solves a personality that keeps nature, gender and the old shiny flag', () => {
    const r = new RNG(9);
    const mon = normalizeMon(oldPartyMon, { player, rng: () => r.nextFloat() });
    const gender = getBattleSpecies(1, { game: FRLG, generation: 3 }).gender;
    expect(natureFromPersonality(mon.personality)).toBe('MODEST');
    expect(genderFromPersonality(mon.personality, gender)).toBe('FEMALE');
    expect(isShiny(mon, 3)).toBe(true);
    const plain = normalizeMon({ ...oldPartyMon, shiny: false }, { player, rng: () => r.nextFloat() });
    expect(isShiny(plain, 3)).toBe(false);
  });

  test('a traded Pokémon (another tid) gets a random sid', () => {
    const r = new RNG(3);
    const mon = normalizeMon({ ...oldPartyMon, tid: 111 }, { player, rng: () => r.nextFloat() });
    expect(mon.tid).toBe(111);
    expect(mon.sid).not.toBeUndefined();
    expect(isShiny(mon, 3)).toBe(true);
  });

  test('a stored Pokémon comes back equal', () => {
    const r = new RNG(4);
    const once = normalizeMon(oldPartyMon, { player, rng: () => r.nextFloat() });
    expect(normalizeMon(once, { player })).toEqual(once);
  });

  test('turns buildMon output into the stored shape', () => {
    const built = buildMon('pikachu', 10, { game: FRLG, ot: player, rng: new RNG(11) });
    const mon = normalizeMon(built, { player });
    expect(mon.personality).toBe(built.personality);
    expect(mon.ability).toBe(built.ability.name);
    expect(isShiny(mon, 3)).toBe(built.isShiny);
    expect(mon.moves.every(m => typeof m.id === 'number' && m.ppUps === 0)).toBe(true);
    expect(mon).not.toHaveProperty('isShiny');
    expect(mon.pokerus).toBeNull();
  });

  test('Gen 1/2: no personality is added; "none" ability becomes null', () => {
    const built = buildMon('pikachu', 10, { rng: new RNG(2) });
    const mon = normalizeMon(built);
    expect(mon).not.toHaveProperty('personality');
    expect(mon.ability).toBeNull();
  });
});
