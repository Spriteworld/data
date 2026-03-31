import { MULTI_TURN_MOVES } from './multiTurn.js';

describe('MULTI_TURN_MOVES registry', () => {
  test('all entries have a chargeMessage string containing {name}', () => {
    Object.entries(MULTI_TURN_MOVES).forEach(([name, def]) => {
      expect(typeof def.chargeMessage).toBe('string');
      expect(def.chargeMessage).toContain('{name}');
    });
  });

  test('all entries have a boolean invulnerable field', () => {
    Object.entries(MULTI_TURN_MOVES).forEach(([name, def]) => {
      expect(typeof def.invulnerable).toBe('boolean');
    });
  });

  test('Fly, Dig, Bounce and Dive grant invulnerability during the charge turn', () => {
    ['fly', 'dig', 'bounce', 'dive'].forEach(name => {
      expect(MULTI_TURN_MOVES[name].invulnerable).toBe(true);
    });
  });

  test('Sky Attack, Razor Wind, Skull Bash and Solar Beam do not grant invulnerability', () => {
    ['sky attack', 'razor wind', 'skull bash', 'solar beam'].forEach(name => {
      expect(MULTI_TURN_MOVES[name].invulnerable).toBe(false);
    });
  });
});
