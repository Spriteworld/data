import { ABILITY_KEYS, abilityDescription } from './abilityDefs.js';

describe('abilityDescription', () => {
  it('has a summary line for every ability the battle knows', () => {
    expect(ABILITY_KEYS.filter(k => !abilityDescription(k))).toEqual([]);
  });

  it('uses the Gen 3 text for Gen 3 abilities and the expansion text for later ones', () => {
    expect(abilityDescription('OVERGROW')).toBe('Ups GRASS moves in a pinch.');
    expect(abilityDescription('Primordial Sea')).toBe('Summons heavy rain.');
  });

  it('is empty for an unknown key', () => {
    expect(abilityDescription('NOT_AN_ABILITY')).toBe('');
    expect(abilityDescription(null)).toBe('');
  });
});
