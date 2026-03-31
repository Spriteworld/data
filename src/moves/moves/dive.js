import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Dive extends Move {
  constructor({ category = PHYSICAL, power = 80 } = {}) {
    super({
      id: 291,
      name: 'dive',
      type: WATER,
      category: category,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 3,
      multiTurn: {"chargeMessage":"{name} dove underwater!","invulnerable":true},
      description: 'Dives underwater on turn 1, then surges up to attack on turn 2.',
    });
  }
}
