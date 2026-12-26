import BaseItem from './BaseItem.js';
import Bicycle from './Bicycle.js';
import HM03Surf from './HM03Surf.js';
import TownMap from './TownMap.js';
import PokeFlute from './PokeFlute.js';
import Repel from './Repel.js';
import SuperRepel from './SuperRepel.js';
import MaxRepel from './MaxRepel.js';

/** A FieldContext (BaseItem.js) that records what the item did. */
function field(over = {}) {
  const f = {
    inside: false, canBike: true, onBike: false, onSurf: false, canSurfAhead: false, flags: {}, did: [],
    hasFlag: (name) => !!f.flags[name],
    setBike: (on) => f.did.push(['bike', on]),
    surf: () => f.did.push(['surf']),
    openTownMap: () => f.did.push(['townMap']),
    repelSteps: 0,
    repel: (steps) => f.did.push(['repel', steps]),
    ...over,
  };
  return f;
}

describe('Bicycle', () => {
  const bike = new Bicycle();

  test('gets on outdoors', () => {
    const f = field();
    expect(bike.use(f)).toBe(true);
    expect(f.did).toEqual([['bike', true]]);
  });

  test('gets off', () => {
    const f = field({ onBike: true, canBike: false });
    expect(bike.use(f)).toBe(true);
    expect(f.did).toEqual([['bike', false]]);
  });

  test('can\'t be used indoors, where the map doesn\'t allow it, or while surfing (no bike on the water)', () => {
    for (const over of [{ inside: true }, { canBike: false }, { onSurf: true }, { onSurf: true, onBike: true }]) {
      const f = field(over);
      expect(bike.use(f)).toBe(false);
      expect(f.did).toEqual([]);
    }
  });
});

describe('Surf (HM03)', () => {
  const surf = new HM03Surf();
  const may = { flags: { has_surf: true } };

  test('gets onto the water ahead once the player may surf', () => {
    const f = field({ ...may, canSurfAhead: true });
    expect(surf.use(f)).toBe(true);
    expect(f.did).toEqual([['surf']]);
  });

  test('from the bike too', () => {
    const f = field({ ...may, canSurfAhead: true, onBike: true });
    expect(surf.use(f)).toBe(true);
    expect(f.did).toEqual([['surf']]);
  });

  test.each([
    ['without has_surf', { canSurfAhead: true }],
    ['facing land, a house, a rock on the water or someone swimming (nothing to surf onto)', { ...may }],
    ['while surfing: no stopping on the water', { ...may, onSurf: true, canSurfAhead: true }],
  ])('can\'t be used %s', (_, over) => {
    const f = field(over);
    expect(surf.use(f)).toBe(false);
    expect(f.did).toEqual([]);
  });
});

describe('Repels', () => {
  test.each([[new Repel(), 100], [new SuperRepel(), 200], [new MaxRepel(), 250]])('%p lasts %i steps', (item, steps) => {
    const f = field();
    expect(item.use(f)).toBe(true);
    expect(f.did).toEqual([['repel', steps]]);
  });

  test('one still in effect: says so, and does nothing', () => {
    const f = field({ repelSteps: 3 });
    expect(new MaxRepel().use(f)).toMatch(/lingered from earlier/);
    expect(f.did).toEqual([]);
  });
});

test('the Town Map opens it', () => {
  const f = field();
  expect(new TownMap().use(f)).toBe(true);
  expect(f.did).toEqual([['townMap']]);
});

test('hasUse: the key items with an onUse, and not those the map decides (the Poké Flute) or a bare item', () => {
  expect([new Bicycle(), new HM03Surf(), new TownMap()].map(i => i.hasUse())).toEqual([true, true, true]);
  expect(new PokeFlute().hasUse()).toBe(false);
  expect(new BaseItem({ name: 'Thing' }).hasUse()).toBe(false);
});
