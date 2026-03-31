import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Dig extends Move {
  constructor({ power = 80 } = {}) {
    super({
      id: 91,
      name: 'dig',
      type: GROUND,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 1,
      multiTurn: {"chargeMessage":"{name} dug a hole!","invulnerable":true},
      description: 'Burrows underground on turn 1, then strikes the foe on turn 2.',
    });
  }
}
