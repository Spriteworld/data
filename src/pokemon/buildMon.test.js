import {
  rollGender,
  buildMon,
  buildStoredMon,
  buildMovePool,
  getMoveMaxPP,
  buildMovesFromLearnset,
  buildMovesFromLevelUp,
  resolveSpecies,
  STAT_KEYS,
  NATURE_LIST,
} from './buildMon';
import { STATS } from '../stats';
import { GENDERS } from '../genders';
import * as GAMES from '../games';
import * as Moves from '../moves';
import { RNG } from '../utilities/rng';
import { FRLG_LEARNSETS } from '../learnsets/frlg.js';
import { shinyValue, natureFromPersonality, isShiny } from './personality.js';
import { withFeatures } from '../mechanics/features.js';

/** rng function that always returns `v`. */
const constRng = v => () => v;

/** rng function that returns queued values, then `fallback`. */
function seqRng(values, fallback = 0) {
  const queue = [...values];
  return () => (queue.length ? queue.shift() : fallback);
}

const isStatus = m => m.category === 'STATUS';

describe('STAT_KEYS', () => {
  test('lists the six stats in HP/Atk/Def/SpA/SpD/Spe order', () => {
    expect(STAT_KEYS).toEqual([
      STATS.HP, STATS.ATTACK, STATS.DEFENSE,
      STATS.SPECIAL_ATTACK, STATS.SPECIAL_DEFENSE, STATS.SPEED,
    ]);
  });
});

describe('NATURE_LIST', () => {
  test('has the 25 natures with HARDY first and QUIRKY last', () => {
    expect(NATURE_LIST).toHaveLength(25);
    expect(NATURE_LIST[0].name).toBe('HARDY');
    expect(NATURE_LIST[12].name).toBe('SERIOUS');
    expect(NATURE_LIST[24].name).toBe('QUIRKY');
  });
});

describe('resolveSpecies', () => {
  test('resolves a nat-dex id to its species name and entry', () => {
    const r = resolveSpecies(25);
    expect(r.id).toBe(25);
    expect(r.name).toBe('pikachu');
    expect(r.entry.nat_dex_id).toBe(25);
  });

  test('resolves a species name case-insensitively', () => {
    const r = resolveSpecies('PiKaChU');
    expect(r.id).toBe(25);
    expect(r.name).toBe('pikachu');
    expect(r.entry.species).toBe('pikachu');
  });

  test('uses the given game\'s pokedex', () => {
    // Treecko (#252) is not in Red's dex but is in Emerald's.
    expect(resolveSpecies('treecko').id).toBeNull();
    expect(resolveSpecies('treecko', GAMES.POKEMON_EMERALD).id).toBe(252);
  });

  test('returns a null id and the raw name for an unknown species name', () => {
    expect(resolveSpecies('Fakemon')).toEqual({ id: null, name: 'Fakemon', entry: null });
  });

  test('returns a null id when a numeric id is not in the dex', () => {
    expect(resolveSpecies(9999)).toEqual({ id: null, name: null, entry: null });
  });

  test('returns all nulls for a non-number, non-string species', () => {
    expect(resolveSpecies(null)).toEqual({ id: null, name: null, entry: null });
    expect(resolveSpecies({ id: 25 })).toEqual({ id: null, name: null, entry: null });
  });
});

describe('buildMovePool', () => {
  test('keeps only moves with PP that deal damage or are status moves', () => {
    const pool = buildMovePool(GAMES.POKEMON_RED);
    expect(pool.length).toBeGreaterThan(0);
    for (const m of pool) {
      expect(m.pp).toBeGreaterThan(0);
      expect(m.power !== null || isStatus(m)).toBe(true);
    }
  });

  test('drops variable-power attacking moves (power null, not status)', () => {
    const all = Moves.getMovesByGameId(GAMES.POKEMON_RED);
    const pool = buildMovePool(GAMES.POKEMON_RED);
    const dropped = all.filter(m => !pool.includes(m)).map(m => m.name);
    expect(dropped).toContain('guillotine');
    expect(dropped).toContain('sonic boom');
    expect(pool.map(m => m.name)).toContain('growl');
  });

  test('caches the pool per game', () => {
    expect(buildMovePool(GAMES.POKEMON_RED)).toBe(buildMovePool(GAMES.POKEMON_RED));
    expect(buildMovePool(GAMES.POKEMON_EMERALD)).not.toBe(buildMovePool(GAMES.POKEMON_RED));
  });
});

