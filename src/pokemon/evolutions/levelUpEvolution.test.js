import { getLevelUpEvolution, getEvolutions, getItemEvolution, isEvolutionItem } from './levelUpEvolution.js';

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

describe('getItemEvolution', () => {
  test('a stone evolves the species it is for, whatever the item spelling', () => {
    expect(getItemEvolution(35, 'moon_stone', {}, 3)).toEqual({ target: 36, method: 'ITEM' });
    expect(getItemEvolution(30, 'Moon Stone', {}, 3)).toMatchObject({ target: 31 });
    expect(getItemEvolution(25, 'thunder_stone', {}, 1)).toMatchObject({ target: 26 });
  });

  test('null for the wrong item, a species with no item evolution, or no item', () => {
    expect(getItemEvolution(35, 'fire_stone', {}, 3)).toBeNull();
    expect(getItemEvolution(1, 'moon_stone', {}, 3)).toBeNull();
    expect(getItemEvolution(35, '', {}, 3)).toBeNull();
  });

  test('Eevee takes the evolution of the stone used', () => {
    expect(getItemEvolution(133, 'water_stone', {}, 3).target).toBe(134);
    expect(getItemEvolution(133, 'thunder_stone', {}, 3).target).toBe(135);
    expect(getItemEvolution(133, 'fire_stone', {}, 3).target).toBe(136);
  });

  test('Gen 2 stones (Sun Stone) only from Gen 2', () => {
    expect(getItemEvolution(44, 'sun_stone', {}, 1)).toBeNull();
    expect(getItemEvolution(44, 'sun_stone', {}, 3).target).toBe(182);
  });

  test('a held Everstone stops it from Gen 2, another item does not', () => {
    expect(getItemEvolution(35, 'moon_stone', { item: 'everstone' }, 3)).toBeNull();
    expect(getItemEvolution(35, 'moon_stone', { item: 'everstone' }, 2)).toBeNull();
    expect(getItemEvolution(35, 'moon_stone', { item: 'everstone' }, 1)).toMatchObject({ target: 36 });
    expect(getItemEvolution(35, 'moon_stone', { item: 'leftovers' }, 3)).toMatchObject({ target: 36 });
  });
});

describe('isEvolutionItem', () => {
  test('the stones of the generation, in any spelling', () => {
    expect(isEvolutionItem('moon_stone', 1)).toBe(true);
    expect(isEvolutionItem('Fire Stone', 3)).toBe(true);
    expect(isEvolutionItem('sun_stone', 1)).toBe(false);
    expect(isEvolutionItem('sun_stone', 2)).toBe(true);
  });

  test('not other items', () => {
    expect(isEvolutionItem('potion', 3)).toBe(false);
    expect(isEvolutionItem('rare_candy', 3)).toBe(false);
  });
});

describe('the Link Cable', () => {
  const cable = (species, item, gen = 3) => getItemEvolution(species, 'link_cable', { item }, gen);

  test('gives the evolution a trade would', () => {
    expect([64, 67, 75, 93].map(id => cable(id)?.target)).toEqual([65, 68, 76, 94]);
    expect(cable(64, 'leftovers', 1)).toEqual({ target: 65, method: 'TRADE' });
    expect(cable(25)).toBeNull();
    expect(isEvolutionItem('link_cable', 1)).toBe(true);
  });

  test('one that needs an item must hold it, and uses it up', () => {
    const need = { 61: 'kings_rock', 79: 'kings_rock', 95: 'metal_coat', 123: 'metal_coat', 117: 'dragon_scale', 137: 'up_grade' };
    const made = { 61: 186, 79: 199, 95: 208, 123: 212, 117: 230, 137: 233 };
    for (const [id, item] of Object.entries(need)) {
      expect(cable(Number(id))).toBeNull();
      expect(cable(Number(id), 'leftovers')).toBeNull();
      expect(cable(Number(id), item)).toMatchObject({ target: made[id], usesHeldItem: true });
    }
    expect([cable(366, 'deep_sea_tooth').target, cable(366, 'deep_sea_scale').target]).toEqual([367, 368]);
  });

  test('an Everstone stops it, as it does a trade', () => {
    expect(cable(64, 'everstone')).toBeNull();
  });
});
