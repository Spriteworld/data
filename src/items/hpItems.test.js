import Potion from './Potion.js';
import SuperPotion from './SuperPotion.js';
import HyperPotion from './HyperPotion.js';
import MaxPotion from './MaxPotion.js';
import FullRestore from './FullRestore.js';
import Revive from './Revive.js';
import MaxRevive from './MaxRevive.js';
import FreshWater from './FreshWater.js';
import SodaPop from './SodaPop.js';
import Lemonade from './Lemonade.js';
import MoomooMilk from './MoomooMilk.js';
import BerryJuice from './BerryJuice.js';
import RageCandyBar from './RageCandyBar.js';

const action = { player: { getName: () => 'RED' } };

function makeTarget({ currentHp, maxHp = 300, status = null, name = 'PIKACHU' }) {
  return { currentHp, maxHp, status, getName: () => name };
}

const fixedHealers = [
  [SuperPotion, 'Super Potion', 50, 'medicine', 700],
  [HyperPotion, 'Hyper Potion', 200, 'medicine', 1200],
  [FreshWater, 'Fresh Water', 50, 'medicine', 200],
  [SodaPop, 'Soda Pop', 60, 'medicine', 300],
  [Lemonade, 'Lemonade', 80, 'medicine', 350],
  [MoomooMilk, 'Moomoo Milk', 100, 'medicine', 500],
  [BerryJuice, 'Berry Juice', 20, 'medicine', 100],
  [RageCandyBar, 'RageCandyBar', 20, 'medicine', 300],
];

describe('HP restoring items', () => {
  describe.each(fixedHealers)('%p.onUse', (Item, name, amount, category, price) => {
    test('has the expected metadata', () => {
      const item = new Item();
      expect(item.getName()).toBe(name);
      expect(item.getCategory()).toBe(category);
      expect(item.price).toBe(price);
    });

    test('restores the full amount when missing HP exceeds it', () => {
      const target = makeTarget({ currentHp: 1, maxHp: 300 });
      const result = new Item().onUse(target, action);
      expect(target.currentHp).toBe(1 + amount);
      expect(result).toEqual({
        player: 'RED',
        restoredHp: amount,
        currentHp: 1 + amount,
        message: `RED used ${name}, restored ${amount} HP to PIKACHU.`,
      });
    });

    test('caps healing at max HP when missing HP is below the amount', () => {
      const target = makeTarget({ currentHp: 295, maxHp: 300 });
      const result = new Item().onUse(target, action);
      expect(target.currentHp).toBe(300);
      expect(result.restoredHp).toBe(5);
      expect(result.currentHp).toBe(300);
    });

    test('has no effect on a fainted Pokémon', () => {
      const target = makeTarget({ currentHp: 0 });
      expect(new Item().onUse(target, action)).toEqual({
        message: 'PIKACHU has fainted and cannot be healed.',
      });
      expect(target.currentHp).toBe(0);
    });

    test('has no effect when HP is already full', () => {
      const target = makeTarget({ currentHp: 300, maxHp: 300 });
      expect(new Item().onUse(target, action)).toEqual({
        message: 'PIKACHU\'s HP is already full.',
      });
      expect(target.currentHp).toBe(300);
    });
  });

  test('RageCandyBar keeps its explicit id', () => {
    expect(new RageCandyBar().getId()).toBe('rage_candy_bar');
  });
});

describe('Potion.onUse', () => {
  test.each([
    [10, 300, 20, 30],
    [290, 300, 10, 300],
  ])('heals from %p/%p by %p to %p without logging', (hp, maxHp, restored, after) => {
    const log = jest.spyOn(console, 'log').mockImplementation(() => {});
    const target = makeTarget({ currentHp: hp, maxHp });
    expect(new Potion().onUse(target, action)).toEqual({
      player: 'RED',
      restoredHp: restored,
      currentHp: after,
      message: `RED used Potion, restored ${restored} HP to PIKACHU.`,
    });
    expect(target.currentHp).toBe(after);
    expect(log).not.toHaveBeenCalled();
    log.mockRestore();
  });

  test.each([
    [0, 'PIKACHU has fainted and cannot be healed.'],
    [300, 'PIKACHU\'s HP is already full.'],
  ])('has no effect at %p HP', (hp, message) => {
    const target = makeTarget({ currentHp: hp, maxHp: 300 });
    expect(new Potion().onUse(target, action)).toEqual({ message });
    expect(target.currentHp).toBe(hp);
  });
});