describe('getMoveMaxPP', () => {
  test('finds moves that buildMovePool leaves out', () => {
    expect(getMoveMaxPP('sonic boom', GAMES.POKEMON_FIRE_RED)).toBe(20);
    expect(getMoveMaxPP('magnitude', GAMES.POKEMON_FIRE_RED)).toBe(30);
  });

  test('ignores case, spaces and hyphens', () => {
    expect(getMoveMaxPP('Sonic Boom', GAMES.POKEMON_FIRE_RED)).toBe(20);
    expect(getMoveMaxPP('SonicBoom', GAMES.POKEMON_FIRE_RED)).toBe(20);
    expect(getMoveMaxPP('Mud-Slap', GAMES.POKEMON_FIRE_RED)).toBe(10);
  });

  test('accepts old spellings from the alias table', () => {
    expect(getMoveMaxPP('Faint Attack', GAMES.POKEMON_FIRE_RED)).toBe(20);
  });

  test('uses the game passed in', () => {
    expect(getMoveMaxPP('magnitude', GAMES.POKEMON_RED)).toBeNull();
    expect(getMoveMaxPP('not a move', GAMES.POKEMON_FIRE_RED)).toBeNull();
  });
});

describe('buildMovesFromLearnset', () => {
  const pool = buildMovePool(GAMES.POKEMON_RED);

  test('returns every move learned by level when there are 4 or fewer', () => {
    // FRLG Pikachu: 1 Thunder Shock, 1 Growl, 6 Tail Whip, 8 Thunder Wave, 11 Quick Attack …
    expect(buildMovesFromLearnset('pikachu', 10, pool)).toEqual([
      { name: 'thunder shock', pp: { max: 30, current: 30 } },
      { name: 'growl', pp: { max: 40, current: 40 } },
      { name: 'tail whip', pp: { max: 30, current: 30 } },
      { name: 'thunder wave', pp: { max: 20, current: 20 } },
    ]);
  });

  test('returns the four most recently learned moves', () => {
    // ≤ 30: …, 11 Quick Attack, 15 Double Team, 20 Slam, 26 Thunderbolt
    expect(buildMovesFromLearnset('pikachu', 30, pool).map(m => m.name)).toEqual([
      'quick attack', 'double team', 'slam', 'thunderbolt',
    ]);
  });

  test('returns fewer than four moves at a low level', () => {
    expect(buildMovesFromLearnset('PIKACHU', 1, pool).map(m => m.name)).toEqual(['thunder shock', 'growl']);
  });

  test('uses 5 PP when a learnset move is not in the pool', () => {
    const learnsets = { TESTMON: [[1, 'not a move']] };
    expect(buildMovesFromLearnset('testmon', 5, pool, learnsets)).toEqual([
      { name: 'not a move', pp: { max: 5, current: 5 } },
    ]);
  });

  test('falls back to 4 random pool moves when the species has no learnset', () => {
    const moves = buildMovesFromLearnset('nolearnset', 50, pool, FRLG_LEARNSETS, constRng(0.5));
    expect(moves).toHaveLength(4);
    expect(new Set(moves.map(m => m.name)).size).toBe(4);
    for (const m of moves) {
      const src = pool.find(p => p.name === m.name);
      expect(m.pp).toEqual({ max: src.pp, current: src.pp });
    }
  });

  test('falls back to random moves for an empty learnset or a null species', () => {
    expect(buildMovesFromLearnset('testmon', 5, pool, { TESTMON: [] }, constRng(0.1))).toHaveLength(4);
    expect(buildMovesFromLearnset(null, 5, pool, {}, constRng(0.1))).toHaveLength(4);
  });

  test('returns at most the pool size when falling back', () => {
    const tiny = pool.slice(0, 2);
    expect(buildMovesFromLearnset('nolearnset', 5, tiny, {}, constRng(0.3))).toHaveLength(2);
  });
});

