import { getMachineLearnset, canLearnMachine, machineMove } from './index.js';
import { MACHINE_LEARNSET } from './gen3.js';
import { ITEM_CATALOG_GEN3 } from '../../items/catalog/gen_3.js';
import { createDex } from '../../dex/dex.js';
import { withFeatures } from '../../mechanics/index.js';
import { getMoveDef } from '../../moves/moveDefs.js';
import Items from '../../items/index.js';

const MACHINES = Object.keys(ITEM_CATALOG_GEN3).filter(id => /^(tm|hm)\d\d_/.test(id));

describe('machine learnsets (Gen 3, pokefirered)', () => {
  test('every species 1–386 has a list, and every move in it is taught by a Gen 3 machine', () => {
    const taught = new Set(MACHINES.map(id => machineMove(id)));
    expect(Object.keys(MACHINE_LEARNSET)).toHaveLength(386);
    for (const list of Object.values(MACHINE_LEARNSET)) for (const m of list) expect(taught.has(m)).toBe(true);
  });

  test('decomp compatibility', () => {
    expect(canLearnMachine(1, 92)).toBe(true);    // Bulbasaur: TM06 Toxic
    expect(canLearnMachine(1, 15)).toBe(true);    // Bulbasaur: HM01 Cut
    expect(canLearnMachine(1, 85)).toBe(false);   // Bulbasaur: no TM24 Thunderbolt
    expect(canLearnMachine(25, 85)).toBe(true);   // Pikachu: Thunderbolt
    expect(canLearnMachine(6, 19)).toBe(true);    // Charizard: HM02 Fly
    expect(getMachineLearnset(129)).toEqual([]);  // Magikarp
    expect(getMachineLearnset(201)).toEqual([]);  // Unown
    expect(getMachineLearnset(9999)).toEqual([]);
  });

  test('each generation has its own machines', () => {
    expect(canLearnMachine(1, 72, 1)).toBe(true);    // pokered Bulbasaur: TM21 Mega Drain
    expect(canLearnMachine(1, 72, 3)).toBe(false);
    expect(canLearnMachine(25, 85, 2)).toBe(false);  // pokecrystal: Thunderbolt is a tutor's, not a TM
    expect(canLearnMachine(1, 447, 4)).toBe(true);   // pokeplatinum: TM86 Grass Knot
    expect(canLearnMachine(6, 468, 5)).toBe(true);   // pokebw2: TM01 Hone Claws
    expect(canLearnMachine(6, 432, 4)).toBe(true);   // Platinum's HM05 Defog
    expect(canLearnMachine(143, 555, 5)).toBe(false);
    expect(canLearnMachine(570, 555, 5)).toBe(true); // Zorua: TM95 Snarl, after the HMs in the game's list
    expect(getMachineLearnset(151, 1)).toHaveLength(55); // Mew: every machine
    expect(getMachineLearnset(129, 4)).toEqual([]);
  });

  test.each([1, 2, 4, 5, 6, 7, 8, 9])('every Gen %i machine move is one the generation has', (gen) => {
    for (let id = 1; id <= 1025; id++) for (const m of getMachineLearnset(id, gen)) expect(getMoveDef(m, gen)).not.toBeNull();
  });

  test('a machine item teaches its move; other items teach nothing', () => {
    expect(MACHINES).toHaveLength(58);
    expect(machineMove('tm24_thunderbolt')).toBe(85);
    expect(machineMove('hm01_cut')).toBe(15);
    expect(machineMove('hm08_dive')).toBe(291);
    expect(machineMove('potion')).toBeNull();
    expect(machineMove(undefined)).toBeNull();
  });

  test('the HM item classes are filed as HMs, as their catalogue items are', () => {
    for (const cls of [Items.HM01Cut, Items.HM03Surf, Items.HM07Waterfall]) expect(new cls().getCategory()).toBe('hm');
  });

  test('a world dex: a species made from another learns what that one does', () => {
    const dex = createDex({ pokemon: { 10001: { copyOf: 'pikachu', name: 'voltmouse' } } });
    const id = dex.resolve('voltmouse');
    expect(id).toBe(10001);
    expect(dex.getMachineLearnset(id)).toEqual(getMachineLearnset(25));
    expect(canLearnMachine(id, 85, withFeatures(3, {}, dex))).toBe(true);
    expect(dex.getMachineLearnset(1)).toEqual(getMachineLearnset(1));
  });
});
