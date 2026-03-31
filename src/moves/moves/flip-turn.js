import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FlipTurn extends Move {
  constructor() {
    super({
      id: 812,
      name: 'flip turn',
      type: WATER,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 20,
      gen: 8,
      description: 'Attacks with a powerful infernal parade. Doubles power against statused foes.',
    });
  }
}