describe('buildMon', () => {
  test('returns null for an unknown species name', () => {
    expect(buildMon('Fakemon', 5)).toBeNull();
  });

  test('returns null for a non-number, non-string species', () => {
    expect(buildMon(undefined, 5)).toBeNull();
  });

  test('builds a deterministic spec when rng always returns 0.5', () => {
    const mon = buildMon('pikachu', 10, { rng: constRng(0.5) });
    expect(mon).toEqual({
      game: GAMES.POKEMON_RED,
      pid: 1,
      species: 25,
      level: 10,
      // floor(0.5 · 25) = 12 → SERIOUS
      nature: 'SERIOUS',
      // RBY has no gender data ([]), so it is a random pick, rolled last: floor(0.5 · 2) = 1
      gender: GENDERS.FEMALE,
      ability: { name: 'none' },
      // pokered: Thunder Shock and Growl from base_stats, Thunder Wave at 9 (Tail Whip is FRLG's, not Red's)
      moves: [
        { name: 'thunder shock', pp: { max: 30, current: 30 } },
        { name: 'growl', pp: { max: 40, current: 40 } },
        { name: 'thunder wave', pp: { max: 20, current: 20 } },
      ],
      // floor(0.5 · 32) = 16
      ivs: { HP: 16, ATTACK: 16, DEFENSE: 16, SPECIAL_ATTACK: 16, SPECIAL_DEFENSE: 16, SPEED: 16 },
      evs: { HP: 0, ATTACK: 0, DEFENSE: 0, SPECIAL_ATTACK: 0, SPECIAL_DEFENSE: 0, SPEED: 0 },
      // Gen 1 (Red): never shiny; Pokérus is never rolled on a new Pokémon
      isShiny: false,
      pokerus: null,
      friendship: 70,
    });
  });

  test('accepts a nat-dex id the same as a name', () => {
    const byId = buildMon(25, 10, { rng: constRng(0.5) });
    const byName = buildMon('Pikachu', 10, { rng: constRng(0.5) });
    expect(byId).toEqual(byName);
  });

  test('Gen 1/2 consume rng in order: nature, 6 IVs, gender', () => {
    const mon = buildMon('pikachu', 10, {
      rng: seqRng([24 / 25, 0, 1 / 32, 2 / 32, 3 / 32, 4 / 32, 31 / 32, 0.75]),
    });
    expect(mon.nature).toBe('QUIRKY');
    expect(mon.ivs).toEqual({ HP: 0, ATTACK: 1, DEFENSE: 2, SPECIAL_ATTACK: 3, SPECIAL_DEFENSE: 4, SPEED: 31 });
    expect(mon.gender).toBe(GENDERS.FEMALE);
    expect(mon.isShiny).toBe(false);
  });

  test('Gen 2 shininess comes from the DVs; shiny: true sets shiny DVs, shiny: false breaks them', () => {
    const shiny = buildMon('pikachu', 10, { game: GAMES.POKEMON_CRYSTAL, shiny: true, rng: constRng(0.5) });
    expect(shiny.isShiny).toBe(true);
    expect(shiny.ivs).toMatchObject({ DEFENSE: 10, SPEED: 10, SPECIAL_ATTACK: 10 });
    // nature, then IVs: Attack 2, the rest 10 — shiny DVs, so shiny: false changes Defense
    const plain = buildMon('pikachu', 10, {
      game: GAMES.POKEMON_CRYSTAL, shiny: false, moves: [],
      rng: seqRng([0, 10 / 32, 2 / 32, 10 / 32, 10 / 32, 10 / 32, 10 / 32], 0.5),
    });
    expect(plain.isShiny).toBe(false);
  });

  describe('Gen 3+ personality', () => {
    const FRLG = GAMES.POKEMON_FIRE_RED;

    test('stores personality and OT IDs and derives nature, gender, ability and shininess', () => {
      const mon = buildMon('bulbasaur', 5, { game: FRLG, personality: 0x12345678, ot: { tid: 1000, sid: 2000 } });
      expect(mon).toMatchObject({ personality: 0x12345678, tid: 1000, sid: 2000 });
      expect(mon.nature).toBe(NATURE_LIST[0x12345678 % 25].name);
      // low byte 0x78 = 120 ≥ PERCENT_FEMALE(12.5) = 31 → male
      expect(mon.gender).toBe(GENDERS.MALE);
      expect(mon.ability).toEqual({ name: 'OVERGROW' });
      expect(mon.isShiny).toBe(false);
      expect(mon).not.toHaveProperty('ot');
      expect(mon).not.toHaveProperty('shiny');
    });

    test('the low byte below the species threshold is female', () => {
      expect(buildMon('bulbasaur', 5, { game: FRLG, personality: 0x0000001E }).gender).toBe(GENDERS.FEMALE); // 30 < 31
      expect(buildMon('bulbasaur', 5, { game: FRLG, personality: 0x0000001F }).gender).toBe(GENDERS.MALE);   // 31
    });

    test('the ability slot is the lowest bit when the species has two', () => {
      const a = buildMon('magnemite', 5, { game: FRLG, personality: 2 }).ability.name;
      const b = buildMon('magnemite', 5, { game: FRLG, personality: 3 }).ability.name;
      expect(a).not.toBe(b);
    });

    test('shiny: true and false are met, with the OT given', () => {
      const ot = { tid: 12345, sid: 54321 };
      for (const seed of [1, 2, 3]) {
        const s = buildMon('pikachu', 5, { game: FRLG, ot, shiny: true, rng: new RNG(seed) });
        expect(s.isShiny).toBe(true);
        expect(shinyValue(ot.tid, ot.sid, s.personality)).toBeLessThan(8);
        expect(buildMon('pikachu', 5, { game: FRLG, ot, shiny: false, rng: new RNG(seed) }).isShiny).toBe(false);
      }
    });

    test('nature and gender overrides are met by the personality', () => {
      const mon = buildMon('bulbasaur', 5, {
        game: FRLG, nature: 'ADAMANT', gender: GENDERS.FEMALE, shiny: true, ot: { tid: 1, sid: 2 }, rng: new RNG(7),
      });
      expect(natureFromPersonality(mon.personality)).toBe('ADAMANT');
      expect(mon.personality & 0xFF).toBeLessThan(31);
      expect(mon.isShiny).toBe(true);
    });

    test('a random OT is rolled when none is given; no Pokérus', () => {
      const mon = buildMon('pikachu', 5, { game: FRLG, rng: new RNG(99) });
      expect(mon.tid).toBeGreaterThanOrEqual(0);
      expect(mon.sid).toBeLessThan(0x10000);
      expect(mon.pokerus).toBeNull();
    });

    test('shinyRate: the world\'s odds decide, and a forced one still holds', () => {
      const generation = withFeatures(3, { shinyRate: 512 });
      const ot = { tid: 1, sid: 2 };
      const built = Array.from({ length: 400 }, (_, seed) => buildMon('pikachu', 5, { game: FRLG, ot, generation, rng: new RNG(seed) }));
      for (const mon of built) expect(mon.isShiny).toBe(shinyValue(1, 2, mon.personality) < 128);
      const plain = buildMon('pikachu', 5, { game: FRLG, ot: { tid: 0, sid: 0 }, generation, shiny: false, rng: new RNG(3) });
      expect(shinyValue(0, 0, plain.personality)).toBeGreaterThanOrEqual(128);
    });

    describe('trainer Pokémon and canTrainerMonBeShiny', () => {
      // OT 0/0 and an rng that makes personality 0x00000000: shiny value 0, so shiny unless prevented
      const opts = { game: FRLG, ot: { tid: 0, sid: 0 }, rng: constRng(0) };

      test('off (the default): a trainer Pokémon is never shiny', () => {
        expect(buildMon('pikachu', 5, opts).isShiny).toBe(true);
        expect(buildMon('pikachu', 5, { ...opts, trainer: true }).isShiny).toBe(false);
        for (const seed of [1, 2, 3, 4]) {
          const ot = { tid: 1, sid: 2 };
          const mon = buildMon('pikachu', 5, { game: FRLG, ot, trainer: true, rng: new RNG(seed) });
          expect(shinyValue(1, 2, mon.personality)).toBeGreaterThanOrEqual(8);
        }
      });

      test('on: the normal rule decides', () => {
        expect(buildMon('pikachu', 5, { ...opts, trainer: true, features: { canTrainerMonBeShiny: true } }).isShiny).toBe(true);
        expect(buildMon('pikachu', 5, {
          ...opts, trainer: true, generation: withFeatures(3, { canTrainerMonBeShiny: true }),
        }).isShiny).toBe(true);
      });

      test('a team entry marked shiny is shiny either way', () => {
        expect(buildMon('pikachu', 5, { game: FRLG, trainer: true, shiny: true, rng: new RNG(8) }).isShiny).toBe(true);
      });

      test('Gen 2: trainer DVs are kept off the shiny set', () => {
        const dvs = seqRng([0, 10 / 32, 2 / 32, 10 / 32, 10 / 32, 10 / 32, 10 / 32], 0.5);
        expect(buildMon('pikachu', 10, { game: GAMES.POKEMON_CRYSTAL, trainer: true, moves: [], rng: dvs }).isShiny).toBe(false);
      });

      test('the hints are not in the output; a bad feature value throws', () => {
        const mon = buildMon('pikachu', 5, { ...opts, trainer: true, features: { canTrainerMonBeShiny: false } });
        expect(mon).not.toHaveProperty('trainer');
        expect(mon).not.toHaveProperty('features');
        expect(() => buildMon('pikachu', 5, { ...opts, features: { canTrainerMonBeShiny: 'yes' } })).toThrow(/canTrainerMonBeShiny/);
      });
    });

    test('the same seed builds the same Pokémon', () => {
      expect(buildMon('pikachu', 20, { game: FRLG, rng: new RNG(5) }))
        .toEqual(buildMon('pikachu', 20, { game: FRLG, rng: new RNG(5) }));
    });
  });

  test('accepts an RNG instance (object with nextFloat) as rng', () => {
    const a = buildMon('pikachu', 20, { rng: new RNG(1234) });
    const b = buildMon('pikachu', 20, { rng: new RNG(1234) });
    expect(a).toEqual(b);
  });

  test('falls back to Math.random for a missing rng or an object without nextFloat', () => {
    const spy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    try {
      expect(buildMon('pikachu', 10).nature).toBe('SERIOUS');
      expect(buildMon('pikachu', 10, { rng: {} }).nature).toBe('SERIOUS');
      expect(spy).toHaveBeenCalled();
    } finally {
      spy.mockRestore();
    }
  });

  test('maxIvs rolls 31 in every stat', () => {
    const mon = buildMon('pikachu', 10, { rng: constRng(0), maxIvs: true });
    expect(Object.values(mon.ivs)).toEqual([31, 31, 31, 31, 31, 31]);
  });

  test('an ivs override wins over maxIvs', () => {
    const ivs = { HP: 1, ATTACK: 2, DEFENSE: 3, SPECIAL_ATTACK: 4, SPECIAL_DEFENSE: 5, SPEED: 6 };
    expect(buildMon('pikachu', 10, { maxIvs: true, ivs }).ivs).toBe(ivs);
  });

  test('uses overrides instead of rolling', () => {
    const overrides = {
      pid: 42,
      nature: 'ADAMANT',
      gender: GENDERS.FEMALE,
      ability: { name: 'static' },
      moves: [{ name: 'thunderbolt', pp: { max: 15, current: 15 } }],
      evs: { HP: 4, ATTACK: 0, DEFENSE: 0, SPECIAL_ATTACK: 0, SPECIAL_DEFENSE: 0, SPEED: 252 },
      isShiny: true,
      pokerus: true,
    };
    // Fire Red: Gen 3, so the shiny override holds (Gen 1 has no shinies). A stuck rng can't solve the
    // personality, so the overrides stand as given.
    const mon = buildMon('pikachu', 30, { ...overrides, game: GAMES.POKEMON_FIRE_RED, rng: constRng(0.5) });
    expect(mon).toMatchObject(overrides);
  });

  test('isShiny/pokerus false overrides are kept (nullish, not falsy, fallback)', () => {
    const mon = buildMon('pikachu', 5, { rng: constRng(0), isShiny: false, pokerus: false });
    expect(mon.isShiny).toBe(false);
    expect(mon.pokerus).toBe(false);
  });

  test('emits heldItem and nickname only when provided', () => {
    const plain = buildMon('pikachu', 5, { rng: constRng(0.5) });
    expect(plain).not.toHaveProperty('heldItem');
    expect(plain).not.toHaveProperty('nickname');
    const named = buildMon('pikachu', 5, { rng: constRng(0.5), heldItem: 'LIGHT_BALL', nickname: 'Sparky' });
    expect(named.heldItem).toBe('LIGHT_BALL');
    expect(named.nickname).toBe('Sparky');
  });

  test('passes through unknown fields and strips generation hints', () => {
    const mon = buildMon('pikachu', 5, {
      rng: constRng(0.5),
      movesMode: 'learnset',
      movePool: buildMovePool(GAMES.POKEMON_RED),
      learnsets: FRLG_LEARNSETS,
      maxIvs: false,
      exp: 135,
      currentHp: 7,
      trainerId: 12345,
    });
    expect(mon.exp).toBe(135);
    expect(mon.currentHp).toBe(7);
    expect(mon.trainerId).toBe(12345);
    for (const hint of ['rng', 'movesMode', 'movePool', 'learnsets', 'maxIvs']) {
      expect(mon).not.toHaveProperty(hint);
    }
  });

  test('uses the game override for species lookup and output', () => {
    const mon = buildMon('treecko', 5, { game: GAMES.POKEMON_EMERALD, rng: constRng(0.5) });
    expect(mon.game).toBe(GAMES.POKEMON_EMERALD);
    expect(mon.species).toBe(252);
  });

  test('rolls gender against the dex ratios', () => {
    // Gen 3: from the personality. rng 0.5 → personality 0x80008000, low byte 0 < 31 → female.
    const mon = buildMon('bulbasaur', 5, { game: GAMES.POKEMON_FIRE_RED, rng: constRng(0.5) });
    expect(mon.gender).toBe(GENDERS.FEMALE);
    // Gen 1/2: rolled against the ratio. 50 < 87.5 → male.
    expect(rollGender([{ name: GENDERS.MALE, ratio: 87.5 }, { name: GENDERS.FEMALE, ratio: 12.5 }], constRng(0.5)))
      .toBe(GENDERS.MALE);
  });

  test('uses a fixed gender from the dex', () => {
    // RBY stores Nidoran♂/♀ as plain GENDERS values; FRLG has single-entry 100% arrays.
    expect(buildMon('nidoran_m', 5, { rng: constRng(0.99) }).gender).toBe(GENDERS.MALE);
    expect(buildMon('nidoran_f', 5, { rng: constRng(0) }).gender).toBe(GENDERS.FEMALE);
    const genderless = buildMon('magnemite', 5, { game: GAMES.POKEMON_FIRE_RED, rng: constRng(0.99) });
    expect(genderless.gender).toBe(GENDERS.GENDERLESS);
  });

  test('a caller gender overrides the dex', () => {
    expect(buildMon('bulbasaur', 5, { game: GAMES.POKEMON_FIRE_RED, gender: GENDERS.FEMALE, rng: constRng(0) }).gender)
      .toBe(GENDERS.FEMALE);
  });

  test('returns null for an unknown numeric species', () => {
    expect(buildMon(9999, 5, { rng: constRng(0.5) })).toBeNull();
  });

  describe('movesMode', () => {
    const pool = buildMovePool(GAMES.POKEMON_RED);
    const byName = name => pool.find(m => m.name === name);

    test('\'4random\' picks 4 unique moves, the first always damaging', () => {
      const mon = buildMon('pikachu', 5, { rng: new RNG(7), movesMode: '4random' });
      expect(mon.moves).toHaveLength(4);
      expect(new Set(mon.moves.map(m => m.name)).size).toBe(4);
      expect(isStatus(byName(mon.moves[0].name))).toBe(false);
      for (const m of mon.moves) {
        expect(m.pp).toEqual({ max: byName(m.name).pp, current: byName(m.name).pp });
      }
    });

    test('\'random\' picks as many moves as the learnset has by that level (max 4)', () => {
      // Pikachu knows 2 moves at L1, 4 at L8, and is capped at 4 by L50.
      expect(buildMon('pikachu', 1, { rng: new RNG(1), movesMode: 'random' }).moves).toHaveLength(2);
      expect(buildMon('pikachu', 8, { rng: new RNG(1), movesMode: 'random' }).moves).toHaveLength(4);
      expect(buildMon('pikachu', 50, { rng: new RNG(1), movesMode: 'random' }).moves).toHaveLength(4);
    });

    test('\'random\' always includes a damaging move first', () => {
      const mon = buildMon('pikachu', 1, { rng: new RNG(99), movesMode: 'random' });
      expect(isStatus(byName(mon.moves[0].name))).toBe(false);
    });

    test('\'random\' picks 4 moves when the species has no learnset', () => {
      const mon = buildMon('pikachu', 5, { rng: new RNG(3), movesMode: 'random', learnsets: {} });
      expect(mon.moves).toHaveLength(4);
    });

    test('\'random\' picks 1 move when nothing in the learnset is learned yet', () => {
      const learnsets = { PIKACHU: [[50, 'thunder']] };
      const mon = buildMon('pikachu', 5, { rng: new RNG(3), movesMode: 'random', learnsets });
      expect(mon.moves).toHaveLength(1);
    });

    test('a pool with no damaging moves falls back to plain unique picks', () => {
      const statusOnly = pool.filter(isStatus).slice(0, 6);
      const mon = buildMon('pikachu', 5, { rng: new RNG(5), movesMode: '4random', movePool: statusOnly });
      expect(mon.moves).toHaveLength(4);
      for (const m of mon.moves) expect(statusOnly.map(s => s.name)).toContain(m.name);
    });

    test('a custom movePool is used for random picks', () => {
      const custom = [byName('tackle'), byName('growl')];
      const mon = buildMon('pikachu', 5, { rng: constRng(0.5), movesMode: '4random', movePool: custom });
      // Only 2 moves available; tackle is the only damaging one so it comes first.
      expect(mon.moves.map(m => m.name)).toEqual(['tackle', 'growl']);
    });

    test('learnset mode (default) uses the supplied learnsets table', () => {
      const learnsets = { PIKACHU: [[1, 'tackle'], [3, 'growl']] };
      const mon = buildMon('pikachu', 5, { rng: constRng(0.5), learnsets });
      expect(mon.moves).toEqual([
        { name: 'tackle', pp: { max: 35, current: 35 } },
        { name: 'growl', pp: { max: 40, current: 40 } },
      ]);
    });
  });
});

