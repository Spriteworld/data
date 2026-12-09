import { beatUpDamage } from './beatUp.js';

// Worked by hand from pokeemerald Cmd_trydobeatup and pokecrystal BattleCommand_BeatUp.
const base = { attack: 100, defense: 100, level: 50, power: 10 };

describe('beatUpDamage', () => {
  test('Gen 3: 100 × 10 × 22 / 100 / 50 + 2', () => {
    expect(beatUpDamage(base, 3)).toBe(6);
  });

  test('Gen 3: Helping Hand ×1.5, then a crit doubles it', () => {
    expect(beatUpDamage({ ...base, helpingHand: true }, 3)).toBe(9);
    expect(beatUpDamage({ ...base, helpingHand: true, crit: true }, 3)).toBe(18);
  });

  test('Gen 2: the regular formula, then the random factor', () => {
    expect(beatUpDamage(base, 2)).toBe(6);
    expect(beatUpDamage({ ...base, roll: 217 }, 2)).toBe(5);
  });

  test('Gen 2: a crit doubles the level', () => {
    expect(beatUpDamage({ ...base, crit: true }, 2)).toBe(10);
  });

  test('Gen 2: the base damage is capped at 997 + 2', () => {
    expect(beatUpDamage({ attack: 255, defense: 1, level: 100, power: 10 }, 2)).toBe(999);
  });
});
