import { getMoveDef } from './moveDefs.js';
import { substituteBlock } from './substitute.js';

const block = (name, gen = 3) => substituteBlock(getMoveDef(name, gen), gen);

describe('substituteBlock', () => {
  test('Gen 3 status moves that fail against a Substitute', () => {
    for (const name of ['Thunder Wave', 'Hypnosis', 'Toxic', 'Leech Seed', 'Growl', 'Screech', 'Yawn', 'Mean Look', 'Will-O-Wisp']) {
      expect([name, block(name)]).toEqual([name, 'fail']);
    }
  });

  test('Swagger and Flatter miss', () => {
    expect(block('Swagger')).toBe('miss');
    expect(block('Flatter')).toBe('miss');
  });

  test('damaging moves, self moves and moves that go through are not blocked', () => {
    for (const name of ['Tackle', 'Body Slam', 'Giga Drain', 'Dream Eater', 'Swords Dance', 'Tickle', 'Attract', 'Substitute']) {
      expect([name, block(name)]).toEqual([name, null]);
    }
  });

  test('Gen 2 drain moves and Dream Eater miss a Substitute', () => {
    for (const name of ['Absorb', 'Mega Drain', 'Giga Drain', 'Leech Life', 'Dream Eater']) {
      expect([name, block(name, 2)]).toEqual([name, 'miss']);
    }
    expect(block('Tackle', 2)).toBeNull();
  });

  test('Gen 1: only poison, confusion and stat drops are stopped', () => {
    expect(block('Toxic', 1)).toBe('unaffected');
    expect(block('Poison Powder', 1)).toBe('unaffected');
    expect(block('Confuse Ray', 1)).toBe('fail');
    expect(block('Growl', 1)).toBe('miss');
    for (const name of ['Thunder Wave', 'Hypnosis', 'Leech Seed', 'Mega Drain', 'Dream Eater', 'Tackle']) {
      expect([name, block(name, 1)]).toEqual([name, null]);
    }
  });
});