describe('rollGender', () => {
  const bulbasaur = [{ name: GENDERS.MALE, ratio: 87.5 }, { name: GENDERS.FEMALE, ratio: 12.5 }];

  test('rolls against cumulative percent ratios', () => {
    expect(rollGender(bulbasaur, () => 0)).toBe(GENDERS.MALE);
    expect(rollGender(bulbasaur, () => 0.874)).toBe(GENDERS.MALE);
    expect(rollGender(bulbasaur, () => 0.875)).toBe(GENDERS.FEMALE);
    expect(rollGender(bulbasaur, () => 0.999)).toBe(GENDERS.FEMALE);
  });

  test('returns a fixed GENDERS string as-is', () => {
    expect(rollGender(GENDERS.GENDERLESS, () => 0.5)).toBe(GENDERS.GENDERLESS);
  });

  test('falls back to the last entry when ratios sum below 100', () => {
    expect(rollGender([{ name: GENDERS.MALE, ratio: 50 }, { name: GENDERS.FEMALE, ratio: 40 }], () => 0.95)).toBe(GENDERS.FEMALE);
  });

  test('picks male or female at random for empty or missing data', () => {
    expect(rollGender([], () => 0)).toBe(GENDERS.MALE);
    expect(rollGender(undefined, () => 0.5)).toBe(GENDERS.FEMALE);
  });
});

