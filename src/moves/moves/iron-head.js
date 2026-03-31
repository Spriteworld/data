import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IronHead extends Move {
  constructor() {
    super({
      id: 442,
      name: 'iron head',
      type: STEEL,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Attacks with a powerful shadow-type claw. Never misses.',
    });
  }
}
