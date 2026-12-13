import BaseItem from './BaseItem.js';
import Bicycle from './Bicycle.js';
import HM03Surf from './HM03Surf.js';
import TownMap from './TownMap.js';
import PokeFlute from './PokeFlute.js';

/** A FieldContext (BaseItem.js) that records what the item did. */
function field(over = {}) {
  const f = {
    inside: false, canBike: true, onBike: false, onSurf: false, facingWater: false, flags: {}, did: [],
    hasFlag: (name) => !!f.flags[name],
    setBike: (on) => f.did.push(['bike', on]),
    setSurf: (on) => f.did.push(['surf', on]),
    openTownMap: () => f.did.push(['townMap']),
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

  test('can\'t be used indoors, or where the map doesn\'t allow it', () => {
    for (const over of [{ inside: true }, { canBike: false }]) {
      const f = field(over);
      expect(bike.use(f)).toBe(false);
      expect(f.did).toEqual([]);
    }
  });
});

describe('Surf (HM03)', () => {
  const surf = new HM03Surf();

  test('gets onto the water ahead once the player may surf', () => {
    const f = field({ flags: { has_surf: true }, facingWater: true });
    expect(surf.use(f)).toBe(true);
    expect(f.did).toEqual([['surf', true]]);
  });

  test('gets off the water', () => {
    const f = field({ flags: { has_surf: true }, onSurf: true });
    expect(surf.use(f)).toBe(true);
    expect(f.did).toEqual([['surf', false]]);
  });

  test('can\'t be used without has_surf, or with no water ahead', () => {
    for (const over of [{ facingWater: true }, { flags: { has_surf: true } }]) {
      const f = field(over);
      expect(surf.use(f)).toBe(false);
      expect(f.did).toEqual([]);
    }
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