describe('buildStoredMon', () => {
  const FRLG = GAMES.POKEMON_FIRE_RED;

  test('gives the stored shape', () => {
    const mon = buildStoredMon('bulbasaur', 5, {
      game: FRLG, personality: 0x12345678, ot: { tid: 1000, sid: 2000 }, heldItem: 'oran_berry', pid: 9,
    });
    expect(mon).toMatchObject({
      pid: 9, species: 1, level: 5, personality: 0x12345678, tid: 1000, sid: 2000,
      gender: GENDERS.MALE, ability: 'OVERGROW', item: 'oran_berry', pokerus: null, friendship: 70,
    });
    expect(mon).not.toHaveProperty('heldItem');
    expect(mon).not.toHaveProperty('isShiny');
    expect(mon).not.toHaveProperty('hp');
    expect(Object.keys(mon.ivs).sort()).toEqual(['attack', 'defense', 'hp', 'spAttack', 'spDefense', 'speed']);
    for (const m of mon.moves) {
      expect(typeof m.id).toBe('number');
      expect(m.ppUps).toBe(0);
      expect(m.pp).toBeGreaterThan(0);
    }
  });

  test('shininess is worked out, not stored', () => {
    const mon = buildStoredMon('pikachu', 5, { game: FRLG, shiny: true, ot: { tid: 1, sid: 2 }, rng: new RNG(3) });
    expect(mon).not.toHaveProperty('shiny');
    expect(isShiny(mon, 3)).toBe(true);
  });

  test('an unknown species gives null', () => {
    expect(buildStoredMon('not a pokemon', 5)).toBeNull();
  });
});