describe('MaxPotion.onUse', () => {
  test('restores all missing HP', () => {
    const target = makeTarget({ currentHp: 7, maxHp: 300 });
    expect(new MaxPotion().onUse(target, action)).toEqual({
      player: 'RED',
      restoredHp: 293,
      currentHp: 300,
      message: 'RED used Max Potion, fully restored PIKACHU\'s HP!',
    });
    expect(target.currentHp).toBe(300);
  });

  test.each([
    [0, 'PIKACHU has fainted and cannot be healed.'],
    [300, 'PIKACHU\'s HP is already full.'],
  ])('has no effect at %p HP', (hp, message) => {
    const target = makeTarget({ currentHp: hp });
    expect(new MaxPotion().onUse(target, action)).toEqual({ message });
    expect(target.currentHp).toBe(hp);
  });
});

describe('FullRestore.onUse', () => {
  test('restores HP and clears status', () => {
    const target = makeTarget({ currentHp: 100, status: 'burn' });
    expect(new FullRestore().onUse(target, action)).toEqual({
      player: 'RED',
      restoredHp: 200,
      currentHp: 300,
      message: 'RED used Full Restore on PIKACHU, restored 200 HP!',
    });
    expect(target.currentHp).toBe(300);
    expect(target.status).toBeNull();
  });

  test('cures status at full HP and omits the HP part of the message', () => {
    const target = makeTarget({ currentHp: 300, status: 'sleep' });
    const result = new FullRestore().onUse(target, action);
    expect(result.restoredHp).toBe(0);
    expect(result.message).toBe('RED used Full Restore on PIKACHU!');
    expect(target.status).toBeNull();
  });

  test('leaves a falsy status untouched', () => {
    const target = makeTarget({ currentHp: 10, status: '' });
    new FullRestore().onUse(target, action);
    expect(target.status).toBe('');
  });

  test('has no effect on a fainted Pokémon', () => {
    const target = makeTarget({ currentHp: 0, status: 'burn' });
    expect(new FullRestore().onUse(target, action)).toEqual({
      message: 'PIKACHU has fainted and cannot be restored.',
    });
    expect(target.currentHp).toBe(0);
    expect(target.status).toBe('burn');
  });
});

describe('Revive.onUse', () => {
  test.each([
    [300, 150],
    [301, 150],
    [1, 0],
  ])('revives a fainted Pokémon with %p max HP to %p HP', (maxHp, expected) => {
    const target = makeTarget({ currentHp: 0, maxHp });
    expect(new Revive().onUse(target, action)).toEqual({
      player: 'RED',
      restoredHp: expected,
      currentHp: expected,
      message: 'RED used Revive on PIKACHU!',
    });
    expect(target.currentHp).toBe(expected);
  });

  test('has no effect on a Pokémon that is not fainted', () => {
    const target = makeTarget({ currentHp: 5 });
    expect(new Revive().onUse(target, action)).toEqual({ message: 'PIKACHU is not fainted.' });
    expect(target.currentHp).toBe(5);
  });
});

describe('MaxRevive.onUse', () => {
  test('revives a fainted Pokémon to full HP', () => {
    const target = makeTarget({ currentHp: 0, maxHp: 123 });
    expect(new MaxRevive().onUse(target, action)).toEqual({
      player: 'RED',
      message: 'PIKACHU was fully revived!',
    });
    expect(target.currentHp).toBe(123);
  });

  test('has no effect on a Pokémon that is not fainted', () => {
    const target = makeTarget({ currentHp: 1 });
    expect(new MaxRevive().onUse(target, action)).toEqual({ message: 'PIKACHU is not fainted.' });
    expect(target.currentHp).toBe(1);
  });
});
