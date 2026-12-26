import { ITEM_CATALOG_GEN3, catalogItem, catalogItems } from './index.js';
import Items from '../index.js';

describe('ITEM_CATALOG_GEN3', () => {
  test('names the valuables and held items', () => {
    expect(ITEM_CATALOG_GEN3.star_piece).toMatchObject({ name: 'Star Piece', price: 9800, pocket: 'items' });
    expect(ITEM_CATALOG_GEN3.macho_brace.name).toBe('Macho Brace');
    expect(ITEM_CATALOG_GEN3.tiny_mushroom.name).toBe('Tiny Mushroom');
    expect(ITEM_CATALOG_GEN3.kings_rock.name).toBe("King's Rock");
  });

  test('ids are snake_case and every entry has a name and pocket', () => {
    for (const [id, e] of Object.entries(ITEM_CATALOG_GEN3)) {
      expect(id).toMatch(/^[a-z0-9]+(_[a-z0-9]+)*$/);
      expect(e.name).toBeTruthy();
      expect(['items', 'balls', 'tm_hm', 'berries', 'key']).toContain(e.pocket);
    }
  });

  test('has all 50 TMs and 8 HMs, named for their moves', () => {
    const tms = Object.keys(ITEM_CATALOG_GEN3).filter(id => /^tm\d\d_/.test(id));
    const hms = Object.keys(ITEM_CATALOG_GEN3).filter(id => /^hm\d\d_/.test(id));
    expect(tms).toHaveLength(50);
    expect(hms).toHaveLength(8);
    expect(ITEM_CATALOG_GEN3.tm01_focus_punch).toMatchObject({ name: 'Focus Punch (TM01)', move: 'focus_punch', price: 3000 });
  });

  test("the HMs match data's HM classes", () => {
    for (const cls of [Items.HM01Cut, Items.HM02Fly, Items.HM03Surf, Items.HM04Strength, Items.HM05Flash,
      Items.HM06RockSmash, Items.HM07Waterfall]) {
      const hm = new cls();
      expect(ITEM_CATALOG_GEN3[hm.id]?.name).toBe(hm.name);
    }
  });
});

describe('catalogItem', () => {
  test('builds a BaseItem with the catalogue fields', () => {
    const item = catalogItem('star_piece');
    expect(item.getId()).toBe('star_piece');
    expect(item.getName()).toBe('Star Piece');
    expect(item.price).toBe(9800);
    expect(item.category).toBe('other');
    expect(item.description).toMatch(/red gem shard/);
  });

  test('files TMs, HMs and berries in their pockets', () => {
    expect(catalogItem('tm01_focus_punch')).toMatchObject({ category: 'tm', move: 'focus_punch' });
    expect(catalogItem('hm01_cut').category).toBe('hm');
    expect(catalogItem('oran_berry').category).toBe('berry');
  });

  test('throws on an unknown id', () => {
    expect(() => catalogItem('star_pieces')).toThrow(/star_pieces/);
  });
});

describe('catalogItems', () => {
  test('takes ids or a test', () => {
    expect(catalogItems(['nugget', 'pearl']).map(i => i.id)).toEqual(['nugget', 'pearl']);
    expect(catalogItems(id => /^tm\d\d_/.test(id))).toHaveLength(50);
  });
});
