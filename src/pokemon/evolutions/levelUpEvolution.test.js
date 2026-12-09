import { getLevelUpEvolution, getEvolutions } from './levelUpEvolution.js';

describe('getLevelUpEvolution', () => {
  test('level evolutions at or above the level; none from items', () => {
    expect(getLevelUpEvolution(1, { level: 16 }, 3)).toMatchObject({ target: 2 });
    expect(getLevelUpEvolution(1, { level: 15 }, 3)).toBeNull();
    expect(getLevelUpEvolution(25, { level: 99 }, 3)).toBeNull();
  });

  test('an Everstone stops it from Gen 2', () => {
    expect(getLevelUpEvolution(1, { level: 16, holdEffect: 'PREVENT_EVOLVE' }, 3)).toBeNull();
    expect(getLevelUpEvolution(1, { level: 16, holdEffect: 'PREVENT_EVOLVE' }, 1)).toMatchObject({ target: 2 });
  });

  test('Tyrogue compares Attack and Defense; Wurmple reads the personality', () => {
    expect(getLevelUpEvolution(236, { level: 20, attack: 30, defense: 20 }, 2).target).toBe(106);
    expect(getLevelUpEvolution(236, { level: 20, attack: 20, defense: 30 }, 2).target).toBe(107);
    expect(getLevelUpEvolution(236, { level: 20, attack: 25, defense: 25 }, 2).target).toBe(237);
    expect(getLevelUpEvolution(265, { level: 7, personality: 4 << 16 }, 3).target).toBe(266);
    expect(getLevelUpEvolution(265, { level: 7, personality: 5 << 16 }, 3).target).toBe(268);
  });

  test('friendship evolutions need 220, and day/night ones need a time of day', () => {
    expect(getLevelUpEvolution(42, { level: 30, friendship: 219 }, 2)).toBeNull();
    expect(getLevelUpEvolution(42, { level: 30, friendship: 220 }, 2).target).toBe(169);
    expect(getLevelUpEvolution(42, { level: 30, friendship: 255 }, 1)).toBeNull();
    expect(getLevelUpEvolution(133, { level: 30, friendship: 255 }, 3)).toBeNull();
    expect(getLevelUpEvolution(133, { level: 30, friendship: 255, timeOfDay: 'night' }, 3).target).toBe(197);
    expect(getLevelUpEvolution(133, { level: 30, friendship: 255, timeOfDay: 'morning' }, 2).target).toBe(196);
  });

  test('Nincada becomes Ninjask and also makes Shedinja', () => {
    expect(getLevelUpEvolution(290, { level: 20 }, 3)).toEqual({ target: 291, method: 'LEVEL_NINJASK', alsoCreates: 292 });
  });

  test('Gen 2 additions only appear from Gen 2', () => {
    expect(getEvolutions(42, 1)).toHaveLength(0);
    expect(getEvolutions(44, 1)).toHaveLength(1);
    expect(getEvolutions(44, 2)).toHaveLength(2); // Leaf Stone, Sun Stone
  });
});
