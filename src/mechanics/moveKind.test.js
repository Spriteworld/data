import { isPhysicalMove } from './moveKind.js';
import { GEN_2, GEN_3, GEN_4 } from '../pokedex/generations.js';
import { withFeatures } from './features.js';

describe('isPhysicalMove', () => {
  test('before the split the type decides, whatever the category', () => {
    expect(isPhysicalMove('SPECIAL', 'GHOST', GEN_3)).toBe(true);
    expect(isPhysicalMove('PHYSICAL', 'FIRE', 2)).toBe(false);
  });

  test('with the split the category decides', () => {
    expect(isPhysicalMove('SPECIAL', 'GHOST', GEN_4)).toBe(false);
    expect(isPhysicalMove('physical', 'FIRE', GEN_4)).toBe(true);
  });

  test('the physicalSpecialSplit feature turns it on in an older generation', () => {
    expect(isPhysicalMove('SPECIAL', 'GHOST', withFeatures(GEN_2, { physicalSpecialSplit: true }))).toBe(false);
  });

  test('a missing category falls back to the type', () => {
    expect(isPhysicalMove(undefined, 'FIGHTING', GEN_4)).toBe(true);
    expect(isPhysicalMove(null, 'WATER', GEN_4)).toBe(false);
  });
});
