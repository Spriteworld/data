import Items, { ITEM_IDS, itemIdFromName } from './index.js';

describe('item string ids', () => {
  const instances = Object.entries(Items).map(([key, Cls]) => [key, new Cls()]);

  test('every item has a unique id', () => {
    const seen = new Map();
    for (const [key, item] of instances) {
      expect(typeof item.getId()).toBe('string');
      expect(seen.has(item.getId()) ? `${key} duplicates ${seen.get(item.getId())}` : null).toBeNull();
      seen.set(item.getId(), key);
    }
  });

  test('ids are snake_case', () => {
    for (const [, item] of instances) expect(item.getId()).toMatch(/^[a-z0-9]+(_[a-z0-9]+)*$/);
  });

  test('ITEM_IDS has an entry for every item, keyed by the upper-cased id', () => {
    for (const [, item] of instances) expect(ITEM_IDS[item.getId().toUpperCase()]).toBe(item.getId());
    expect(Object.keys(ITEM_IDS)).toHaveLength(instances.length);
  });

  test('itemIdFromName derives stable ids', () => {
    expect(itemIdFromName('Poké Ball')).toBe('poke_ball');
    expect(itemIdFromName("Oak's Parcel")).toBe('oaks_parcel');
    expect(itemIdFromName('S.S. Ticket')).toBe('ss_ticket');
    expect(itemIdFromName('Go-Goggles')).toBe('go_goggles');
  });
});
