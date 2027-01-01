import { createDex } from '../../dex/dex.js';
import { abilitySlotOf, evolvedAbility, outgrownAbility } from './evolvedAbility.js';

const FIRE_RED = createDex({ game: 'POKEMON FIRE' });
const ALL = createDex({ game: 'POKEMON FIRE', laterAbilities: true });

/** The abilities a Pokémon has along a line of species, from the first's. */
function along(species, ability, personality = 0, dex = ALL) {
  let mon = { species: species[0], ability, personality };
  return species.slice(1).map((into) => {
    mon = { ...mon, ...evolvedAbility(mon, into, dex), species: into };
    return mon.ability;
  });
}

describe('evolvedAbility', () => {
  test('the same ability in the slot: nothing changes', () => {
    expect(along([4, 5, 6], 'BLAZE')).toEqual(['BLAZE', 'BLAZE']);
    expect(along([4, 5, 6], 'BLAZE', 1)).toEqual(['BLAZE', 'BLAZE']);
    expect(along([403, 404, 405], 'RIVALRY', 1)).toEqual(['RIVALRY', 'RIVALRY']);
    expect(along([403, 404, 405], 'INTIMIDATE', 0)).toEqual(['INTIMIDATE', 'INTIMIDATE']);
  });

  test('another ability in the slot: it changes', () => {
    expect(along([129, 130], 'SWIFT_SWIM')).toEqual(['INTIMIDATE']);
    expect(along([129, 130], 'SWIFT_SWIM', 1, FIRE_RED)).toEqual(['INTIMIDATE']);
  });

  test('one ability becomes two: the personality says which, the same every time', () => {
    const dex = createDex({
      game: 'POKEMON FIRE', pokemon: { MAGIKARP: { abilities: ['SWIFT_SWIM'] }, GYARADOS: { abilities: ['INTIMIDATE', 'STATIC'] } },
    });
    for (let again = 0; again < 3; again++) {
      expect(along([129, 130], 'SWIFT_SWIM', 0x1234560, dex)).toEqual(['INTIMIDATE']);
      expect(along([129, 130], 'SWIFT_SWIM', 0x1234561, dex)).toEqual(['STATIC']);
    }
  });

  test('a hidden ability stays hidden, and a regular one never becomes hidden', () => {
    expect(along([129, 130], 'RATTLED')).toEqual(['MOXIE']);
    for (const personality of [0, 1]) expect(along([129, 130], 'SWIFT_SWIM', personality)).toEqual(['INTIMIDATE']);
  });

  test('the slot is kept through a species with fewer abilities', () => {
    expect(along([10, 11, 12], 'RUN_AWAY')).toEqual(['SHED_SKIN', 'TINTED_LENS']);
    expect(along([10, 11, 12], 'SHIELD_DUST')).toEqual(['SHED_SKIN', 'COMPOUND_EYES']);
    const two = { abilities: ['STATIC', 'BLAZE'] };
    const dex = createDex({ game: 'POKEMON FIRE', pokemon: { CATERPIE: two, BUTTERFREE: two } });
    expect(along([10, 11, 12], 'BLAZE', 0, dex)).toEqual(['SHED_SKIN', 'BLAZE']);
  });

  test("none before Generation 3, and one the species doesn't have is kept", () => {
    expect(evolvedAbility({ species: 129, ability: null }, 130, ALL)).toBeNull();
    expect(evolvedAbility({ species: 129, ability: 'STATIC' }, 130, ALL)).toBeNull();
  });
});

test("abilitySlotOf: the slot kept, unless it isn't where the ability is", () => {
  expect(abilitySlotOf({ species: 11, ability: 'SHED_SKIN', abilitySlot: 'hidden' }, ALL)).toBe('hidden');
  expect(abilitySlotOf({ species: 403, ability: 'INTIMIDATE', abilitySlot: 0 }, ALL)).toBe(1);
  expect(abilitySlotOf({ species: 403, ability: 'GUTS' }, ALL)).toBe('hidden');
  expect(abilitySlotOf({ species: 403, ability: 'STATIC' }, ALL)).toBeNull();
});

test('outgrownAbility: one that evolved and kept its old ability', () => {
  const now = (species, ability) => outgrownAbility({ species, ability, personality: 0 }, ALL);
  expect(now(130, 'SWIFT_SWIM')).toEqual({ ability: 'INTIMIDATE', abilitySlot: 0 });
  expect(now(130, 'RATTLED')).toEqual({ ability: 'MOXIE', abilitySlot: 'hidden' });
  expect(now(12, 'RUN_AWAY')).toEqual({ ability: 'TINTED_LENS', abilitySlot: 'hidden' });
  expect(now(12, 'SHED_SKIN')).toEqual({ ability: 'COMPOUND_EYES', abilitySlot: 0 });
  expect(now(130, 'INTIMIDATE')).toBeNull();
  expect(now(130, 'STATIC')).toBeNull();
  expect(now(130, null)).toBeNull();
});
