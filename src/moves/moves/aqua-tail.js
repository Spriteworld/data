import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class AquaTail extends Move {
  constructor() {
    super({
      id: 401,
      name: 'aqua tail',
      type: WATER,
      category: PHYSICAL,
      power: 90,
      accuracy: 90,
      pp: 10,
      gen: 4,
      description: 'A swift attack with claws that deals more damage to fleeing foes.',
    });
  }
}
