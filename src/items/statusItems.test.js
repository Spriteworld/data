import Antidote from './Antidote.js';
import ParlyzHeal from './ParlyzHeal.js';
import BurnHeal from './BurnHeal.js';
import IceHeal from './IceHeal.js';
import Awakening from './Awakening.js';
import FullHeal from './FullHeal.js';
import LavaCookie from './LavaCookie.js';
import { STATUS } from '../status.js';

const action = { player: { getName: () => 'RED' } };
import { hasStatus } from '../mechanics/util.js';

/** Whether two status spellings are the same kind (TOXIC counts as POISON). */
const KINDS = ['BURN', 'POISON', 'PARALYZE', 'SLEEP', 'FREEZE'];
const sameKind = (a, b) => KINDS.some(k => hasStatus(a, k) && hasStatus(b, k));

const NO_EFFECT = { message: 'It won\'t have any effect.' };
const ALL_STATUSES = ['poison', 'badly_poisoned', 'paralysis', 'burn', 'freeze', 'sleep'];

function makeTarget(status) {
  return { currentHp: 10, maxHp: 20, status, getName: () => 'PIKACHU' };
}

const specificCures = [
  [Antidote, 'Antidote', ['poison', 'badly_poisoned'], 'PIKACHU was cured of its poisoning!', 100],
  [ParlyzHeal, 'Parlyz Heal', ['paralysis'], 'PIKACHU was cured of paralysis!', 200],
  [BurnHeal, 'Burn Heal', ['burn'], 'PIKACHU was cured of its burn!', 250],
  [IceHeal, 'Ice Heal', ['freeze'], 'PIKACHU was thawed out!', 250],
  [Awakening, 'Awakening', ['sleep'], 'PIKACHU woke up!', 250],
];

describe('status-specific cures', () => {
  describe.each(specificCures)('%p.onUse', (Item, name, cures, message, price) => {
    test('has the expected metadata', () => {
      const item = new Item();
      expect(item.getName()).toBe(name);
      expect(item.getCategory()).toBe('medicine');
      expect(item.price).toBe(price);
    });

    test.each(cures)('cures %p', (status) => {
      const target = makeTarget(status);
      expect(new Item().onUse(target, action)).toEqual({ player: 'RED', message });
      expect(target.status).toBeNull();
    });

    test.each([null, ...ALL_STATUSES.filter(s => !cures.includes(s))])(
      'has no effect when status is %p',
      (status) => {
        const target = makeTarget(status);
        expect(new Item().onUse(target, action)).toEqual(NO_EFFECT);
        expect(target.status).toBe(status);
      }
    );

    test.each(Object.values(STATUS).filter(st => cures.some(c => sameKind(c, st))))(
      'cures STATUS constant %p', (status) => {
        const target = makeTarget(status);
        expect(new Item().onUse(target, action).player).toBe('RED');
        expect(target.status).toBeNull();
      });

    test('cures only its own counter in a BasePokemon-style status object and keeps the shape', () => {
      const st = Object.fromEntries(Object.values(STATUS).map(k => [k, 0]));
      const own = Object.values(STATUS).find(k => cures.some(c => sameKind(c, k)));
      const other = Object.values(STATUS).find(k => !cures.some(c => sameKind(c, k)));
      st[own] = 3; st[other] = 2;
      const target = makeTarget(st);
      expect(new Item().onUse(target, action).player).toBe('RED');
      expect(target.status).toEqual({ ...st, [own]: 0 });
      expect(target.status[other]).toBe(2);
    });

    test('has no effect on a healthy status object', () => {
      const st = Object.fromEntries(Object.values(STATUS).map(k => [k, 0]));
      expect(new Item().onUse(makeTarget(st), action)).toEqual(NO_EFFECT);
    });
  });
});

describe.each([
  [FullHeal, 'Full Heal', 600],
  [LavaCookie, 'Lava Cookie', 200],
])('%p.onUse', (Item, name, price) => {
  test('has the expected metadata', () => {
    const item = new Item();
    expect(item.getName()).toBe(name);
    expect(item.getCategory()).toBe('medicine');
    expect(item.price).toBe(price);
  });

  test.each(ALL_STATUSES)('cures %p', (status) => {
    const target = makeTarget(status);
    expect(new Item().onUse(target, action)).toEqual({
      player: 'RED',
      message: 'PIKACHU became healthy!',
    });
    expect(target.status).toBeNull();
  });

  test.each([null, undefined, ''])('has no effect when status is %p', (status) => {
    const target = makeTarget(status);
    expect(new Item().onUse(target, action)).toEqual(NO_EFFECT);
    expect(target.status).toBe(status);
  });

  test('has no effect on a healthy counter-object status and keeps it', () => {
    const healthy = Object.fromEntries(Object.values(STATUS).map(st => [st, 0]));
    const target = makeTarget(healthy);
    expect(new Item().onUse(target, action)).toEqual(NO_EFFECT);
    expect(target.status).toBe(healthy);
  });

  test('zeroes every active counter in a status object', () => {
    const st = { ...Object.fromEntries(Object.values(STATUS).map(k => [k, 0])), [STATUS.SLEEP]: 3, [STATUS.BURN]: 1 };
    const target = makeTarget(st);
    expect(new Item().onUse(target, action).message).toBe('PIKACHU became healthy!');
    expect(Object.values(target.status).every(v => v === 0)).toBe(true);
  });
});
