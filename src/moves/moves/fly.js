import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Fly extends Move {
  constructor({ power = 90 } = {}) {
    super({
      id: 19,
      name: 'fly',
      type: FLYING,
      category: PHYSICAL,
      power: power,
      accuracy: 95,
      pp: 15,
      gen: 1,
      multiTurn: {"chargeMessage":"{name} flew up high!","invulnerable":true},
      description: 'Soars high on turn 1, then dives at the foe on turn 2.',
    });
  }
}
