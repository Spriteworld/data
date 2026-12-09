import {
  POKERUS_ROLLS, hasPokerus, hadPokerus, pokerusState, givePokerusRandomly, spreadPokerus, pokerusDayTick,
} from './pokerus.js';

/** rng port returning queued int() values, then 1. */
function seq(values) {
  const q = [...values];
  return { int: () => (q.length ? q.shift() : 1) };
}

const mon = (pokerus = null, extra = {}) => ({ species: 25, pokerus, ...extra });

describe('hasPokerus / hadPokerus', () => {
  test('infected, cured, never', () => {
    expect(hasPokerus({ strain: 3, days: 2 })).toBe(true);
    expect(hadPokerus({ strain: 3, days: 2 })).toBe(true);
    expect(hasPokerus({ strain: 3, days: 0 })).toBe(false);
    expect(hadPokerus({ strain: 3, days: 0 })).toBe(true);
    expect(hasPokerus(null)).toBe(false);
    expect(hadPokerus(null)).toBe(false);
  });

  test('a legacy true counts as infected', () => {
    expect(hasPokerus(true)).toBe(true);
    expect(hadPokerus(true)).toBe(true);
    expect(hadPokerus(false)).toBe(false);
  });
});

describe('pokerusState', () => {
  test('infected while days are left, cured once the strain stays alone, null if never', () => {
    expect(pokerusState({ strain: 3, days: 2 })).toBe('infected');
    expect(pokerusState({ strain: 3, days: 0 })).toBe('cured');
    expect(pokerusState(true)).toBe('infected');
    expect(pokerusState(null)).toBeNull();
    expect(pokerusState({ strain: 0, days: 0 })).toBeNull();
  });
});

describe('givePokerusRandomly', () => {
  test('only the rolls 0x4000, 0x8000 and 0xC000 infect', () => {
    expect(POKERUS_ROLLS).toEqual([0x4000, 0x8000, 0xC000]);
    const party = [mon(), mon()];
    expect(givePokerusRandomly(party, seq([0x4001]), 3)).toEqual({ party, infected: null });
    for (const roll of POKERUS_ROLLS) {
      // roll, slot (1 % 6), strain byte 0x05 → strain 5, days (5 & 3) + 1 = 2
      const res = givePokerusRandomly(party, seq([roll, 1, 0x05]), 3);
      expect(res.infected).toBe(1);
      expect(res.party[1].pokerus).toEqual({ strain: 5, days: 2 });
      expect(party[1].pokerus).toBeNull();
    }
  });

  test('the strain byte: low 3 bits re-rolled when 0; a set high nibble keeps the low 3 bits', () => {
    // 0x08 and 0x10 have low 3 bits 0 → re-rolled; 0xFB → & 7 = 3 → strain 3, days 4
    const res = givePokerusRandomly([mon()], seq([0x8000, 0, 0x08, 0x10, 0xFB]), 3);
    expect(res.party[0].pokerus).toEqual({ strain: 3, days: 4 });
  });

  test('re-rolls the slot past empty slots and eggs', () => {
    const party = [mon(null, { isEgg: true }), mon()];
    // slots 5 (no Pokémon), 0 (egg), then 1
    const res = givePokerusRandomly(party, seq([0xC000, 5, 0, 1, 0x01]), 3);
    expect(res.infected).toBe(1);
  });

  test('a Pokémon that ever had it is not infected again', () => {
    const party = [mon({ strain: 2, days: 0 })];
    expect(givePokerusRandomly(party, seq([0x4000, 0]), 3).infected).toBeNull();
  });

  test('Gen 1 has no Pokérus', () => {
    expect(givePokerusRandomly([mon()], seq([0x4000, 0, 1]), 1).infected).toBeNull();
  });
});

describe('spreadPokerus', () => {
  const sick = { strain: 4, days: 3 };

  test('spreads only on a roll divisible by 3', () => {
    const party = [mon(), mon(sick), mon()];
    expect(spreadPokerus(party, seq([1]), 3).infected).toEqual([]);
    const res = spreadPokerus(party, seq([3]), 3);
    expect(res.infected).toEqual([0, 2]);
    expect(res.party[0].pokerus).toEqual(sick);
    expect(res.party[2].pokerus).toEqual(sick);
    expect(res.party[0].pokerus).not.toBe(res.party[1].pokerus);
  });

  test('does not reach a Pokémon with a strain, and cured ones do not spread', () => {
    const party = [mon({ strain: 1, days: 0 }), mon(sick), mon({ strain: 7, days: 0 }), mon()];
    expect(spreadPokerus(party, seq([0]), 3).infected).toEqual([]);
  });

  test('one step per battle: a newly infected right neighbour is skipped', () => {
    const party = [mon(sick), mon(), mon()];
    const res = spreadPokerus(party, seq([0]), 3);
    expect(res.infected).toEqual([1]);
    expect(res.party[2].pokerus).toBeNull();
  });
});

describe('pokerusDayTick', () => {
  test('counts days down and cures at 0', () => {
    expect(pokerusDayTick(mon({ strain: 4, days: 3 }), 1, 3).pokerus).toEqual({ strain: 4, days: 2 });
    expect(pokerusDayTick(mon({ strain: 4, days: 3 }), 3, 3).pokerus).toEqual({ strain: 4, days: 0 });
  });

  test('more days than are left, or more than 4, cures it', () => {
    expect(pokerusDayTick(mon({ strain: 4, days: 2 }), 3, 3).pokerus).toEqual({ strain: 4, days: 0 });
    expect(pokerusDayTick(mon({ strain: 4, days: 15 }), 5, 3).pokerus).toEqual({ strain: 4, days: 0 });
  });

  test('leaves cured, never-infected and Gen 1 Pokémon alone', () => {
    const cured = mon({ strain: 4, days: 0 });
    expect(pokerusDayTick(cured, 1, 3)).toBe(cured);
    const clean = mon();
    expect(pokerusDayTick(clean, 1, 3)).toBe(clean);
    const g1 = mon({ strain: 4, days: 3 });
    expect(pokerusDayTick(g1, 1, 1)).toBe(g1);
  });
});
