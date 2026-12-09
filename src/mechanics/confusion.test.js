import { confusionDamage } from './confusion.js';

describe('confusionDamage', () => {
  test('Gen 3: L50, 100 Atk vs 100 Def → floor(floor(22×40×100/100)/50)+2 = 19', () => {
    expect(confusionDamage({ level: 50, attack: 100, defense: 100 })).toBe(19);
  });

  test('stages apply; burn halves in Gen 3 only', () => {
    expect(confusionDamage({ level: 50, attack: 100, defense: 100, attackStage: 2 })).toBe(37);
    expect(confusionDamage({ level: 50, attack: 100, defense: 100, burned: true })).toBe(10);
    expect(confusionDamage({ level: 50, attack: 100, defense: 100, burned: true }, 2)).toBe(19);
  });

  test('Gen 1/2 scale stats over 255 by 4', () => {
    expect(confusionDamage({ level: 50, attack: 400, defense: 200 }, 1)).toBe(confusionDamage({ level: 50, attack: 100, defense: 50 }, 1));
  });

  test('minimum damage stays positive with tiny attack', () => {
    expect(confusionDamage({ level: 1, attack: 1, defense: 999 })).toBe(2);
  });
});