describe('buildMovesFromLevelUp (decomp learnsets)', () => {
  const names = moves => moves.map(m => m.name);

  test('Gen 3 Pikachu at 10 knows its four moves learned by then, in order', () => {
    expect(names(buildMovesFromLevelUp(25, 10, 3, GAMES.POKEMON_FIRE_RED)))
      .toEqual(['thunder shock', 'growl', 'tail whip', 'thunder wave']);
  });

  test('past four moves the oldest is dropped, and PP comes from the game', () => {
    const moves = buildMovesFromLevelUp(150, 100, 3, GAMES.POKEMON_FIRE_RED);
    expect(names(moves)).toEqual(['psychic', 'psych up', 'future sight', 'amnesia']);
    expect(moves[0].pp).toEqual({ max: 10, current: 10 });
  });

  test("Gen 1 starts from pokered's base_stats moves (Charmander: Scratch, Growl), then its learnset", () => {
    expect(names(buildMovesFromLevelUp(4, 5, 1, GAMES.POKEMON_RED))).toEqual(['scratch', 'growl']);
    expect(names(buildMovesFromLevelUp(4, 30, 1, GAMES.POKEMON_RED))).toEqual(['ember', 'leer', 'rage', 'slash']);
    // Charmeleon starts with Ember too: learning it again at 9 is skipped, not a second copy
    expect(names(buildMovesFromLevelUp(5, 15, 1, GAMES.POKEMON_RED))).toEqual(['scratch', 'growl', 'ember', 'leer']);
  });

  test('an unknown species gives null', () => {
    expect(buildMovesFromLevelUp(9999, 10, 3, GAMES.POKEMON_FIRE_RED)).toBeNull();
  });

  test('buildMon in a Gen 1 game never gives a later generation move (was: FRLG Metal Claw on Charmander)', () => {
    const mon = buildMon(4, 30, { game: GAMES.POKEMON_RED, rng: constRng(0.5) });
    expect(names(mon.moves)).toEqual(['ember', 'leer', 'rage', 'slash']);
  });

  test.each([
    [1, GAMES.POKEMON_RED, 151],
    [2, GAMES.POKEMON_CRYSTAL, 251],
    [3, GAMES.POKEMON_FIRE_RED, 386],
  ])('Gen %i: every species at every level knows only moves its game has', (gen, game, last) => {
    const known = new Set(Moves.getMovesByGameId(game).map(m => m.name));
    const bad = [];
    for (let id = 1; id <= last; id++) {
      for (const level of [5, 50, 100]) {
        for (const m of buildMovesFromLevelUp(id, level, gen, game) ?? []) if (!known.has(m.name)) bad.push(`${id}@${level}:${m.name}`);
      }
    }
    expect(bad).toEqual([]);
  });

  test('buildMon uses it when no learnsets table is passed; Mewtwo never gets a later generation move', () => {
    const mon = buildMon(150, 100, { game: GAMES.POKEMON_FIRE_RED, rng: constRng(0.5) });
    expect(names(mon.moves)).toEqual(['psychic', 'psych up', 'future sight', 'amnesia']);
  });

  test('a passed learnsets table still wins', () => {
    const mon = buildMon('pikachu', 5, { game: GAMES.POKEMON_FIRE_RED, rng: constRng(0.5), learnsets: { PIKACHU: [[1, 'tackle']] } });
    expect(names(mon.moves)).toEqual(['tackle']);
  });
});
