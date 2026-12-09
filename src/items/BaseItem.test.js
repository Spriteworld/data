import BaseItem, { itemIdFromName } from './BaseItem.js';
import Potion from './Potion.js';

describe('itemIdFromName', () => {
  test.each([
    ['Poké Ball', 'poke_ball'],
    ['Oak\'s Parcel', 'oaks_parcel'],
    ['S.S. Ticket', 'ss_ticket'],
    ['HM01 Cut', 'hm01_cut'],
    ['  X Attack  ', 'x_attack'],
    ['Parlyz-Heal', 'parlyz_heal'],
  ])('converts %p to %p', (name, expected) => {
    expect(itemIdFromName(name)).toBe(expected);
  });
});

describe('BaseItem.constructor', () => {
  test('applies defaults when only name and description are given', () => {
    const item = new BaseItem({ name: 'Thing', description: 'A thing.' });
    expect(item.id).toBe('thing');
    expect(item.description).toBe('A thing.');
    expect(item.category).toBe('other');
    expect(item.price).toBe(0);
    expect(item.onUse).toBeUndefined();
  });

  test('keeps an explicit id instead of deriving one', () => {
    const item = new BaseItem({ id: 'custom_id', name: 'Thing' });
    expect(item.getId()).toBe('custom_id');
  });

  test('stores category and price', () => {
    const item = new BaseItem({ name: 'Thing', category: 'medicine', price: 123 });
    expect(item.getCategory()).toBe('medicine');
    expect(item.price).toBe(123);
    expect(item.getName()).toBe('Thing');
  });
});

describe('BaseItem.getAliases', () => {
  test('normalizes the name by lowercasing and stripping spaces, dashes and underscores', () => {
    const item = new BaseItem({ name: 'Super_Big-Thing Here' });
    expect(item.getAliases()).toEqual(['superbigthinghere']);
  });

  test('de-duplicates the accent-stripped form of an accented name', () => {
    const item = new BaseItem({ name: 'Poké Ball', aliases: ['Pokeball'] });
    expect(item.getAliases()).toEqual(['pokeball']);
  });

  test('adds normalized custom aliases', () => {
    const item = new BaseItem({ name: 'Parlyz Heal', aliases: ['Paralyze Heal', 'PARALYZE_HEAL'] });
    expect(item.getAliases()).toEqual(['parlyzheal', 'paralyzeheal']);
  });
});

describe('BaseItem.use', () => {
  test('returns the onUse result when onUse is a function', () => {
    const onUse = jest.fn(() => ({ ok: true }));
    const item = new BaseItem({ name: 'Thing', onUse });
    const target = { name: 'mon' };
    expect(item.use(target)).toEqual({ ok: true });
    expect(onUse).toHaveBeenCalledWith(target, undefined);
  });

  test('warns and returns null when onUse is missing', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const item = new BaseItem({ name: 'Thing' });
    expect(item.use({})).toBeNull();
    expect(warn).toHaveBeenCalledWith('Item Thing does not have a use function defined.');
    warn.mockRestore();
  });

  test('warns and returns null when onUse is not a function', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const item = new BaseItem({ name: 'Thing', onUse: 'nope' });
    expect(item.use({})).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });

  test('passes the action through to onUse', () => {
    const target = { currentHp: 10, maxHp: 50, getName: () => 'PIKACHU' };
    const action = { player: { getName: () => 'RED' } };
    expect(new Potion().use(target, action)).toMatchObject({ restoredHp: 20, currentHp: 30 });
  });
});
