import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class AuraWheel extends Move {
  constructor() {
    super({
      id: 783,
      name: 'aura wheel',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 110,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful scorching sands. May burn the foe.',
    });
  }
}
