import BaseItem from './BaseItem.js';
import Bicycle from './Bicycle.js';
import MachBike from './MachBike.js';
import AcroBike from './AcroBike.js';
import CoinCase from './CoinCase.js';
import HM03Surf from './HM03Surf.js';
import TownMap from './TownMap.js';
import TmCase from './TmCase.js';
import BerryPouch from './BerryPouch.js';
import FameChecker from './FameChecker.js';
import TeachyTv from './TeachyTv.js';
import PokeFlute from './PokeFlute.js';
import Repel from './Repel.js';
import SuperRepel from './SuperRepel.js';
import MaxRepel from './MaxRepel.js';
import VsSeeker from './VsSeeker.js';
import WailmerPail from './WailmerPail.js';
import DexNav from './DexNav.js';
import SkyChart from './SkyChart.js';
import JumpBoots from './JumpBoots.js';
import OldRod from './OldRod.js';
import GoodRod from './GoodRod.js';
import SuperRod from './SuperRod.js';
import Itemfinder from './Itemfinder.js';
import HM02Fly from './HM02Fly.js';
import EscapeRope from './EscapeRope.js';

/** A FieldContext (BaseItem.js) that records what the item did. */
function field(over = {}) {
  const f = {
    inside: false, canBike: true, onBike: false, onSurf: false, canSurfAhead: false, flags: {}, did: [],
    canUseHm: (hm) => !!f.flags[`has_${hm}`],
    setBike: (...bike) => f.did.push(['bike', ...bike]),
    surf: () => f.did.push(['surf']),
    canFishAhead: false,
    fish: (rod) => f.did.push(['fish', rod]),
    findItems: () => f.did.push(['findItems']),
    waterBerries: () => { f.did.push(['waterBerries']); return f.thirsty; },
    seekRematches: () => f.did.push(['seekRematches']),
    canFly: false,
    fly: () => f.did.push(['fly']),
    canEscape: false,
    escape: () => f.did.push(['escape']),
    openTownMap: () => f.did.push(['townMap']),
    openCase: (screen) => f.did.push(['case', screen]),
    openFameChecker: () => f.did.push(['fameChecker']),
    openTeachyTv: () => f.did.push(['teachyTv']),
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
    expect(f.did).toEqual([['bike', true, 'bicycle']]);
  });

  test.each([['mach', MachBike], ['acro', AcroBike]])('the %s one is ridden its own way', (kind, Bike) => {
    const f = field();
    expect(new Bike().use(f)).toBe(true);
    expect(f.did).toEqual([['bike', true, kind]]);
    const riding = field({ onBike: true });
    expect(new Bike().use(riding)).toBe(true);
    expect(riding.did).toEqual([['bike', false]]);
  });

  test('gets off', () => {
    const f = field({ onBike: true, canBike: false });
    expect(bike.use(f)).toBe(true);
    expect(f.did).toEqual([['bike', false]]);
  });

  test('can\'t get off on Cycling Road', () => {
    const f = field({ onBike: true, onCyclingRoad: true });
    expect(bike.use(f)).toBe("You can't dismount your BIKE here.");
    expect(f.did).toEqual([]);
  });

  test('heavy snow: says why, but where no bike is allowed anyway', () => {
    const f = field({ snowedIn: true });
    expect(bike.use(f)).toBe('The weather is too heavy to use the bike safely');
    expect(f.did).toEqual([]);
    expect(bike.use(field({ snowedIn: true, canBike: false }))).toBe(false);
    expect(bike.use(field({ snowedIn: true, onBike: true }))).toBe(true); // off it
  });

  test('can\'t be used where the map doesn\'t allow it, or while surfing (no bike on the water)', () => {
    for (const over of [{ canBike: false }, { onSurf: true }, { onSurf: true, onBike: true }]) {
      const f = field(over);
      expect(bike.use(f)).toBe(false);
      expect(f.did).toEqual([]);
    }
  });
});

describe('the rods', () => {
  test.each([['old', OldRod], ['good', GoodRod], ['super', SuperRod]])('the %s rod is cast into water ahead only', (rod, Rod) => {
    const shore = field({ canFishAhead: true });
    expect(new Rod().use(shore)).toBe(true);
    expect(shore.did).toEqual([['fish', rod]]);

    const land = field();
    expect(new Rod().use(land)).toBe(false);
    expect(land.did).toEqual([]);
  });
});

test('the Itemfinder searches anywhere', () => {
  const f = field({ inside: true });
  expect(new Itemfinder().use(f)).toBe(true);
  expect(f.did).toEqual([['findItems']]);
});

test('the Wailmer Pail waters a berry tree ahead, and does nothing elsewhere', () => {
  expect(new WailmerPail().use(field({ thirsty: true }))).toBe(true);
  expect(new WailmerPail().use(field({ thirsty: false }))).toBe(false);
});

test('the VS Seeker looks for rematches, outdoors only', () => {
  const f = field();
  expect(new VsSeeker().use(f)).toBe(true);
  expect(f.did).toEqual([['seekRematches']]);
  expect(new VsSeeker().use(field({ inside: true }))).toBe(false);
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

test.each([[TmCase, ['case', 'tm-case']], [BerryPouch, ['case', 'berry-pouch']], [FameChecker, ['fameChecker']], [TeachyTv, ['teachyTv']]])('%p opens its screen', (Item, did) => {
  const f = field();
  expect(new Item().use(f)).toBe(true);
  expect(f.did).toEqual([did]);
});

test('the DexNav says where the list is, unless the game has it switched off', () => {
  expect(new DexNav().use(field({ routeTrackerOn: true }))).toMatch(/MENU/);
  expect(new DexNav().use(field({ routeTrackerOn: false }))).toBe(false);
});

test('the Sky Chart says what it does, unless the game has it switched off', () => {
  expect(new SkyChart().use(field({ flyToRoutesOn: true }))).toMatch(/FLY/);
  expect(new SkyChart().use(field({ flyToRoutesOn: false }))).toBe(false);
});

test('the Jump Boots say what they do, unless the game has it switched off', () => {
  expect(new JumpBoots().use(field({ jumpUpLedgesOn: true }))).toMatch(/ledge/);
  expect(new JumpBoots().use(field({ jumpUpLedgesOn: false }))).toBe(false);
});

test('hasUse: the key items with an onUse, and not those the map decides (the Poké Flute) or a bare item', () => {
  expect([new Bicycle(), new HM03Surf(), new TownMap()].map(i => i.hasUse())).toEqual([true, true, true]);
  expect(new PokeFlute().hasUse()).toBe(false);
  expect(new BaseItem({ name: 'Thing' }).hasUse()).toBe(false);
});

test('Fly (HM02): once the player may, and where they can', () => {
  const uses = over => { const f = field(over); return [new HM02Fly().use(f), f.did]; };
  expect(uses({ canFly: true, flags: { has_fly: true } })).toEqual([true, [['fly']]]);
  expect(uses({ canFly: true })).toEqual([false, []]);
  expect(uses({ flags: { has_fly: true } })).toEqual([false, []]);
});

test('Escape Rope: where the map lets the player out', () => {
  const uses = over => { const f = field(over); return [new EscapeRope().use(f), f.did]; };
  expect(uses({ canEscape: true })).toEqual([true, [['escape']]]);
  expect(uses({})).toEqual([false, []]);
});

describe('Coin Case', () => {
  it('shows how many coins it holds', () => {
    expect(new CoinCase().onUse(field({ coins: 1234 }))).toBe('Your COINS:\n1,234');
  });
});
